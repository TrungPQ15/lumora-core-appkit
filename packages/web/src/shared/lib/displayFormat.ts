import type { Locale } from "@trungpq15/lumora-core-web/shared/i18n"

export function personDisplayName(
  person: Readonly<{
    firstName: string | null
    lastName: string | null
    email: string
  }>
): string {
  const name = [person.firstName, person.lastName]
    .filter((part): part is string => Boolean(part?.trim()))
    .join(" ")
  return name || person.email
}

export function nameInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => Array.from(part)[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export function formatCount(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale).format(value)
}

/** Whole-number percentage that only reaches 100 once every item is done; multiplying first keeps it exact. */
export function percentOf(completed: number, total: number): number {
  return total <= 0 ? 0 : Math.min(100, Math.floor((completed * 100) / total))
}

/** Lets a standalone label such as "Hôm qua" continue a sentence; scripts without case are unchanged. */
export function lowerFirst(text: string, locale: Locale): string {
  const [first = "", ...rest] = Array.from(text)
  return first.toLocaleLowerCase(locale) + rest.join("")
}

/** Fills "{name}"-style placeholders; unknown placeholders are left untouched. */
export function fillMessage(
  template: string,
  values: Readonly<Record<string, string | number>>
): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    key in values ? String(values[key]) : placeholder
  )
}

const relativeUnits: readonly (readonly [
  Intl.RelativeTimeFormatUnit,
  number,
])[] = [
  ["year", 31_536_000],
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
]

/** Past-only relative time; slight clock skew never produces "in a few seconds". */
export function formatRelativeTime(
  isoDate: string,
  locale: Locale,
  now = Date.now()
): string {
  const timestamp = Date.parse(isoDate)
  if (Number.isNaN(timestamp)) return ""

  const elapsedSeconds = Math.min(0, Math.round((timestamp - now) / 1000))
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: "auto" })
  for (const [unit, seconds] of relativeUnits) {
    if (Math.abs(elapsedSeconds) >= seconds)
      return formatter.format(Math.round(elapsedSeconds / seconds), unit)
  }
  return formatter.format(0, "second")
}

/** A date and time in the reader's language, for example when a link stops working. */
export function formatDateTime(isoDate: string, locale: Locale): string {
  const timestamp = Date.parse(isoDate)
  if (Number.isNaN(timestamp)) return ""
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(timestamp)
}
