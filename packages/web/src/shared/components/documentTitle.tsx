"use client"

/** The tab title separator: "Page | Site". */
export const documentTitleSeparator = " | "

/**
 * Sets the browser tab title to "Page | Site". React places the element in the document head, so a page shows
 * its own title without route metadata; products leave `title` out of their root metadata so this one is the
 * only title.
 */
export function DocumentTitle({
  page,
  site,
}: Readonly<{ page?: string | null; site?: string | null }>) {
  const title = [page, site]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(documentTitleSeparator)
  return title ? <title>{title}</title> : null
}
