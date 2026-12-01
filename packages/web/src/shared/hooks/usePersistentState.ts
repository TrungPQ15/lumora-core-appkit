"use client"

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react"

const changeEvent = "lumora-persistent-state-change"
const memoryValues = new Map<string, string | null>()
let storageWarningReported = false

function reportStorageFailure() {
  if (storageWarningReported) return
  storageWarningReported = true
  console.warn(
    "Browser storage is unavailable or invalid. UI preferences may not survive a reload."
  )
}

function readRaw(key: string) {
  if (typeof window === "undefined") return null
  if (memoryValues.has(key)) return memoryValues.get(key) ?? null
  try {
    return localStorage.getItem(key)
  } catch {
    reportStorageFailure()
    return null
  }
}

/** Reads a JSON value saved in localStorage; unavailable storage or bad data yield `undefined`. */
export function readStoredValue(key: string): unknown {
  try {
    const raw = readRaw(key)
    return raw === null ? undefined : JSON.parse(raw)
  } catch {
    reportStorageFailure()
    return undefined
  }
}

/** Saves (or with `undefined` removes) a JSON value and notifies every `usePersistentState` of that key. */
export function writeStoredValue(key: string, value: unknown) {
  const raw = value === undefined ? null : JSON.stringify(value)
  try {
    if (raw === null) localStorage.removeItem(key)
    else localStorage.setItem(key, raw)
    memoryValues.delete(key)
  } catch {
    memoryValues.set(key, raw)
    reportStorageFailure()
  }
  window.dispatchEvent(new window.CustomEvent(changeEvent, { detail: key }))
}

function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(changeEvent, onChange)
    window.removeEventListener("storage", onChange)
  }
}

/**
 * UI state that survives reloads and is shared by every component using the same key (e.g. a collapsed panel).
 * The server render and first client render use `fallback`, so hydration never mismatches.
 */
export function usePersistentState<T>(
  key: string,
  fallback: T,
  accept: (value: unknown) => value is T
) {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null
  )
  // The setter must keep its identity across renders even when callers pass a new literal ({} or []) each time:
  // effects that depend on it would otherwise run after every render (2026-11-25: the menu could not open a group).
  const fallbackRef = useRef(fallback)
  const acceptRef = useRef(accept)
  useEffect(() => {
    fallbackRef.current = fallback
    acceptRef.current = accept
  })
  const value = useMemo(() => {
    if (raw === null) return fallback
    try {
      const parsed: unknown = JSON.parse(raw)
      return accept(parsed) ? parsed : fallback
    } catch {
      reportStorageFailure()
      return fallback
    }
  }, [accept, fallback, raw])
  const setValue = useCallback(
    (next: T | ((current: T) => T)) => {
      const current = readStoredValue(key)
      const base = acceptRef.current(current) ? current : fallbackRef.current
      writeStoredValue(
        key,
        typeof next === "function" ? (next as (current: T) => T)(base) : next
      )
    },
    [key]
  )
  return [value, setValue] as const
}

export const isBoolean = (value: unknown): value is boolean =>
  typeof value === "boolean"
