import assert from "node:assert/strict"
import { after, afterEach, beforeEach, test } from "node:test"
import { act, createElement, StrictMode } from "react"
import { installMountedDom } from "./support/mountedDom.mjs"
import { createSourceLoader } from "./support/sourceModules.mjs"

const dom = installMountedDom()
const storageDescriptor = Object.getOwnPropertyDescriptor(
  globalThis,
  "localStorage"
)
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: dom.window.localStorage,
})
const { createRoot } = await import("react-dom/client")
const loader = createSourceLoader()
const { usePersistentState, isBoolean } = await loader.importSource(
  "src/shared/hooks/usePersistentState.ts"
)
const { useFocusMode, useIsFocusMode } = await loader.importSource(
  "src/shared/hooks/useFocusMode.ts"
)
let container, root

function Preference({ id }) {
  const [collapsed, setCollapsed] = usePersistentState(
    "panel-collapsed",
    false,
    isBoolean
  )
  return createElement(
    "button",
    { id, onClick: () => setCollapsed((current) => !current) },
    String(collapsed)
  )
}

function FocusLock({ active }) {
  useFocusMode(active)
  return null
}

function FocusState() {
  return createElement("output", null, String(useIsFocusMode()))
}

beforeEach(() => {
  localStorage.clear()
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
})
afterEach(async () => {
  await act(() => root.unmount())
  container.remove()
})
after(() => {
  if (storageDescriptor)
    Object.defineProperty(globalThis, "localStorage", storageDescriptor)
  else delete globalThis.localStorage
  dom.restore()
})

test("collapse state synchronizes consumers and survives remounts without resetting on renders", async () => {
  const render = () =>
    createElement(
      StrictMode,
      null,
      createElement(Preference, { id: "first" }),
      createElement(Preference, { id: "second" })
    )
  await act(() => root.render(render()))
  await act(() => container.querySelector("#first").click())
  assert.equal(localStorage.getItem("panel-collapsed"), "true")
  assert.deepEqual(
    [...container.querySelectorAll("button")].map((node) => node.textContent),
    ["true", "true"]
  )
  await act(() => root.render(render()))
  assert.equal(container.querySelector("#first").textContent, "true")
  await act(() => root.unmount())
  root = createRoot(container)
  await act(() => root.render(render()))
  assert.equal(container.querySelector("#first").textContent, "true")
  await act(() => {
    localStorage.setItem("panel-collapsed", "false")
    window.dispatchEvent(
      new window.StorageEvent("storage", {
        key: "panel-collapsed",
        newValue: "false",
      })
    )
  })
  assert.equal(container.querySelector("#first").textContent, "false")
})

test("invalid saved types use the default and failed writes retain working in-memory state with a safe warning", async () => {
  localStorage.setItem("panel-collapsed", '"invalid"')
  await act(() => root.render(createElement(Preference, { id: "first" })))
  assert.equal(container.querySelector("#first").textContent, "false")
  const prototype = Object.getPrototypeOf(localStorage)
  const original = prototype.setItem
  const warn = console.warn
  const warnings = []
  prototype.setItem = () => {
    throw new window.DOMException("Denied", "SecurityError")
  }
  console.warn = (message) => warnings.push(message)
  try {
    await act(() => container.querySelector("#first").click())
    assert.equal(container.querySelector("#first").textContent, "true")
    await act(() => container.querySelector("#first").click())
    assert.equal(container.querySelector("#first").textContent, "false")
    assert.equal(warnings.length, 1)
    assert.match(warnings[0], /UI preferences may not survive a reload/)
    assert.doesNotMatch(warnings[0], /panel-collapsed|Denied/)
  } finally {
    prototype.setItem = original
    console.warn = warn
  }
})

test("focus mode balances overlapping exam locks and cleans up in StrictMode and on unmount", async () => {
  const render = (first, second) =>
    createElement(
      StrictMode,
      null,
      createElement(FocusLock, { key: "one", active: first }),
      createElement(FocusLock, { key: "two", active: second }),
      createElement(FocusState)
    )
  await act(() => root.render(render(true, true)))
  assert.equal(container.querySelector("output").textContent, "true")
  await act(() => root.render(render(false, true)))
  assert.equal(container.querySelector("output").textContent, "true")
  await act(() => root.render(render(false, false)))
  assert.equal(container.querySelector("output").textContent, "false")
  await act(() => root.render(render(true, false)))
  await act(() => root.render(createElement(FocusState)))
  assert.equal(container.querySelector("output").textContent, "false")
})
