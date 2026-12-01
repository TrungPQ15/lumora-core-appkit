export const CITATION_HREF_PREFIX = "#lumora-cite-"

const fencedCode = /(```[\s\S]*?(?:```|$)|~~~[\s\S]*?(?:~~~|$))/g
const inlineCode = /(`[^`\n]*`)/g
const marker = /\[(S\d{1,3})\](?!\()/g

/**
 * Turns `[S1]` markers that match a returned citation into internal links the markdown renderer
 * shows as citation chips. Code blocks and inline code are left untouched, and markers without a
 * matching citation stay plain text.
 */
export function linkCitationMarkers(
  markdown: string,
  markers: ReadonlySet<string>
): string {
  if (markers.size === 0 || !markdown.includes("[S")) return markdown
  return markdown
    .split(fencedCode)
    .map((block, blockIndex) =>
      blockIndex % 2 === 1
        ? block
        : block
            .split(inlineCode)
            .map((part, partIndex) =>
              partIndex % 2 === 1
                ? part
                : part.replace(marker, (match, label: string) =>
                    markers.has(label)
                      ? `[${label}](${CITATION_HREF_PREFIX}${label})`
                      : match
                  )
            )
            .join("")
    )
    .join("")
}

/** The citation markers the text actually uses, outside code. */
export function referencedCitationMarkers(
  markdown: string
): ReadonlySet<string> {
  const used = new Set<string>()
  if (!markdown.includes("[S")) return used
  markdown.split(fencedCode).forEach((block, blockIndex) => {
    if (blockIndex % 2 === 1) return
    block.split(inlineCode).forEach((part, partIndex) => {
      if (partIndex % 2 === 1) return
      for (const match of part.matchAll(marker)) used.add(match[1])
    })
  })
  return used
}

export function citationMarkerFromHref(
  href: string | undefined
): string | undefined {
  return href?.startsWith(CITATION_HREF_PREFIX)
    ? href.slice(CITATION_HREF_PREFIX.length)
    : undefined
}

type ObjectCitation = Readonly<{
  kind?: string
  packId?: string | null
  objectType?: string | null
  objectKey?: string | null
}>

/** Where a citation of an ontology object opens: the object in the Data tab of its ontology's page. */
export function objectCitationHref(
  citation: ObjectCitation
): string | undefined {
  if (
    citation.kind !== "Object" ||
    !citation.packId ||
    !citation.objectType ||
    !citation.objectKey
  )
    return undefined
  const query = new URLSearchParams({
    tab: "data",
    objectType: citation.objectType,
    key: citation.objectKey,
  })
  return `/ontology/packs/${encodeURIComponent(citation.packId)}?${query.toString()}`
}
