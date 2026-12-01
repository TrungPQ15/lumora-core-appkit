import { clientEnv } from "@trungpq15/lumora-core-web/shared/config/clientEnv"
import type { ExternalProvider } from "@trungpq15/lumora-core-web/features/auth/model/authContracts"

export type ExternalSignInMode = "signin" | "link"

export type PendingExternalSignIn = Readonly<{
  provider: ExternalProvider
  mode: ExternalSignInMode
  codeVerifier: string
  startedAt: number
}>

export type ExternalCallback =
  | Readonly<{ kind: "ticket"; ticket: string; pending: PendingExternalSignIn }>
  | Readonly<{ kind: "error"; error: string }>

const storageKey = "lumora.externalSignIn"
const maxPendingAgeMs = 10 * 60 * 1000

function base64Url(bytes: Uint8Array): string {
  let binary = ""
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

/**
 * Starts the provider flow with a full-page navigation to the API. The PKCE verifier stays in
 * this tab's session storage; the API only sees its SHA-256 challenge, so the ticket that comes
 * back can be exchanged only from here.
 */
export async function startExternalSignIn(
  provider: ExternalProvider,
  mode: ExternalSignInMode,
  /** Where the API sends the person back, for example the current sign-in page with its query. */
  returnPath: string
): Promise<void> {
  const codeVerifier = base64Url(crypto.getRandomValues(new Uint8Array(32)))
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(codeVerifier)
  )
  const pending: PendingExternalSignIn = {
    provider,
    mode,
    codeVerifier,
    startedAt: Date.now(),
  }
  sessionStorage.setItem(storageKey, JSON.stringify(pending))

  const query = new URLSearchParams({
    mode,
    returnUrl: new URL(returnPath, window.location.origin).toString(),
    codeChallenge: base64Url(new Uint8Array(digest)),
  })
  const apiBaseUrl = clientEnv.apiBaseUrl.replace(/\/+$/, "")
  // A full-page navigation to the API (which redirects to the provider), not to a Next.js page.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign(
    `${apiBaseUrl}/auth/external/${encodeURIComponent(provider)}/start?${query.toString()}`
  )
}

function readPending(): PendingExternalSignIn | null {
  try {
    const raw = sessionStorage.getItem(storageKey)
    sessionStorage.removeItem(storageKey)
    if (!raw) return null
    const value = JSON.parse(raw) as PendingExternalSignIn
    return typeof value.codeVerifier === "string" &&
      Date.now() - value.startedAt <= maxPendingAgeMs
      ? value
      : null
  } catch {
    return null
  }
}

/** Reads and clears the `#ticket=` or `#externalError=` fragment the API redirected back with. */
export function takeExternalCallback(
  mode: ExternalSignInMode
): ExternalCallback | null {
  const fragment = new URLSearchParams(window.location.hash.slice(1))
  const ticket = fragment.get("ticket")
  const error = fragment.get("externalError")
  if (!ticket && !error) return null

  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${window.location.search}`
  )
  const pending = readPending()
  if (error) return { kind: "error", error }
  if (!pending || pending.mode !== mode || !ticket)
    return { kind: "error", error: "expired" }
  return { kind: "ticket", ticket, pending }
}
