import {
  ApiErrorStatus,
  getApiErrorMessage as getSdkApiErrorMessage,
  normalizeApiError as normalizeSdkApiError,
} from "@trungpq15/lumora-ai-sdk"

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

export function getApiErrorMessage(error: unknown, fallback: string): string {
  return getSdkApiErrorMessage(normalizeApiError(error, fallback), fallback)
}
