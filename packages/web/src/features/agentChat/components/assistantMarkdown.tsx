import {
  createContext,
  memo,
  useContext,
  useMemo,
  type ComponentProps,
  type ReactNode,
} from "react"
import ReactMarkdown, { type Components } from "react-markdown"
import rehypeSanitize from "rehype-sanitize"
import remarkGfm from "remark-gfm"
import type { AgentChatCitation } from "@trungpq15/lumora-ai-sdk"
import { CitationChip, webCitationHref } from "@trungpq15/lumora-ai-ui"
import { Download, Globe } from "lucide-react"
import { Button } from "@trungpq15/lumora-core-web/components/controls"
import {
  citationMarkerFromHref,
  linkCitationMarkers,
  objectCitationHref,
  referencedCitationMarkers,
} from "@trungpq15/lumora-core-web/features/agentChat/model/citationMarkdown"
import { codeLanguageFromClassName } from "@trungpq15/lumora-core-web/features/agentChat/model/codeHighlight"
import {
  generatedFileFromHref,
  linkGeneratedFiles,
} from "@trungpq15/lumora-core-web/features/agentChat/model/generatedFileLinks"
import { CodeBlock } from "@trungpq15/lumora-core-web/features/agentChat/components/codeBlock"

type HastNode = {
  type: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}

function hastText(node: HastNode | undefined): string {
  if (!node) return ""
  if (node.type === "text") return node.value ?? ""
  return (node.children ?? []).map(hastText).join("")
}

/** At most this many consulted sources are listed under an answer that cites none of them. */
export const MAX_CONSULTED_SOURCES = 5

type AssistantMarkdownProps = Readonly<{
  content: string
  /** Sources returned by ontology functions; matching `[S1]` markers render as citation chips. */
  citations?: readonly AgentChatCitation[] | null
  citationLabel?: string
  openObjectLabel?: string
  /** Heading for the sources listed when the answer uses none of their markers; omit to list nothing. */
  consultedLabel?: string
  /** Heading for the web pages the answer cites (web search); omit to list none. */
  webSourcesLabel?: string
  /** Text of a web citation's link, for example "Open page". */
  openPageLabel?: string
  /** Files delivered with the reply; the answer's sandbox links to them become downloads through `onOpenFile`. */
  files?: readonly Readonly<{ id: string; fileName: string }>[] | null
  onOpenFile?: (fileId: string) => void
  /** Shows a delivered image where the answer places it (`![…](sandbox:…)`); must stay the same between renders. */
  renderImage?: (fileId: string, alt: string) => ReactNode
}>

export function isOpenableHref(href: string | undefined): href is string {
  return Boolean(href) && !/^sandbox:/i.test(href!.trim())
}

/** At most this many web pages are listed under an answer. */
export const MAX_WEB_SOURCES = 8

type ReplyImages = Readonly<{
  fileIds: ReadonlyMap<string, string>
  renderImage?: (fileId: string, alt: string) => ReactNode
}>
const ReplyImagesContext = createContext<ReplyImages | null>(null)

// One component for every answer: a renderer made anew on each render would remount the picture and load it again.
function MarkdownImage({ src, alt, title }: ComponentProps<"img">) {
  const images = useContext(ReplyImagesContext)
  const source = typeof src === "string" ? src : undefined
  const fileName = generatedFileFromHref(source)
  const fileId = fileName ? images?.fileIds.get(fileName) : undefined
  if (fileId && images?.renderImage)
    return images.renderImage(fileId, alt ?? "")
  // A sandbox path whose file cannot be shown keeps its description as text instead of a broken picture.
  if (fileName !== undefined || !isOpenableHref(source))
    return alt ? <span>{alt}</span> : null
  // eslint-disable-next-line @next/next/no-img-element -- a remote picture the answer links, shown as Markdown does.
  return <img alt={alt ?? ""} src={source} title={title} />
}

export const AssistantMarkdown = memo(function AssistantMarkdown({
  content,
  citations,
  citationLabel,
  openObjectLabel,
  consultedLabel,
  webSourcesLabel,
  openPageLabel,
  files,
  onOpenFile,
  renderImage,
}: AssistantMarkdownProps) {
  const byMarker = useMemo(
    () =>
      new Map((citations ?? []).map((citation) => [citation.marker, citation])),
    [citations]
  )
  const byFileName = useMemo(
    () =>
      new Map(
        (files ?? []).map((file) => [file.fileName.toLowerCase(), file.id])
      ),
    [files]
  )
  const replyImages = useMemo(
    () => ({ fileIds: byFileName, renderImage }),
    [byFileName, renderImage]
  )
  const markdown = useMemo(
    () =>
      linkGeneratedFiles(
        linkCitationMarkers(content, new Set(byMarker.keys())),
        [...byFileName.keys()]
      ),
    [content, byMarker, byFileName]
  )
  const components = useMemo<Components>(
    () => ({
      img: MarkdownImage,
      a: ({ href, children }) => {
        const citation = byMarker.get(citationMarkerFromHref(href) ?? "")
        if (citation)
          return (
            <CitationChip
              citation={citation}
              objectHref={objectCitationHref}
              openObjectLabel={openObjectLabel}
              openPageLabel={openPageLabel}
              sourceLabel={citationLabel}
            />
          )
        // A link to a file delivered with the reply downloads it, like the attachment below the answer.
        const fileId = byFileName.get(generatedFileFromHref(href) ?? "")
        if (fileId && onOpenFile)
          return (
            <Button
              className="h-auto gap-1 p-0 align-baseline text-sm font-medium whitespace-normal"
              onClick={() => onOpenFile(fileId)}
              type="button"
              variant="link"
            >
              <Download aria-hidden="true" className="size-3.5 shrink-0" />
              {children}
            </Button>
          )
        // File analysis links its outputs as sandbox paths (sandbox:/mnt/data/…), which no browser can open; the file
        // itself is attached to the reply, so the link text stays as plain text. Links the sanitizer emptied likewise.
        if (generatedFileFromHref(href) !== undefined || !isOpenableHref(href))
          return <span>{children}</span>
        return (
          <a href={href} rel="noopener noreferrer" target="_blank">
            {children}
          </a>
        )
      },
      // Fenced blocks: language name, Copy, highlighting and Mermaid diagrams. Inline code keeps the plain style.
      pre: ({ node, children }) => {
        const code = (node as HastNode | undefined)?.children?.find(
          (child) => child.type === "element" && child.tagName === "code"
        )
        if (!code) return <pre>{children}</pre>
        const className = code.properties?.className
        const language = codeLanguageFromClassName(
          Array.isArray(className)
            ? className.join(" ")
            : typeof className === "string"
              ? className
              : undefined
        )
        return (
          <CodeBlock
            code={hastText(code).replace(/\n$/, "")}
            language={language}
          />
        )
      },
    }),
    [
      byFileName,
      byMarker,
      citationLabel,
      onOpenFile,
      openObjectLabel,
      openPageLabel,
    ]
  )
  // Models sometimes answer from returned sources without writing markers; the sources are still shown. Web pages are
  // linked in the text by the model and listed on their own below.
  const consulted = useMemo(() => {
    const sources = (citations ?? []).filter(
      (citation) => citation.kind !== "Web"
    )
    if (!consultedLabel || sources.length === 0) return []
    const used = referencedCitationMarkers(content)
    return [...used].some((label) => byMarker.has(label))
      ? []
      : sources.slice(0, MAX_CONSULTED_SOURCES)
  }, [byMarker, citations, consultedLabel, content])
  const webSources = useMemo(
    () =>
      webSourcesLabel
        ? (citations ?? [])
            .flatMap((citation) => {
              const href = webCitationHref(citation)
              return href
                ? [{ href, marker: citation.marker, title: citation.fileName }]
                : []
            })
            .slice(0, MAX_WEB_SOURCES)
        : [],
    [citations, webSourcesLabel]
  )

  return (
    <div className="space-y-3 break-words text-sm leading-7 [&_a]:text-primary [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-border [&_blockquote]:pl-4 [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_h1]:text-xl [&_h1]:font-semibold [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:font-semibold [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:p-4 [&_table]:block [&_table]:overflow-x-auto [&_td]:border [&_td]:border-border [&_td]:p-2 [&_th]:border [&_th]:border-border [&_th]:p-2 [&_ul]:list-disc [&_ul]:pl-6">
      <ReplyImagesContext.Provider value={replyImages}>
        <ReactMarkdown
          components={components}
          rehypePlugins={[rehypeSanitize]}
          remarkPlugins={[remarkGfm]}
        >
          {markdown}
        </ReactMarkdown>
      </ReplyImagesContext.Provider>
      {consulted.length > 0 ? (
        <div
          aria-label={consultedLabel}
          className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
          role="group"
        >
          <span>{consultedLabel}</span>
          {consulted.map((citation) => (
            <CitationChip
              citation={citation}
              key={citation.marker}
              objectHref={objectCitationHref}
              openObjectLabel={openObjectLabel}
              sourceLabel={citationLabel}
            />
          ))}
        </div>
      ) : null}
      {webSources.length > 0 ? (
        <div
          aria-label={webSourcesLabel}
          className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
          role="group"
        >
          <span>{webSourcesLabel}</span>
          {webSources.map((source) => (
            <a
              className="inline-flex max-w-56 items-center gap-1 rounded-md border border-border bg-muted px-1.5 py-0.5 font-medium text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              // Inline: the answer underlines its links, and a chip should not be (no new utility class for hosts to compile).
              href={source.href}
              key={source.marker}
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
              target="_blank"
              title={source.href}
            >
              <Globe
                aria-hidden="true"
                className="size-3 shrink-0 text-muted-foreground"
              />
              <span className="truncate">{source.title}</span>
            </a>
          ))}
        </div>
      ) : null}
    </div>
  )
})
