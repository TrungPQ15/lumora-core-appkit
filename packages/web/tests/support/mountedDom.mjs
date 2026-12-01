import { JSDOM } from "jsdom"

export function installMountedDom() {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", {
    url: "http://localhost/",
    pretendToBeVisual: true,
  })
  const descriptors = new Map()
  for (const name of [
    "window",
    "document",
    "navigator",
    "Node",
    "Element",
    "HTMLElement",
    "HTMLInputElement",
    "HTMLButtonElement",
    "HTMLAnchorElement",
    "Document",
    "DocumentFragment",
    "MutationObserver",
    "Event",
    "MouseEvent",
    "KeyboardEvent",
    "FocusEvent",
  ]) {
    descriptors.set(name, Object.getOwnPropertyDescriptor(globalThis, name))
    Object.defineProperty(globalThis, name, {
      configurable: true,
      writable: true,
      value: name === "window" ? dom.window : dom.window[name],
    })
  }
  for (const name of [
    "getComputedStyle",
    "requestAnimationFrame",
    "cancelAnimationFrame",
  ]) {
    descriptors.set(name, Object.getOwnPropertyDescriptor(globalThis, name))
    Object.defineProperty(globalThis, name, {
      configurable: true,
      writable: true,
      value: dom.window[name].bind(dom.window),
    })
  }
  descriptors.set(
    "IS_REACT_ACT_ENVIRONMENT",
    Object.getOwnPropertyDescriptor(globalThis, "IS_REACT_ACT_ENVIRONMENT")
  )
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  const queries = new Map()
  dom.window.matchMedia = (query) => {
    if (!queries.has(query)) {
      const target = new dom.window.EventTarget()
      target.matches = false
      target.media = query
      queries.set(query, target)
    }
    return queries.get(query)
  }
  return {
    window: dom.window,
    setMedia(query, matches) {
      const target = dom.window.matchMedia(query)
      target.matches = matches
      target.dispatchEvent(new dom.window.Event("change"))
    },
    restore() {
      dom.window.close()
      for (const [name, descriptor] of descriptors) {
        if (descriptor) Object.defineProperty(globalThis, name, descriptor)
        else delete globalThis[name]
      }
    },
  }
}
