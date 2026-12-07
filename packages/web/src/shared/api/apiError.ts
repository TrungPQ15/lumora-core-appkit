import {
  ApiErrorStatus,
  normalizeApiError as normalizeSdkApiError,
} from "@trungpq15/lumora-ai-sdk"
import {
  messages,
  type CoreMessageKey,
  type Locale,
} from "@trungpq15/lumora-core-web/shared/i18n"
import { currentLocale } from "@trungpq15/lumora-core-web/shared/i18n/currentLocale"
import { registeredProductMessages } from "@trungpq15/lumora-core-web/shared/i18n/productCatalog"

export { ApiErrorStatus }

function isZodError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    error.name === "ZodError"
  )
}

export function normalizeApiError(error: unknown, fallback?: string) {
  return normalizeSdkApiError(
    isZodError(error) ? { message: fallback } : error,
    fallback
  )
}

/** Codes the server sends that already have a message under another key. */
const codeMessageKeys: Readonly<Record<string, CoreMessageKey>> = {
  AUTH_TOO_MANY_ATTEMPTS: "auth.signInTooManyAttempts",
  USAGE_LIMIT_REACHED: "billing.usage.limitReached",
  EXTERNAL_EMAIL_NOT_VERIFIED: "auth.external.emailNotVerified",
  EXTERNAL_EMAIL_MISSING: "auth.external.emailMissing",
  EXTERNAL_LINKED_ELSEWHERE: "auth.external.linkedElsewhere",
  EXTERNAL_PROVIDER_ALREADY_LINKED: "auth.external.providerAlreadyLinked",
  EXTERNAL_LAST_SIGN_IN_METHOD: "auth.external.lastSignInMethod",
  EXTERNAL_TICKET_INVALID: "auth.external.expired",
  CONCURRENCY_CONFLICT: "errors.api.concurrency",
  UNAUTHORIZED: "errors.api.unauthorized",
  FORBIDDEN: "errors.api.forbidden",
  REQUEST_TIMEOUT: "errors.api.timeout",
  MAINTENANCE: "errors.api.maintenance",
  // aiSdkQuery's code when the request got no answer.
  AI_API_ERROR: "errors.api.network",
}

const statusMessageKeys: Readonly<Record<number, CoreMessageKey>> = {
  [ApiErrorStatus.Unauthorized]: "errors.api.unauthorized",
  [ApiErrorStatus.Forbidden]: "errors.api.forbidden",
  [ApiErrorStatus.NotFound]: "errors.api.notFound",
  408: "errors.api.timeout",
  429: "errors.api.rateLimited",
  503: "errors.api.maintenance",
}

/** The product's message first (its own error codes), then Core's, as `useLocale().t` does. */
function text(locale: Locale, key: string): string | undefined {
  return (
    registeredProductMessages()[locale]?.[key] ??
    (messages[locale] as Readonly<Record<string, string>>)[key]
  )
}

/** RTK Query's own failures (no response from the server), which carry a text status instead of a number. */
const transportMessageKeys: Readonly<Record<string, CoreMessageKey>> = {
  FETCH_ERROR: "errors.api.network",
  TIMEOUT_ERROR: "errors.api.timeout",
}

function transportKey(error: unknown): CoreMessageKey | undefined {
  if (error instanceof TypeError) return "errors.api.network"
  const status =
    typeof error === "object" && error !== null && "status" in error
      ? error.status
      : undefined
  return typeof status === "string" ? transportMessageKeys[status] : undefined
}

/** The numbers and names the server sent with the error (`values`), which its message mentions. */
function errorValues(error: unknown): Readonly<Record<string, string>> {
  if (typeof error !== "object" || error === null) return {}
  // An RTK Query error keeps the response body in `data`; an SDK ApiError also has `values` itself.
  const data = "data" in error ? error.data : undefined
  const values =
    "values" in error && error.values
      ? error.values
      : typeof data === "object" && data !== null && "values" in data
        ? data.values
        : undefined
  if (typeof values !== "object" || values === null) return {}
  return Object.fromEntries(
    Object.entries(values).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string"
    )
  )
}

/** The catalog text with the error's values filled in; undefined when a value it needs is missing. */
function worded(
  template: string | undefined,
  values: Readonly<Record<string, string>>
): string | undefined {
  if (template === undefined) return undefined
  let complete = true
  const filled = template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
    const value = values[name]
    if (value === undefined) complete = false
    return value ?? placeholder
  })
  return complete ? filled : undefined
}

/**
 * A coded problem the server sent inside a response (not as a failed request), worded in the reader's language;
 * the server's English text when the catalog has no wording for it.
 */
export function wordErrorCode(
  code: string | null | undefined,
  values: Readonly<Record<string, string>> | null | undefined,
  fallback: string
): string {
  if (!code) return fallback
  const key = codeMessageKeys[code] ?? `errors.code.${code}`
  return worded(text(currentLocale(), key), values ?? {}) ?? fallback
}

/**
 * The message to show for a failed request, in the reader's language (owner rule 2026-12-07: no hard-coded text).
 * In order: the error's own code (`errors.code.<CODE>` in the product's or Core's catalog, or a known alias, with the
 * values the server sent filled in), the HTTP status (sign-in, permission, not found, too many requests, maintenance),
 * a lost connection, then the server's English text for English readers and the caller's translated `fallback` for
 * everyone else. A correlation id is added for support.
 */
export function getApiErrorMessage(error: unknown, fallback: string): string {
  const normalized = normalizeApiError(error, fallback)
  const locale = currentLocale()
  const code = normalized.errorCode
  const key = code
    ? (codeMessageKeys[code] ?? `errors.code.${code}`)
    : undefined
  const statusKey = statusMessageKeys[normalized.status] ?? transportKey(error)
  const message =
    (key ? worded(text(locale, key), errorValues(error)) : undefined) ??
    (statusKey ? text(locale, statusKey) : undefined) ??
    (locale === "en" ? normalized.message || fallback : fallback)
  const reference = normalized.correlationId
  return reference
    ? (text(locale, "errors.api.withReference") ?? "{message} ({id})")
        .replace("{message}", message)
        .replace("{id}", reference)
    : message
}
