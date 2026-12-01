import { clientEnv } from "@trungpq15/lumora-core-web/shared/config/clientEnv"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"

/**
 * Tracks whether the browser has a network and whether the API answers.
 * The browser's online/offline events only describe the network interface, so API requests also
 * report their outcome: a failed fetch (or a gateway error) marks the server unreachable, and any
 * answer marks it reachable again. While something is wrong, a light probe retries with backoff.
 */
export enum ConnectionStatus {
  Online = "online",
  Offline = "offline",
  ServerUnreachable = "serverUnreachable",
}

const gatewayStatuses = new Set([502, 504])
const firstRetryMs = 2_000
const maxRetryMs = 30_000

type Listener = () => void

let serverReachable = true
let browserOnline = true
let started = false
let retryDelayMs = firstRetryMs
let retryTimer: ReturnType<typeof setTimeout> | null = null
let probing = false
const listeners = new Set<Listener>()

function currentStatus(): ConnectionStatus {
  if (!browserOnline) return ConnectionStatus.Offline
  return serverReachable
    ? ConnectionStatus.Online
    : ConnectionStatus.ServerUnreachable
}

let snapshot = ConnectionStatus.Online

function publish(): void {
  const next = currentStatus()
  if (next === snapshot) return
  snapshot = next
  if (next === ConnectionStatus.Online) {
    clearRetry()
    retryDelayMs = firstRetryMs
  } else {
    scheduleProbe()
  }
  listeners.forEach((listener) => listener())
}

function clearRetry(): void {
  if (retryTimer) clearTimeout(retryTimer)
  retryTimer = null
}

function scheduleProbe(): void {
  if (retryTimer || typeof window === "undefined") return
  retryTimer = setTimeout(() => {
    retryTimer = null
    void probeConnection()
  }, retryDelayMs)
  retryDelayMs = Math.min(retryDelayMs * 2, maxRetryMs)
}

function probeUrl(): string {
  return `${clientEnv.apiBaseUrl.replace(/\/+$/, "")}/${apiEndpoints.system.status}`
}

/** Asks the API once whether it answers; reconnects or schedules the next try. */
export async function probeConnection(): Promise<ConnectionStatus> {
  if (typeof window === "undefined" || probing) return snapshot
  probing = true
  clearRetry()
  browserOnline = navigator.onLine
  try {
    if (browserOnline) {
      const response = await fetch(probeUrl(), {
        cache: "no-store",
        credentials: "include",
      })
      serverReachable = !gatewayStatuses.has(response.status)
    }
  } catch {
    serverReachable = false
  } finally {
    probing = false
  }
  publish()
  if (snapshot !== ConnectionStatus.Online) scheduleProbe()
  return snapshot
}

/** Called by the API transport with each request's outcome. */
export function reportApiResponse(
  status: number | "FETCH_ERROR" | "TIMEOUT_ERROR" | string | undefined
): void {
  if (typeof window === "undefined") return
  const unreachable =
    status === "FETCH_ERROR" ||
    status === "TIMEOUT_ERROR" ||
    (typeof status === "number" && gatewayStatuses.has(status))
  if (unreachable === !serverReachable) return
  serverReachable = !unreachable
  publish()
}

function handleOnline(): void {
  browserOnline = true
  // The network is back; confirm the API answers before calling it reconnected.
  void probeConnection()
}

function handleOffline(): void {
  browserOnline = false
  publish()
}

function handleVisible(): void {
  if (
    document.visibilityState === "visible" &&
    snapshot !== ConnectionStatus.Online
  )
    void probeConnection()
}

function start(): void {
  if (started || typeof window === "undefined") return
  started = true
  browserOnline = navigator.onLine
  snapshot = currentStatus()
  window.addEventListener("online", handleOnline)
  window.addEventListener("offline", handleOffline)
  document.addEventListener("visibilitychange", handleVisible)
  if (snapshot !== ConnectionStatus.Online) scheduleProbe()
}

function stop(): void {
  if (!started) return
  started = false
  window.removeEventListener("online", handleOnline)
  window.removeEventListener("offline", handleOffline)
  document.removeEventListener("visibilitychange", handleVisible)
  clearRetry()
}

export function subscribeToConnection(listener: Listener): () => void {
  listeners.add(listener)
  start()
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) stop()
  }
}

export function getConnectionSnapshot(): ConnectionStatus {
  return snapshot
}

export function getServerConnectionSnapshot(): ConnectionStatus {
  return ConnectionStatus.Online
}
