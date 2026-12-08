import assert from "node:assert/strict"
import { after, afterEach, beforeEach, mock, test } from "node:test"
import { act, createElement, StrictMode } from "react"
import { installMountedDom } from "./support/mountedDom.mjs"
import { createSourceLoader, inlineModule } from "./support/sourceModules.mjs"

const dom = installMountedDom()
const { createRoot } = await import("react-dom/client")
const requests = []
globalThis.__attachmentDownloads = (args) => {
  let resolve, reject
  const result = new Promise((yes, no) => {
    resolve = yes
    reject = no
  })
  requests.push({ args, resolve, reject })
  return { unwrap: () => result }
}
const api = inlineModule(`
  export const useDownloadChatAttachmentMutation = () => [globalThis.__attachmentDownloads, { isLoading: false }];
  export const useCreateChatAttachmentMutation = () => { throw new Error("Unexpected upload"); };
  export const useDeleteChatAttachmentMutation = useCreateChatAttachmentMutation;
  export const useVerifyChatAttachmentMutation = useCreateChatAttachmentMutation;
  export const useListChatAttachmentTablesMutation = () => [globalThis.__attachmentTables, { isLoading: false }];
  export const useDownloadChatAttachmentTableMutation = () => [globalThis.__attachmentTableDownloads, { isLoading: false }];
  export const usePreviewChatAttachmentTextMutation = () => [globalThis.__attachmentText, { isLoading: false }];
`)
const loader = createSourceLoader({
  "@trungpq15/lumora-core-web/components/controls": import.meta
    .resolve("@trungpq15/lumora-ui"),
  "@trungpq15/lumora-core-web/shared/i18n/useLocale": inlineModule(
    `export const useLocale = () => ({ t: key => key });`
  ),
  "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi": api,
  "../api/agentChatApi": api,
  "next/image":
    inlineModule(`import { createElement } from "${import.meta.resolve("react")}";
    export default function Image({ unoptimized, ...props }) { return createElement("img", props); }`),
})
const { ChatMessageAttachments } = await loader.importSource(
  "src/features/agentChat/components/chatAttachments.tsx"
)
// A short-lived read link, as the API returns it; files are read from storage, never as bytes through the app.
const linkTo = (name, contentType = "image/png") => ({
  url: `https://storage.example.test/private/${name}?sp=r`,
  fileName: name,
  contentType,
  expiresAt: "2026-12-08T00:05:00Z",
})
const image = linkTo("image.png")
const attachment = (id) => ({
  id,
  fileName: `${id}.png`,
  contentType: "image/png",
  sizeBytes: 5,
})
let root, container, created, revoked
let mounted = false

beforeEach(() => {
  requests.length = 0
  created = []
  revoked = []
  mock.method(URL, "createObjectURL", () => {
    const url = `blob:test-${created.length}`
    created.push(url)
    return url
  })
  mock.method(URL, "revokeObjectURL", (url) => revoked.push(url))
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  mounted = true
})
afterEach(async () => {
  if (mounted) await act(() => root.unmount())
  container.remove()
  mock.restoreAll()
})
after(() => {
  delete globalThis.__attachmentDownloads
  dom.restore()
})

async function render(agentId = "agent-a") {
  await act(() =>
    root.render(
      createElement(
        StrictMode,
        null,
        createElement(ChatMessageAttachments, {
          agentId,
          attachments: [attachment("first"), attachment("second")],
        })
      )
    )
  )
}
async function click(index) {
  await act(() => container.querySelectorAll("button")[index].click())
}
async function settle(index, content = linkTo(`file-${index}.png`)) {
  await act(async () => {
    requests[index].resolve(content)
  })
}

test("a link that arrives after unmount shows nothing and makes no object URL", async () => {
  await render()
  await click(0)
  await act(() => root.unmount())
  mounted = false
  await settle(0)
  assert.equal(container.querySelector("img"), null)
  assert.deepEqual(created, [])
})

test("agent changes ignore old downloads and cannot revive previews on switching back", async () => {
  await render()
  await click(0)
  await render("agent-b")
  await settle(0)
  assert.equal(container.querySelector("img"), null)
  await click(1)
  await settle(1)
  assert.equal(container.querySelector("img").alt, "second.png")
  await render("agent-a")
  assert.equal(container.querySelector("img"), null)
  await render("agent-b")
  assert.equal(container.querySelector("img"), null)
})

test("out-of-order responses keep the latest selection", async () => {
  await render()
  await click(0)
  await click(1)
  await settle(1)
  await settle(0)
  const shown = container.querySelector("img")
  assert.equal(shown.alt, "second.png")
  assert.equal(shown.getAttribute("src"), linkTo("file-1.png").url)
})

test("replacement and close show only the current preview, from its read link", async () => {
  await render()
  await click(0)
  await settle(0)
  await click(1)
  await settle(1)
  assert.equal(
    container.querySelector("img").getAttribute("src"),
    linkTo("file-1.png").url
  )
  // The preview image is itself a button (it opens the large view), so close is found by its label.
  assert.ok(
    [...container.querySelectorAll("button")].some((button) =>
      button.getAttribute("aria-label")?.startsWith("chat.viewLarger")
    )
  )
  await act(() =>
    [...container.querySelectorAll("button")]
      .find((button) => button.textContent === "chat.closePreview")
      .click()
  )
  assert.equal(container.querySelector("img"), null)
  await click(0)
  await settle(2)
  assert.equal(
    container.querySelector("img").getAttribute("src"),
    linkTo("file-2.png").url
  )
  assert.deepEqual(created, [])
})

test("current failures remain visible while obsolete failures are ignored", async () => {
  await render()
  await click(0)
  await render("agent-b")
  await act(async () => {
    requests[0].reject(new Error("obsolete"))
  })
  assert.equal(container.querySelector('[role="alert"]'), null)
  await click(1)
  await act(async () => {
    requests[1].reject({ data: { message: "Download unavailable" } })
  })
  assert.match(
    container.querySelector('[role="alert"]').textContent,
    /Download unavailable|chat.downloadFailed/
  )
})

test("non-image downloads open their read link under the file's name", async () => {
  const links = []
  mock.method(dom.window.HTMLAnchorElement.prototype, "click", function () {
    links.push({ href: this.href, download: this.download, rel: this.rel })
  })
  await render()
  await click(0)
  await settle(0, linkTo("first.txt", "text/plain"))
  assert.deepEqual(links, [
    {
      href: linkTo("first.txt", "text/plain").url,
      download: "first.txt",
      rel: "noopener",
    },
  ])
  assert.equal(container.querySelector("img"), null)
  assert.deepEqual(created, [])
})

test("a workbook offers its sheets as CSV downloads named by the server", async () => {
  const links = []
  const tableCalls = []
  globalThis.__attachmentTables = (args) => {
    tableCalls.push(args)
    return {
      unwrap: async () => [{ id: "t-1", name: "Projects", sizeBytes: 2048 }],
    }
  }
  globalThis.__attachmentTableDownloads = (args) => {
    tableCalls.push(args)
    return {
      unwrap: async () => linkTo("plan - Projects.csv", "text/csv"),
    }
  }
  mock.method(dom.window.HTMLAnchorElement.prototype, "click", function () {
    links.push(this.download)
  })
  const workbook = {
    id: "wb",
    fileName: "plan.xlsx",
    contentType:
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    sizeBytes: 9,
  }
  await act(() =>
    root.render(
      createElement(ChatMessageAttachments, {
        agentId: "agent-a",
        attachments: [workbook, attachment("photo")],
      })
    )
  )
  const menus = [...container.querySelectorAll("button")].filter((button) =>
    button.getAttribute("aria-label")?.startsWith("chat.sheetsAsCsv")
  )
  assert.deepEqual(
    menus.map((button) => button.getAttribute("aria-label")),
    ["chat.sheetsAsCsv: plan.xlsx"]
  )

  await act(async () => {
    menus[0].click()
  })
  await act(async () => {})
  const item = [...document.body.querySelectorAll('[role="menuitem"]')].find(
    (node) => node.textContent.includes("Projects")
  )
  assert.ok(item, "the sheet is listed")
  await act(async () => {
    item.click()
  })
  await act(async () => {})
  assert.deepEqual(tableCalls, [
    { agentId: "agent-a", attachmentId: "wb" },
    { agentId: "agent-a", attachmentId: "wb", tableId: "t-1" },
  ])
  assert.deepEqual(links, ["plan - Projects.csv"])
  delete globalThis.__attachmentTables
  delete globalThis.__attachmentTableDownloads
})

test("a PDF or Word attachment previews its extracted text in a dialog", async () => {
  const calls = []
  globalThis.__attachmentText = (args) => {
    calls.push(args)
    return {
      unwrap: async () => ({
        text: "Invoice total 2,080,000 JPY",
        truncated: true,
      }),
    }
  }
  const pdf = {
    id: "pdf",
    fileName: "invoice.pdf",
    contentType: "application/pdf",
    sizeBytes: 9,
  }
  await act(() =>
    root.render(
      createElement(ChatMessageAttachments, {
        agentId: "agent-a",
        attachments: [pdf, attachment("photo")],
      })
    )
  )
  const buttons = [...container.querySelectorAll("button")].filter((button) =>
    button.getAttribute("aria-label")?.startsWith("chat.previewText")
  )
  assert.deepEqual(
    buttons.map((button) => button.getAttribute("aria-label")),
    ["chat.previewText: invoice.pdf"]
  )
  await act(async () => {
    buttons[0].click()
  })
  await act(async () => {})
  assert.deepEqual(calls, [{ agentId: "agent-a", attachmentId: "pdf" }])
  assert.match(document.body.textContent, /Invoice total 2,080,000 JPY/)
  assert.match(document.body.textContent, /chat.textTruncated/)
  delete globalThis.__attachmentText
})

test("a reply's images load by themselves, once per chart, from their read links", async () => {
  const files = [
    attachment("cfile_0a1b"),
    attachment("chart"),
    attachment("placed"),
  ]
  await act(() =>
    root.render(
      createElement(ChatMessageAttachments, {
        agentId: "agent-a",
        attachments: files,
        inlineImages: true,
        shownInText: ["placed.png"],
      })
    )
  )
  // A picture under the provider's own name is shown like any other; the placed one is shown by the text.
  assert.deepEqual(
    requests.map((request) => request.args.attachmentId),
    ["cfile_0a1b", "chart"]
  )
  await act(async () => {
    requests[0].resolve(linkTo("cfile_0a1b.png"))
  })
  await act(async () => {
    requests[1].resolve(linkTo("chart.png"))
  })
  assert.deepEqual(
    [...container.querySelectorAll("img")].map((element) =>
      element.getAttribute("src")
    ),
    [linkTo("cfile_0a1b.png").url, linkTo("chart.png").url]
  )
  const labels = [...container.querySelectorAll("button")].map(
    (button) => button.textContent
  )
  assert.ok(
    !labels.some(
      (label) =>
        label.includes("cfile_0a1b.png") || label.includes("placed.png")
    ),
    "no picture repeats as a file button"
  )
  const downloads = [...container.querySelectorAll("button")].filter((button) =>
    button.getAttribute("aria-label")?.startsWith("chat.downloadImage")
  )
  assert.equal(downloads.length, 2, "one download per picture")
  assert.deepEqual(created, [])
})
