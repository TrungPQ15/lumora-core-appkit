import assert from "node:assert/strict"
import { after, afterEach, beforeEach, test } from "node:test"
import { act, createElement, StrictMode, useState } from "react"
import { installMountedDom } from "./support/mountedDom.mjs"
import { createSourceLoader, inlineModule } from "./support/sourceModules.mjs"

const dom = installMountedDom()
const { createRoot } = await import("react-dom/client")
const { Popover, PopoverContent, PopoverTrigger } =
  await import("@trungpq15/lumora-ui")
const loader = createSourceLoader({
  "@trungpq15/lumora-core-web/components/controls": import.meta
    .resolve("@trungpq15/lumora-ui"),
  "@trungpq15/lumora-core-web/shared/i18n/useLocale": inlineModule(
    `export const useLocale = () => ({ t: key => key });`
  ),
  "@trungpq15/lumora-core-web/features/agentChat/components/agentChatPage":
    inlineModule(`
    import { createElement, useState } from "${import.meta.resolve("react")}";
    export function AgentChatPage({ active }) {
      const [draft, setDraft] = useState("");
      return createElement("textarea", { "data-active": String(active), value: draft,
        onChange: event => setDraft(event.target.value) });
    }
  `),
})
const { FloatingAgentChat } = await loader.importSource(
  "src/features/agentChat/components/floatingAgentChat.tsx"
)
let root, container
beforeEach(async () => {
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  await act(() =>
    root.render(
      createElement(StrictMode, null, createElement(FloatingAgentChat))
    )
  )
})
afterEach(async () => {
  await act(() => root.unmount())
  container.remove()
})
after(() => dom.restore())

test("minimized quick chat keeps its draft without leaving focus guards active", async () => {
  const trigger = container.querySelector("button")
  assert.equal(document.querySelector("textarea"), null)
  await act(() => trigger.click())
  const editor = document.querySelector("textarea")
  const setter = Object.getOwnPropertyDescriptor(
    dom.window.HTMLTextAreaElement.prototype,
    "value"
  ).set
  await act(() => {
    setter.call(editor, "Preserved draft")
    editor.dispatchEvent(new Event("input", { bubbles: true }))
  })
  assert.equal(editor.dataset.active, "true")
  await act(() =>
    document.querySelector('button[aria-label="chat.popup.minimize"]').click()
  )
  assert.equal(trigger.getAttribute("aria-expanded"), "false")
  assert.equal(document.querySelector("textarea"), editor)
  assert.equal(editor.value, "Preserved draft")
  assert.equal(editor.dataset.active, "false")
  assert.equal(
    document.querySelectorAll('[data-base-ui-focus-guard][tabindex="0"]')
      .length,
    0
  )
  await act(() => trigger.click())
  assert.equal(document.querySelector("textarea"), editor)
  assert.equal(editor.value, "Preserved draft")
  assert.equal(editor.dataset.active, "true")
})

test("ordinary shared popovers still unmount their content by default", async () => {
  function OrdinaryPopover() {
    const [open, setOpen] = useState(false)
    return createElement(
      Popover,
      { open, onOpenChange: setOpen },
      createElement(PopoverTrigger, null, "Toggle ordinary popover"),
      createElement(
        PopoverContent,
        { "aria-label": "Ordinary popover" },
        createElement("span", { "data-ordinary": "" }, "Content")
      )
    )
  }
  await act(() => root.render(createElement(OrdinaryPopover)))
  const trigger = container.querySelector("button")
  await act(() => trigger.click())
  assert.ok(document.querySelector("[data-ordinary]"))
  await act(() => trigger.click())
  assert.equal(document.querySelector("[data-ordinary]"), null)
})

test("entering an exam closes an open popup and deactivates it without losing its draft", async () => {
  await act(() => container.querySelector("button").click())
  const editor = document.querySelector("textarea")
  const setter = Object.getOwnPropertyDescriptor(
    dom.window.HTMLTextAreaElement.prototype,
    "value"
  ).set
  await act(() => {
    setter.call(editor, "Continue after the exam")
    editor.dispatchEvent(new Event("input", { bubbles: true }))
  })
  await act(() =>
    root.render(
      createElement(
        StrictMode,
        null,
        createElement(FloatingAgentChat, { hidden: true })
      )
    )
  )
  assert.equal(container.firstElementChild.className, "hidden")
  assert.equal(
    container.querySelector("button").getAttribute("aria-expanded"),
    "false"
  )
  assert.equal(document.querySelector("textarea"), editor)
  assert.equal(editor.dataset.active, "false")
  assert.equal(editor.value, "Continue after the exam")
  assert.equal(
    document.querySelectorAll('[data-base-ui-focus-guard][tabindex="0"]')
      .length,
    0
  )
  await act(() =>
    root.render(
      createElement(
        StrictMode,
        null,
        createElement(FloatingAgentChat, { hidden: false })
      )
    )
  )
  assert.equal(editor.dataset.active, "true")
  assert.equal(editor.value, "Continue after the exam")
})
