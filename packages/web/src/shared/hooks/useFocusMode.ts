"use client"

import { useEffect, useSyncExternalStore } from "react"

// Number of mounted screens that need the learner's full attention (e.g. a running exam).
let locks = 0
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

/** While `active`, distractions such as the floating assistant chat are hidden. */
export function useFocusMode(active: boolean) {
  useEffect(() => {
    if (!active) return
    locks += 1
    notify()
    return () => {
      locks -= 1
      notify()
    }
  }, [active])
}

export function useIsFocusMode() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    () => locks > 0,
    () => false
  )
}
