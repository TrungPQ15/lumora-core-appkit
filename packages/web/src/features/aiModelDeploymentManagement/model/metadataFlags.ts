// Only reasoning deployments return a thinking summary; the API reads this metadata key (AiModelCapabilities).
export const reasoningSummaryKey = "supportsReasoningSummary"

export function readMetadataFlag(text: string, key: string): boolean {
  try {
    const value: unknown = JSON.parse(text.trim() || "{}")
    return (
      typeof value === "object" &&
      value !== null &&
      !Array.isArray(value) &&
      (value as Record<string, unknown>)[key] === true
    )
  } catch {
    return false
  }
}

/** The metadata JSON with the flag set or removed; null when the text is not a JSON object (the switch is then disabled). */
export function writeMetadataFlag(
  text: string,
  key: string,
  on: boolean
): string | null {
  try {
    const value: unknown = JSON.parse(text.trim() || "{}")
    if (typeof value !== "object" || value === null || Array.isArray(value))
      return null
    const next: Record<string, unknown> = {
      ...(value as Record<string, unknown>),
    }
    if (on) next[key] = true
    else delete next[key]
    return Object.keys(next).length === 0 ? "" : JSON.stringify(next, null, 2)
  } catch {
    return null
  }
}
