/**
 * The API answers every request with 503 and the code MAINTENANCE while it is under maintenance (Core
 * MaintenanceMiddleware). The API transport sends the person to the maintenance page on that answer, so nothing polls
 * for the status; the page brings them back where they were once the API is open again.
 */
export const maintenanceErrorCode = "MAINTENANCE"
export const maintenancePath = "/maintenance"

export function isMaintenanceError(error: unknown): boolean {
  if (
    typeof error !== "object" ||
    error === null ||
    !("status" in error) ||
    error.status !== 503
  )
    return false
  const data = "data" in error ? error.data : null
  return (
    typeof data === "object" &&
    data !== null &&
    "code" in data &&
    data.code === maintenanceErrorCode
  )
}

/** Only a path inside this app (never another site): "/agents?x=1" yes, "//evil.test" or "https://…" no. */
export function safeReturnPath(
  value: string | null | undefined
): string | null {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.startsWith("/\\")
  )
    return null
  if (
    value === maintenancePath ||
    value.startsWith(`${maintenancePath}?`) ||
    value.startsWith(`${maintenancePath}/`)
  )
    return null
  return value
}

export function openMaintenancePage(): void {
  if (
    typeof window === "undefined" ||
    window.location.pathname.startsWith(maintenancePath)
  )
    return
  const returnTo = `${window.location.pathname}${window.location.search}${window.location.hash}`
  window.location.replace(
    `${maintenancePath}?returnTo=${encodeURIComponent(returnTo)}`
  )
}
