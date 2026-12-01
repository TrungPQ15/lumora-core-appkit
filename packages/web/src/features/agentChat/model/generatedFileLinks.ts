export const GENERATED_FILE_HREF_PREFIX = "#lumora-file-"

const fencedCode = /(```[\s\S]*?(?:```|$)|~~~[\s\S]*?(?:~~~|$))/g
const inlineCode = /(`[^`\n]*`)/g
// The target of a Markdown link to a code interpreter output: (sandbox:/mnt/data/handout.pdf).
const sandboxTarget = /\]\(\s*<?sandbox:([^)\s>]+)>?\s*\)/gi

// A Markdown image of a code interpreter output: ![chart](sandbox:/mnt/data/chart.png).
const sandboxImage = /!\[[^\]]*\]\(\s*<?sandbox:([^)\s>]+)>?\s*\)/gi
const imageTypes = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
])

type ReplyFile = Readonly<{ id: string; fileName: string; contentType: string }>

/** The file name a sandbox path ends with, compared without case. */
function fileNameKey(path: string): string {
  let decoded = path
  try {
    decoded = decodeURIComponent(path)
  } catch {
    /* keep the raw path */
  }
  return (decoded.split("/").pop() ?? "").trim().toLowerCase()
}

/** The Markdown outside code, in order: code is shown as written. */
function proseParts(markdown: string): string[] {
  return markdown
    .split(fencedCode)
    .flatMap((block, blockIndex) =>
      blockIndex % 2 === 1
        ? []
        : block
            .split(inlineCode)
            .filter((_part, partIndex) => partIndex % 2 === 0)
    )
}

/** The lower-case names of the sandbox images an answer places in its text. */
export function embeddedImageNames(markdown: string): string[] {
  if (!/sandbox:/i.test(markdown)) return []
  return proseParts(markdown).flatMap((part) =>
    [...part.matchAll(sandboxImage)].map((match) => fileNameKey(match[1]))
  )
}

/** Whether a file is a picture the chat can show. */
export function isPicture(file: ReplyFile): boolean {
  return imageTypes.has(file.contentType)
}

/**
 * For each message, the files its text may link or show: those delivered up to and including it, because a later answer
 * often points again at a file an earlier one made. A later file of the same name comes after the earlier one.
 */
export function filesByMessage<File>(
  messages: readonly Readonly<{
    id: string
    attachments?: readonly File[] | null
  }>[]
): ReadonlyMap<string, readonly File[]> {
  const result = new Map<string, readonly File[]>()
  let known: readonly File[] = []
  for (const message of messages) {
    if (message.attachments?.length) known = [...known, ...message.attachments]
    if (known.length) result.set(message.id, known)
  }
  return result
}

/**
 * The code interpreter links the files it writes as `sandbox:/mnt/data/<name>`, which no browser can open, and the
 * sanitizer removes that scheme. Links to a file delivered with the reply become internal links the Markdown renderer
 * shows as a download; other sandbox links are left for the renderer to show as text. Code is left untouched.
 */
export function linkGeneratedFiles(
  markdown: string,
  fileNames: readonly string[]
): string {
  if (fileNames.length === 0 || !/sandbox:/i.test(markdown)) return markdown
  const known = new Set(fileNames.map((name) => name.toLowerCase()))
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
                : part.replace(sandboxTarget, (match, path: string) => {
                    const key = fileNameKey(path)
                    return known.has(key)
                      ? `](${GENERATED_FILE_HREF_PREFIX}${encodeURIComponent(key)})`
                      : match
                  })
            )
            .join("")
    )
    .join("")
}

/** The lower-case file name an internal file link points at, or undefined for any other link. */
export function generatedFileFromHref(
  href: string | undefined
): string | undefined {
  if (!href?.startsWith(GENERATED_FILE_HREF_PREFIX)) return undefined
  try {
    return decodeURIComponent(href.slice(GENERATED_FILE_HREF_PREFIX.length))
  } catch {
    return undefined
  }
}
