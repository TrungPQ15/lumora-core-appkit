"use client"

import { useSyncExternalStore } from "react"
import { authSessionExpiredEvent } from "@trungpq15/lumora-core-web/shared/api/authEvents"
import {
  clearCurrentTenantId,
  setCurrentTenantId,
} from "@trungpq15/lumora-core-web/shared/api/tenantContext"
import type {
  CurrentProfileResponse,
  ProfileResponse,
} from "@trungpq15/lumora-core-web/shared/api/identityContracts"

const authSessionChangeEvent = "lumora-auth-session-change"
const authSessionWindowKey = "__lumoraAuthSession"
export type AuthSession = (ProfileResponse | CurrentProfileResponse) & {
  avatarUrl?: string | null
}

let currentSession: AuthSession | null = null

type AuthWindow = Window & {
  [authSessionWindowKey]?: AuthSession | null
}

function getAuthWindow(): AuthWindow | null {
  return typeof window === "undefined" ? null : (window as AuthWindow)
}

function notifySubscribers() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(authSessionChangeEvent))
  }
}

function clearSessionState() {
  currentSession = null
  clearCurrentTenantId()
  const authWindow = getAuthWindow()
  if (authWindow) authWindow[authSessionWindowKey] = null
}

function subscribe(onSessionChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined
  }

  window.addEventListener(authSessionChangeEvent, onSessionChange)
  const handleExpiredSession = () => {
    clearSessionState()
    notifySubscribers()
  }
  window.addEventListener(authSessionExpiredEvent, handleExpiredSession)
  return () => {
    window.removeEventListener(authSessionChangeEvent, onSessionChange)
    window.removeEventListener(authSessionExpiredEvent, handleExpiredSession)
  }
}

function getServerSnapshot(): ProfileResponse | null {
  return null
}

export function getAuthSession(): AuthSession | null {
  return getAuthWindow()?.[authSessionWindowKey] ?? currentSession
}

export function startAuthSession(session: AuthSession): void {
  currentSession = session
  setCurrentTenantId(session.tenantId)
  const authWindow = getAuthWindow()
  if (authWindow) authWindow[authSessionWindowKey] = session
  notifySubscribers()
}

export function endAuthSession(): void {
  clearSessionState()
  notifySubscribers()
}

export function useAuthSession(): AuthSession | null {
  return useSyncExternalStore(subscribe, getAuthSession, getServerSnapshot)
}
