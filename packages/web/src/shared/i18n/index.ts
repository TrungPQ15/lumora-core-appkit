import en from "./locales/en"
import vi from "./locales/vi"
import ja from "./locales/ja"
import zh from "./locales/zh"
import ko from "./locales/ko"

export type Locale = "en" | "vi" | "ja" | "zh" | "ko"
import type { MessageKey as CoreMessageKey } from "./locales/en"
import type { ProductMessageKey } from "./productMessages"

export type { CoreMessageKey, ProductMessageKey }
/** Every key `t()` accepts: the Core catalog plus the keys the product declares. */
export type MessageKey = CoreMessageKey | ProductMessageKey
export const messages = { en, vi, ja, zh, ko }

export const localeNames: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
  ja: "日本語",
  zh: "中文",
  ko: "한국어",
}
