import {
  lumoraMarkNodes,
  lumoraMarkTriangle,
} from "@trungpq15/lumora-core-web/shared/components/lumoraMark"

/** The Lumora mark as an SVG data URL on a tile of the given colour. */
export function lumoraIconUrl(background: string, foreground: string) {
  const nodes = lumoraMarkNodes
    .map((node) => `<circle cx="${node.x}" cy="${node.y}" r="${node.r}"/>`)
    .join("")
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${background}"/>` +
    `<path d="${lumoraMarkTriangle}" fill="none" stroke="${foreground}" stroke-width="2"/><g fill="${foreground}">${nodes}</g></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

/**
 * Paints the browser tab's icon in the theme colour. Next writes the icon links from the app's files and may add them
 * again on navigation, so new ones are repainted too. Returns a function that stops watching.
 */
export function applyThemedTabIcon(background: string, foreground: string) {
  const href = lumoraIconUrl(background, foreground)
  const paint = () => {
    const links =
      document.head.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')
    if (!links.length) {
      const link = document.createElement("link")
      link.rel = "icon"
      document.head.append(link)
      return paint()
    }
    links.forEach((link) => {
      if (link.getAttribute("href") === href) return
      link.type = "image/svg+xml"
      link.removeAttribute("sizes")
      link.href = href
    })
  }
  paint()
  const observer = new MutationObserver(paint)
  observer.observe(document.head, { childList: true })
  return () => observer.disconnect()
}
