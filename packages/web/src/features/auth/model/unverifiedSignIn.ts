import { normalizeApiError } from "@trungpq15/lumora-core-web/shared/api/apiError"

/** Sign-in answers a correct password on an account whose email is not verified yet with this code (403). */
export const emailNotVerifiedCode = "AUTH_EMAIL_NOT_VERIFIED"

export function isEmailNotVerified(error: unknown): boolean {
  return normalizeApiError(error).errorCode === emailNotVerifiedCode
}

/**
 * The page where the code is entered. `sentAt` (when a code was just sent) starts its resend countdown; without it
 * the page offers to send a code at once.
 */
export function verifyEmailPath(email: string, sentAt?: number): string {
  const query = new URLSearchParams({ email })
  if (sentAt) query.set("sentAt", String(sentAt))
  return `/verify-email?${query.toString()}`
}
