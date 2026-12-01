import {
  AiReasoningEffort,
  maxUsdPerMillionTokens,
} from "./aiModelDeploymentContracts"

/** Reasoning levels in the order admins pick them. */
export const reasoningEfforts: readonly AiReasoningEffort[] = [
  AiReasoningEffort.None,
  AiReasoningEffort.Minimal,
  AiReasoningEffort.Low,
  AiReasoningEffort.Medium,
  AiReasoningEffort.High,
  AiReasoningEffort.XHigh,
]

export function isReasoningEffort(value: unknown): value is AiReasoningEffort {
  return (
    typeof value === "string" &&
    (reasoningEfforts as readonly string[]).includes(value)
  )
}

/**
 * Reads a price typed in USD per million tokens. Empty text is "no price" (null); a comma works as the decimal
 * separator; anything negative, above the API maximum or with more than 8 decimals is invalid (undefined).
 */
export function parsePrice(text: string): number | null | undefined {
  const trimmed = text.trim()
  if (trimmed === "") return null
  const normalized = trimmed.includes(".") ? trimmed : trimmed.replace(",", ".")
  if (!/^\d+(\.\d{1,8})?$/.test(normalized)) return undefined
  const value = Number(normalized)
  return value <= maxUsdPerMillionTokens ? value : undefined
}

export function priceText(value: number | null | undefined): string {
  return value == null ? "" : String(value)
}

/** "$2.50", "$0.075": at least cents, never rounding away a real price. */
export function formatUsd(value: number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 8,
  }).format(value)
}
