import { clientEnv } from "@trungpq15/lumora-core-web/shared/config/clientEnv"

export const sharedThemeAccentCookie = "lumora-theme-accent"

/** The cookie that carries the chosen theme colour to the other Lumora sites. */
export function themeAccentCookie(
  color: string,
  domain: string | undefined,
  secure: boolean
) {
  return (
    `${sharedThemeAccentCookie}=${encodeURIComponent(color)}; Path=/; Max-Age=31536000; SameSite=Lax` +
    `${domain ? `; Domain=${domain}` : ""}${secure ? "; Secure" : ""}`
  )
}

/**
 * The marketing site runs on another origin and cannot read this app's storage, so a colour the person chose is also
 * left in a cookie. Cookies ignore ports (localhost); sites on separate subdomains need
 * NEXT_PUBLIC_SHARED_COOKIE_DOMAIN set to their parent domain.
 */
export function shareThemeAccent(color: string) {
  document.cookie = themeAccentCookie(
    color,
    clientEnv.sharedCookieDomain,
    window.location.protocol === "https:"
  )
}
