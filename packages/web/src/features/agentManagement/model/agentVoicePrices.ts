import type { AgentVoicePrices } from "@trungpq15/lumora-ai-sdk"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

export type VoicePriceKey = keyof AgentVoicePrices
/** The typed text of each price; numbers are read only when saving. */
export type VoicePriceDraft = Record<VoicePriceKey, string>

export const voicePriceFields: readonly {
  key: VoicePriceKey
  label: MessageKey
  required: boolean
  placeholder: string
}[] = [
  {
    key: "textInput",
    label: "agents.voicePrice.textInput",
    required: true,
    placeholder: "4",
  },
  {
    key: "cachedInput",
    label: "agents.voicePrice.cachedInput",
    required: false,
    placeholder: "0.4",
  },
  {
    key: "textOutput",
    label: "agents.voicePrice.textOutput",
    required: true,
    placeholder: "16",
  },
  {
    key: "audioInput",
    label: "agents.voicePrice.audioInput",
    required: true,
    placeholder: "32",
  },
  {
    key: "audioOutput",
    label: "agents.voicePrice.audioOutput",
    required: true,
    placeholder: "64",
  },
]

const text = (value: number | null | undefined) =>
  value === null || value === undefined ? "" : String(value)

export function toVoicePriceDraft(
  prices: AgentVoicePrices | null | undefined
): VoicePriceDraft {
  return {
    textInput: text(prices?.textInput),
    cachedInput: text(prices?.cachedInput),
    textOutput: text(prices?.textOutput),
    audioInput: text(prices?.audioInput),
    audioOutput: text(prices?.audioOutput),
  }
}

const parse = (value: string) => {
  if (value.trim() === "") return null
  const number = Number(value)
  return Number.isFinite(number) && number >= 0 && number <= 10_000
    ? number
    : undefined
}

/**
 * The prices the API accepts, or null while a required price is missing or a value is not a number from 0 to 10,000.
 * The cached price is optional and may not exceed the text input price.
 */
export function toVoicePrices(draft: VoicePriceDraft): AgentVoicePrices | null {
  const values = Object.fromEntries(
    voicePriceFields.map(({ key }) => [key, parse(draft[key])])
  ) as Record<VoicePriceKey, number | null | undefined>
  if (
    voicePriceFields.some(
      ({ key, required }) =>
        values[key] === undefined || (required && values[key] === null)
    )
  )
    return null
  const prices = values as AgentVoicePrices
  if (
    prices.cachedInput !== null &&
    prices.textInput !== null &&
    prices.cachedInput > prices.textInput
  )
    return null
  return prices
}
