import assert from "node:assert/strict"
import { test } from "node:test"
import {
  chatFileKey,
  prepareChatFile,
  uploadChatBlob,
} from "../src/features/agentChat/model/chatAttachmentUpload.ts"

const mib = 1024 * 1024
const file = (name, type, size) =>
  new File([new Uint8Array(size)], name, { type })

function installGlobal(t, name, value) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, name)
  Object.defineProperty(globalThis, name, {
    value,
    writable: true,
    configurable: true,
  })
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, name, previous)
    else delete globalThis[name]
  })
}

test("accepts exact 10 MB limits for documents and images, and types documents by extension", async () => {
  const pdf = await prepareChatFile(
    file("report.PDF", "application/pdf", 10 * mib)
  )
  assert.equal(pdf.size, 10 * mib)
  assert.equal(
    (await prepareChatFile(file("notes.md", "", 1))).type,
    "text/markdown"
  )
  assert.equal(
    (await prepareChatFile(file("notes.txt", "", 1))).type,
    "text/plain"
  )
  const byExtension = {
    "old.doc": "application/msword",
    "talk.pptx":
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "page.html": "text/html",
    "data.json": "application/json",
    "feed.xml": "application/xml",
    "site.css": "text/css",
    "app.js": "text/javascript",
    // Browsers report .ts as an MPEG video stream.
    "main.ts": "text/x-typescript",
  }
  for (const [name, type] of Object.entries(byExtension))
    assert.equal(
      (
        await prepareChatFile(
          file(name, name.endsWith(".ts") ? "video/mp2t" : "", 1)
        )
      ).type,
      type,
      name
    )
  for (const input of [
    file("report.pdf", "application/pdf", 10 * mib + 1),
    file("empty.txt", "text/plain", 0),
    file("page.htm", "text/html", 1),
    file("tool.exe", "application/octet-stream", 1),
    file("unknown", "", 1),
    file("large.png", "image/png", 10 * mib + 1),
    // An image must be reported as the image its extension names.
    file("renamed.png", "application/pdf", 1),
  ])
    await assert.rejects(prepareChatFile(input), /CHAT_FILE_LIMIT/, input.name)
})

test("spreadsheets take their type from the extension, whatever the browser reports", async () => {
  const excel =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  assert.equal(
    (await prepareChatFile(file("volume.XLSX", "", 10 * mib))).type,
    excel
  )
  assert.equal(
    (await prepareChatFile(file("volume.xlsx", excel, 1))).type,
    excel
  )
  // Windows reports .csv as application/vnd.ms-excel.
  assert.equal(
    (await prepareChatFile(file("projects.csv", "application/vnd.ms-excel", 1)))
      .type,
    "text/csv"
  )
  assert.equal(
    (await prepareChatFile(file("projects.csv", "", 1))).type,
    "text/csv"
  )
  for (const input of [
    file("volume.xlsx", excel, 10 * mib + 1),
    file("projects.csv", "text/csv", 0),
    file("legacy.xls", "application/vnd.ms-excel", 1),
    file("macro.xlsm", "application/vnd.ms-excel.sheet.macroEnabled.12", 1),
  ])
    await assert.rejects(prepareChatFile(input), /CHAT_FILE_LIMIT/)
})

function installCanvas(
  t,
  { blob = (type) => new Blob(["small"], { type }) } = {}
) {
  const calls = { drawn: null, encoded: null }
  const canvas = {
    width: 0,
    height: 0,
    getContext: () => ({
      drawImage: (...args) => {
        calls.drawn = args.slice(1)
      },
    }),
    toBlob: (callback, type, quality) => {
      calls.encoded = [type, quality]
      callback(blob(type))
    },
  }
  installGlobal(t, "document", { createElement: () => canvas })
  return calls
}

test("images keep their format and name, and are resized to a 2400 px long edge when that is smaller", async (t) => {
  let closed = false
  installGlobal(t, "createImageBitmap", async () => ({
    width: 4800,
    height: 2400,
    close: () => {
      closed = true
    },
  }))
  const calls = installCanvas(t)
  const output = await prepareChatFile(
    file("transparent.png", "image/png", 10 * mib)
  )
  assert.equal(output.name, "transparent.png")
  assert.equal(output.type, "image/png")
  assert.equal(output.size, 5)
  assert.deepEqual(calls.drawn, [0, 0, 2400, 1200])
  assert.deepEqual(calls.encoded, ["image/png", 0.9])
  assert.equal(closed, true)
})

test("a failed, larger or other-format resize keeps the original image", async (t) => {
  installGlobal(t, "createImageBitmap", async () => ({
    width: 100,
    height: 100,
    close() {},
  }))
  const original = file("photo.webp", "image/webp", 3)
  installCanvas(t, { blob: () => null })
  assert.equal((await prepareChatFile(original)).size, 3)
  installCanvas(t, { blob: (type) => new Blob(["much larger"], { type }) })
  assert.equal((await prepareChatFile(original)).size, 3)
  // A browser that cannot write WebP answers with PNG.
  installCanvas(t, { blob: () => new Blob(["x"], { type: "image/png" }) })
  const kept = await prepareChatFile(original)
  assert.equal(kept.type, "image/webp")
  assert.equal(kept.size, 3)
})

test("unreadable images and images outside 10 to 10,000 px a side are refused, and decoded images are closed", async (t) => {
  let closed = 0
  installCanvas(t)
  installGlobal(t, "createImageBitmap", async () => {
    throw new Error("decode failed")
  })
  await assert.rejects(
    prepareChatFile(file("broken.jpg", "image/jpeg", 1)),
    /CHAT_IMAGE_UNREADABLE/
  )
  for (const [width, height] of [
    [9, 500],
    [500, 9],
    [10_001, 500],
  ]) {
    globalThis.createImageBitmap = async () => ({
      width,
      height,
      close: () => {
        closed++
      },
    })
    await assert.rejects(
      prepareChatFile(file("odd.jpg", "image/jpeg", 1)),
      /CHAT_IMAGE_SIZE/
    )
  }
  globalThis.createImageBitmap = async () => ({
    width: 10,
    height: 10_000,
    close: () => {
      closed++
    },
  })
  assert.equal(
    (await prepareChatFile(file("tall.jpg", "image/jpeg", 10))).name,
    "tall.jpg"
  )
  assert.equal(closed, 4)
})

test("files are identified by name, size and type to skip duplicates", () => {
  assert.equal(
    chatFileKey(file("a.pdf", "application/pdf", 3)),
    chatFileKey(file("a.pdf", "application/pdf", 3))
  )
  assert.notEqual(
    chatFileKey(file("a.pdf", "application/pdf", 3)),
    chatFileKey(file("a.pdf", "application/pdf", 4))
  )
  assert.notEqual(
    chatFileKey(file("a.pdf", "application/pdf", 3)),
    chatFileKey(file("b.pdf", "application/pdf", 3))
  )
})

test("requires HTTPS and uploads with progress and Blob headers", async (t) => {
  await assert.rejects(
    uploadChatBlob(
      "http://example.test/file",
      file("a.txt", "text/plain", 1),
      () => {},
      new AbortController().signal
    ),
    /CHAT_UPLOAD_URL/
  )
  const requests = []
  class Xhr {
    upload = {}
    headers = {}
    status = 201
    constructor() {
      requests.push(this)
    }
    open(...args) {
      this.openArgs = args
    }
    setRequestHeader(name, value) {
      this.headers[name] = value
    }
    send(body) {
      this.body = body
    }
    abort() {
      this.onabort()
    }
  }
  installGlobal(t, "XMLHttpRequest", Xhr)
  const controller = new AbortController()
  const values = []
  const input = file("a.txt", "text/plain", 1)
  const pending = uploadChatBlob(
    "https://example.test/file",
    input,
    (value) => values.push(value),
    controller.signal
  )
  const request = requests.at(-1)
  assert.deepEqual(request.openArgs, ["PUT", "https://example.test/file"])
  assert.deepEqual(request.headers, {
    "x-ms-blob-type": "BlockBlob",
    "Content-Type": "text/plain",
  })
  assert.equal(request.body, input)
  request.upload.onprogress({ lengthComputable: true, loaded: 3, total: 4 })
  assert.deepEqual(values, [75])
  request.onload()
  await pending
})

test("rejects HTTP/network failures and aborts before or during upload", async (t) => {
  const requests = []
  class Xhr {
    upload = {}
    status = 403
    constructor() {
      requests.push(this)
    }
    open() {}
    setRequestHeader() {}
    send() {
      this.sent = true
    }
    abort() {
      this.onabort()
    }
  }
  installGlobal(t, "XMLHttpRequest", Xhr)
  const send = (signal) =>
    uploadChatBlob(
      "https://example.test/file",
      file("a.txt", "text/plain", 1),
      () => {},
      signal
    )
  let pending = send(new AbortController().signal)
  requests.at(-1).onload()
  await assert.rejects(pending, /CHAT_UPLOAD_FAILED/)
  pending = send(new AbortController().signal)
  requests.at(-1).onerror()
  await assert.rejects(pending, /CHAT_UPLOAD_FAILED/)
  const controller = new AbortController()
  pending = send(controller.signal)
  controller.abort()
  await assert.rejects(pending, { name: "AbortError" })
  await assert.rejects(send(controller.signal), { name: "AbortError" })
  assert.equal(requests.at(-1).sent, undefined)
})
