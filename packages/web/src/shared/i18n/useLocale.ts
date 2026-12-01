"use client"

import { useEffect, useSyncExternalStore } from "react"
import {
  messages,
  type Locale,
  type MessageKey,
} from "@trungpq15/lumora-core-web/shared/i18n"
import { useProductMessages } from "@trungpq15/lumora-core-web/shared/i18n/productMessages"

const localeStorageKey = "lumora-locale"
const localeChangeEvent = "lumora-locale-change"
const locales = new Set<Locale>(["en", "vi", "ja", "zh", "ko"])

function subscribe(onLocaleChange: () => void) {
  window.addEventListener(localeChangeEvent, onLocaleChange)
  window.addEventListener("storage", onLocaleChange)

  return () => {
    window.removeEventListener(localeChangeEvent, onLocaleChange)
    window.removeEventListener("storage", onLocaleChange)
  }
}

function getSnapshot(): Locale {
  const storedLocale = window.localStorage.getItem(localeStorageKey)
  return storedLocale && locales.has(storedLocale as Locale)
    ? (storedLocale as Locale)
    : "vi"
}

function getServerSnapshot(): Locale {
  return "vi"
}

export function setLocale(locale: Locale) {
  window.localStorage.setItem(localeStorageKey, locale)
  window.dispatchEvent(new Event(localeChangeEvent))
}

export function useLocale() {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const productMessages = useProductMessages()

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return {
    locale,
    setLocale,
    // The product's messages first, then Core's.
    t: (key: MessageKey): string =>
      productMessages[locale]?.[key] ??
      (messages[locale] as Readonly<Record<string, string>>)[key],
  }
}
