import { normalizeApiError } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

const errorCodeMessages: Readonly<Record<string, MessageKey>> = {
  EXTERNAL_EMAIL_NOT_VERIFIED: "auth.external.emailNotVerified",
  EXTERNAL_EMAIL_MISSING: "auth.external.emailMissing",
  EXTERNAL_LINKED_ELSEWHERE: "auth.external.linkedElsewhere",
  EXTERNAL_PROVIDER_ALREADY_LINKED: "auth.external.providerAlreadyLinked",
  EXTERNAL_LAST_SIGN_IN_METHOD: "auth.external.lastSignInMethod",
  EXTERNAL_TICKET_INVALID: "auth.external.expired",
}

const callbackErrorMessages: Readonly<Record<string, MessageKey>> = {
  cancelled: "auth.external.cancelled",
  expired: "auth.external.expired",
  unauthorized: "auth.external.signInFirst",
}

/** The message for an error code the API put in the `#externalError=` fragment. */
export function externalCallbackErrorKey(error: string): MessageKey {
  return callbackErrorMessages[error] ?? "auth.external.failed"
}

/** A localized message for the external sign-in errors the API names; null for other errors. */
export function externalApiErrorKey(error: unknown): MessageKey | null {
  const code = normalizeApiError(error).code
  return code ? (errorCodeMessages[code] ?? null) : null
}
