import * as React from "react"

const mobileBreakpoint = 768
const mobileQuery = `(max-width: ${mobileBreakpoint - 1}px)`

function subscribe(onStoreChange: () => void) {
  const mediaQueryList = window.matchMedia(mobileQuery)
  mediaQueryList.addEventListener("change", onStoreChange)
  return () => mediaQueryList.removeEventListener("change", onStoreChange)
}

function getSnapshot() {
  return window.matchMedia(mobileQuery).matches
}

function getServerSnapshot() {
  return false
}

export function useIsMobile() {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
