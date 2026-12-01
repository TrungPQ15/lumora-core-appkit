"use client"

import { useEffect, useSyncExternalStore } from "react"
import { shareThemeAccent } from "@trungpq15/lumora-core-web/shared/lib/sharedThemeAccent"
import { applyThemedTabIcon } from "@trungpq15/lumora-core-web/shared/lib/themedTabIcon"

export type ThemeMode = "system" | "light" | "dark"
export type ThemeAccentColor = string

const storageKey = "lumora-theme-mode"
const accentStorageKey = "lumora-theme-accent"
const changeEvent = "lumora-theme-mode-change"
const accentChangeEvent = "lumora-theme-accent-change"
export const themeAccentPresets = [
  { id: "forest", color: "#35695f", labelKey: "theme.palette.forest" },
  { id: "ocean", color: "#246b86", labelKey: "theme.palette.ocean" },
  { id: "cobalt", color: "#405fba", labelKey: "theme.palette.cobalt" },
  { id: "berry", color: "#a14568", labelKey: "theme.palette.berry" },
  { id: "terracotta", color: "#b5533b", labelKey: "theme.palette.terracotta" },
  { id: "amber", color: "#956316", labelKey: "theme.palette.amber" },
  { id: "teal", color: "#18776e", labelKey: "theme.palette.teal" },
  { id: "slate", color: "#52677d", labelKey: "theme.palette.slate" },
] as const
const lightTokens: Record<string, string> = {
  "--background": "oklch(1 0 0)",
  "--foreground": "oklch(0.24 0.008 158)",
  "--card": "oklch(1 0 0)",
  "--card-foreground": "oklch(0.24 0.008 158)",
  "--popover": "oklch(1 0 0)",
  "--popover-foreground": "oklch(0.24 0.008 158)",
  "--primary": "oklch(0.38 0.065 164)",
  "--primary-foreground": "oklch(0.985 0.01 145)",
  "--secondary": "oklch(0.96 0.004 150)",
  "--secondary-foreground": "oklch(0.29 0.012 160)",
  "--muted": "oklch(0.96 0.004 150)",
  "--muted-foreground": "oklch(0.48 0.012 158)",
  "--accent": "oklch(0.97 0.004 150)",
  "--accent-foreground": "oklch(0.29 0.012 160)",
  "--destructive": "oklch(0.56 0.17 28)",
  "--border": "oklch(0.88 0.006 150)",
  "--input": "oklch(0.88 0.006 150)",
  "--ring": "oklch(0.62 0.065 156)",
  "--color-white": "#ffffff",
}
const darkTokens: Record<string, string> = {
  "--background": "oklch(0.17 0.022 164)",
  "--foreground": "oklch(0.93 0.012 145)",
  "--card": "oklch(0.22 0.023 163)",
  "--card-foreground": "oklch(0.93 0.012 145)",
  "--popover": "oklch(0.235 0.025 163)",
  "--popover-foreground": "oklch(0.93 0.012 145)",
  "--primary": "oklch(0.76 0.105 140)",
  "--primary-foreground": "oklch(0.22 0.035 160)",
  "--secondary": "oklch(0.29 0.028 160)",
  "--secondary-foreground": "oklch(0.91 0.018 145)",
  "--muted": "oklch(0.265 0.024 162)",
  "--muted-foreground": "oklch(0.72 0.018 150)",
  "--accent": "oklch(0.31 0.035 156)",
  "--accent-foreground": "oklch(0.94 0.015 145)",
  "--destructive": "oklch(0.72 0.14 25)",
  "--border": "oklch(0.36 0.025 160)",
  "--input": "oklch(0.35 0.025 160)",
  "--ring": "oklch(0.72 0.085 140)",
  "--color-white": "#ffffff",
}
let cachedStorageValue: string | null | undefined
let cachedThemeMode: ThemeMode = "system"
let cachedAccentStorageValue: string | null | undefined
let cachedAccentColor: ThemeAccentColor = "#35695f"

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "system" || value === "light" || value === "dark"
}

function getSnapshot(): ThemeMode {
  const storageValue = window.localStorage.getItem(storageKey)
  if (storageValue !== cachedStorageValue) {
    cachedStorageValue = storageValue
    cachedThemeMode = isThemeMode(storageValue) ? storageValue : "system"
  }
  return cachedThemeMode
}

function getServerSnapshot(): ThemeMode {
  return "system"
}

function getAccentSnapshot(): ThemeAccentColor {
  const storedColor = window.localStorage.getItem(accentStorageKey)
  if (storedColor !== cachedAccentStorageValue) {
    cachedAccentStorageValue = storedColor
    cachedAccentColor =
      storedColor && /^#[0-9a-f]{6}$/i.test(storedColor)
        ? storedColor
        : "#35695f"
  }
  return cachedAccentColor
}

function getServerAccentSnapshot(): ThemeAccentColor {
  return "#35695f"
}

function subscribe(onThemeChange: () => void) {
  window.addEventListener(changeEvent, onThemeChange)
  window.addEventListener("storage", onThemeChange)
  return () => {
    window.removeEventListener(changeEvent, onThemeChange)
    window.removeEventListener("storage", onThemeChange)
  }
}

export function setThemeMode(themeMode: ThemeMode) {
  window.localStorage.setItem(storageKey, themeMode)
  cachedStorageValue = themeMode
  cachedThemeMode = themeMode
  window.dispatchEvent(new Event(changeEvent))
}

export function setThemeAccentColor(accentColor: ThemeAccentColor) {
  if (!/^#[0-9a-f]{6}$/i.test(accentColor)) return
  window.localStorage.setItem(accentStorageKey, accentColor)
  cachedAccentStorageValue = accentColor
  cachedAccentColor = accentColor
  window.dispatchEvent(new Event(accentChangeEvent))
}

function getContrastingForeground(hexColor: string) {
  const channels = [1, 3, 5].map(
    (index) => Number.parseInt(hexColor.slice(index, index + 2), 16) / 255
  )
  const linearChannels = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  )
  const luminance =
    0.2126 * linearChannels[0] +
    0.7152 * linearChannels[1] +
    0.0722 * linearChannels[2]
  return luminance > 0.42 ? "#17332b" : "#ffffff"
}

export function useTheme() {
  const themeMode = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )
  const accentColor = useSyncExternalStore(
    (onAccentChange) => {
      window.addEventListener(accentChangeEvent, onAccentChange)
      window.addEventListener("storage", onAccentChange)
      return () => {
        window.removeEventListener(accentChangeEvent, onAccentChange)
        window.removeEventListener("storage", onAccentChange)
      }
    },
    getAccentSnapshot,
    getServerAccentSnapshot
  )

  useEffect(() => {
    const root = document.documentElement
    const colorSchemePreference = window.matchMedia(
      "(prefers-color-scheme: dark)"
    )
    const applyTheme = () => {
      const isDark =
        themeMode === "dark" ||
        (themeMode === "system" && colorSchemePreference.matches)
      const tokens = isDark ? darkTokens : lightTokens
      for (const [token, value] of Object.entries(tokens))
        root.style.setProperty(token, value)
      root.style.setProperty("--theme-accent", accentColor)
      const primaryColor = isDark
        ? `color-mix(in oklch, ${accentColor} 70%, white)`
        : accentColor
      const primaryForeground = isDark
        ? "#12231d"
        : getContrastingForeground(accentColor)
      root.style.setProperty("--primary", primaryColor)
      root.style.setProperty("--primary-foreground", primaryForeground)
      root.style.setProperty("--ring", accentColor)
      root.style.setProperty("--chart-1", accentColor)
      root.style.setProperty(
        "--sidebar-primary",
        isDark ? `color-mix(in oklch, ${accentColor} 68%, white)` : accentColor
      )
      root.style.setProperty("--sidebar-primary-foreground", primaryForeground)
      root.dataset.theme = isDark ? "dark" : "light"
      root.dataset.themeMode = themeMode
      root.classList.toggle("dark", isDark)
      root.style.colorScheme = isDark ? "dark" : "light"
    }

    applyTheme()
    // Only a colour the person chose is shared; without one the other sites keep their own.
    const chosen = window.localStorage.getItem(accentStorageKey)
    if (chosen && /^#[0-9a-f]{6}$/i.test(chosen)) shareThemeAccent(chosen)
    // The tab icon sits on the browser's own chrome, so it keeps the chosen colour in light and dark.
    const stopTabIcon = applyThemedTabIcon(
      accentColor,
      getContrastingForeground(accentColor)
    )
    if (themeMode === "system")
      colorSchemePreference.addEventListener("change", applyTheme)
    return () => {
      stopTabIcon()
      colorSchemePreference.removeEventListener("change", applyTheme)
    }
  }, [accentColor, themeMode])

  return { themeMode, setThemeMode, accentColor, setThemeAccentColor }
}
