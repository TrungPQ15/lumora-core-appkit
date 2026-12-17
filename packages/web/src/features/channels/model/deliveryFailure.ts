import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

/**
 * Why a message to a customer was not delivered, from the error the server kept on it (2026-12-17): "HTTP 401,
 * Telegram code 401", "HTTP 400, Facebook code 10/2018278", "TokenUnreadable" or an exception name. Null when there
 * is no error to explain.
 */
export function deliveryFailureKey(
  error: string | null | undefined
): MessageKey | null {
  if (!error) return null
  const platform = /(Telegram|Facebook) code (\d+)(?:\/(\d+))?/.exec(error)
  if (platform) {
    const [, app, code, subcode] = platform
    if (app === "Telegram") {
      if (code === "401" || code === "404") return "inbox.failure.token"
      if (code === "403") return "inbox.failure.blocked"
      if (code === "429") return "inbox.failure.rateLimited"
      return "inbox.failure.rejected"
    }
    if (code === "190") return "inbox.failure.token"
    if (code === "551") return "inbox.failure.blocked"
    if (code === "4" || code === "32" || code === "613")
      return "inbox.failure.rateLimited"
    if (code === "10" && subcode === "2018278") return "inbox.failure.window"
    return "inbox.failure.rejected"
  }
  if (error === "TokenUnreadable") return "inbox.failure.token"
  if (/HttpRequestException|TaskCanceledException/.test(error))
    return "inbox.failure.network"
  return "inbox.failure.rejected"
}
