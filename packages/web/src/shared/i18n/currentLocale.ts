import type { Locale } from "@trungpq15/lumora-core-web/shared/i18n"

/** Where the chosen language is kept, and the event that announces a change (one place for both). */
export const localeStorageKey = "lumora-locale"
export const localeChangeEvent = "lumora-locale-change"
export const defaultLocale: Locale = "vi"
export const supportedLocales: ReadonlySet<Locale> = new Set<Locale>([
  "en",
  "vi",
  "ja",
  "zh",
  "ko",
])

/**
 * The reader's language outside React (for example when wording an API error); `useLocale` reads the same value.
 * On the server it is the default language.
 */
export function currentLocale(): Locale {
  if (typeof window === "undefined") return defaultLocale
  const stored = window.localStorage.getItem(localeStorageKey)
  return stored && supportedLocales.has(stored as Locale)
    ? (stored as Locale)
    : defaultLocale
}
