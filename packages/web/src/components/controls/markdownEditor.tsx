"use client"

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import ReactMarkdown from "react-markdown"
import rehypeSanitize from "rehype-sanitize"
import remarkGfm from "remark-gfm"
import {
  Bold,
  Check,
  Code,
  Copy,
  Heading,
  Italic,
  Link2,
  List,
  ListChecks,
  ListOrdered,
  Maximize2,
  Minimize2,
  TextQuote,
  type LucideIcon,
} from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@trungpq15/lumora-ui"
import {
  applyMarkdownCommand,
  type MarkdownCommand,
} from "@trungpq15/lumora-core-web/components/controls/markdownFormat"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type MarkdownView = "write" | "preview" | "split"

const tools: readonly (readonly {
  command: MarkdownCommand
  icon: LucideIcon
  label: MessageKey
  shortcut?: string
}[])[] = [
  [
    { command: "bold", icon: Bold, label: "markdown.bold", shortcut: "B" },
    {
      command: "italic",
      icon: Italic,
      label: "markdown.italic",
      shortcut: "I",
    },
    { command: "heading", icon: Heading, label: "markdown.heading" },
  ],
  [
    { command: "quote", icon: TextQuote, label: "markdown.quote" },
    { command: "code", icon: Code, label: "markdown.code" },
    { command: "link", icon: Link2, label: "markdown.link", shortcut: "K" },
  ],
  [
    { command: "bulletList", icon: List, label: "markdown.bulletList" },
    {
      command: "numberedList",
      icon: ListOrdered,
      label: "markdown.numberedList",
    },
    { command: "taskList", icon: ListChecks, label: "markdown.taskList" },
  ],
]
const shortcuts: Readonly<Record<string, MarkdownCommand>> = {
  b: "bold",
  i: "italic",
  k: "link",
}

export type MarkdownEditorProps = Readonly<{
  value: string
  onChange: (value: string) => void
  id?: string
  maxLength?: number
  placeholder?: string
  disabled?: boolean
  /** Tailwind height of the writing area, such as "min-h-64". */
  heightClassName?: string
  /** Renders the preview; defaults to sanitized GitHub-flavoured Markdown. */
  renderPreview?: (markdown: string) => ReactNode
  /** Extra controls on the right of the toolbar (for example "Insert template"). */
  actions?: ReactNode
  /** A note on the left of the footer, next to the character count. */
  hint?: ReactNode
  /** The view the field opens in; "write" unless the page has room to show the formatted text beside it. */
  defaultView?: MarkdownView
  "aria-label"?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean
}>

/**
 * The one Markdown field of Lumora: formatting toolbar (with ⌘/Ctrl+B, I and K), Write, Preview or Split view, copy,
 * full-screen editing and a character count.
 */
export function MarkdownEditor(props: MarkdownEditorProps) {
  const { t } = useLocale()
  const [view, setView] = useState<MarkdownView>(props.defaultView ?? "write")
  const [expanded, setExpanded] = useState(false)
  const generatedId = useId()
  const id = props.id ?? generatedId

  return (
    <>
      <EditorFrame
        {...props}
        expanded={false}
        id={id}
        onExpand={() => setExpanded(true)}
        onViewChange={setView}
        view={view}
      />
      <Dialog onOpenChange={setExpanded} open={expanded}>
        <DialogContent
          className="flex h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] flex-col gap-0 p-0 sm:max-w-[calc(100vw-4rem)]"
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">
            {props["aria-label"] ?? t("markdown.editor")}
          </DialogTitle>
          {expanded ? (
            <EditorFrame
              {...props}
              expanded
              heightClassName="min-h-0 flex-1"
              id={`${id}-expanded`}
              onExpand={() => setExpanded(false)}
              onViewChange={setView}
              view={view}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}

function EditorFrame({
  value,
  onChange,
  id,
  maxLength,
  placeholder,
  disabled = false,
  heightClassName = "min-h-64",
  renderPreview,
  actions,
  hint,
  expanded,
  view,
  onViewChange,
  onExpand,
  ...aria
}: MarkdownEditorProps &
  Readonly<{
    id: string
    expanded: boolean
    view: MarkdownView
    onViewChange: (view: MarkdownView) => void
    onExpand: () => void
  }>) {
  const { t } = useLocale()
  const textarea = useRef<HTMLTextAreaElement>(null)
  const [copied, setCopied] = useState(false)
  const preview = (
    <div className="min-w-0 overflow-y-auto px-4 py-3">
      {value.trim() ? (
        renderPreview ? (
          renderPreview(value)
        ) : (
          <MarkdownPreview content={value} />
        )
      ) : (
        <p className="text-sm text-muted-foreground">{t("markdown.empty")}</p>
      )}
    </div>
  )

  function run(command: MarkdownCommand) {
    const element = textarea.current
    if (!element || disabled) return
    const edit = applyMarkdownCommand(
      value,
      element.selectionStart,
      element.selectionEnd,
      command,
      t("markdown.placeholderText")
    )
    if (maxLength !== undefined && edit.value.length > maxLength) return
    onChange(edit.value)
    requestAnimationFrame(() => {
      element.focus()
      element.setSelectionRange(edit.start, edit.end)
    })
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    const command =
      (event.metaKey || event.ctrlKey) && !event.altKey
        ? shortcuts[event.key.toLowerCase()]
        : undefined
    if (!command) return
    event.preventDefault()
    run(command)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard blocked: nothing to show */
    }
  }

  const writeArea = (
    <textarea
      aria-describedby={
        aria["aria-describedby"]
          ? `${aria["aria-describedby"]} ${id}-count`
          : `${id}-count`
      }
      aria-invalid={aria["aria-invalid"]}
      aria-label={aria["aria-label"]}
      className={`block w-full resize-none bg-transparent px-4 py-3 font-mono text-sm leading-6 text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-60 ${view === "split" || expanded ? "h-full overflow-y-auto" : ""} ${view === "split" && !expanded ? "max-h-[32rem] md:max-h-none" : heightClassName}`}
      disabled={disabled}
      id={id}
      maxLength={maxLength}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      ref={textarea}
      spellCheck={false}
      value={value}
    />
  )

  return (
    <div
      className={`flex min-w-0 flex-col overflow-hidden bg-card ${expanded ? "h-full" : "rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50"} ${aria["aria-invalid"] ? "border-destructive" : ""}`}
    >
      <div className="flex flex-wrap items-center gap-1 border-b border-border/70 px-2 py-1.5">
        <div
          aria-label={t("markdown.formatting")}
          className="flex flex-wrap items-center"
          role="toolbar"
        >
          {tools.map((group, index) => (
            <div
              className={`flex items-center ${index > 0 ? "ml-1 border-l border-border/70 pl-1" : ""}`}
              key={index}
            >
              {group.map(({ command, icon: Icon, label, shortcut }) => (
                <Tooltip key={command}>
                  <TooltipTrigger
                    render={
                      <Button
                        aria-label={t(label)}
                        disabled={disabled || view === "preview"}
                        onClick={() => run(command)}
                        onMouseDown={(event) => event.preventDefault()}
                        size="icon-sm"
                        type="button"
                        variant="ghost"
                      />
                    }
                  >
                    <Icon aria-hidden="true" />
                  </TooltipTrigger>
                  <TooltipContent>
                    {t(label)}
                    {shortcut ? ` (⌘/Ctrl+${shortcut})` : ""}
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1">
          {actions}
          <Button
            aria-label={t(copied ? "markdown.copied" : "markdown.copy")}
            disabled={!value}
            onClick={() => void copy()}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            {copied ? (
              <Check aria-hidden="true" />
            ) : (
              <Copy aria-hidden="true" />
            )}
          </Button>
          <ToggleGroup
            aria-label={t("markdown.view")}
            className="rounded-md border border-border bg-muted/50 p-0.5"
            onValueChange={(values: unknown[]) => {
              const next = (["write", "preview", "split"] as const).find(
                (item) => values.includes(item)
              )
              if (next) onViewChange(next)
            }}
            value={[view]}
          >
            {(["write", "preview", "split"] as const).map((item) => (
              <ToggleGroupItem
                className="h-7 rounded px-2.5 text-xs data-[pressed]:bg-primary data-[pressed]:text-primary-foreground"
                key={item}
                value={item}
              >
                {t(`markdown.${item}`)}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Button
            aria-label={t(expanded ? "markdown.collapse" : "markdown.expand")}
            onClick={onExpand}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            {expanded ? (
              <Minimize2 aria-hidden="true" />
            ) : (
              <Maximize2 aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>
      {/* Split view keeps a fixed height and scrolls each side, so long text never stretches the page (2026-11-20). */}
      <div
        className={`min-h-0 ${expanded ? "flex-1" : ""} ${view === "split" ? `grid divide-y divide-border/70 md:grid-cols-2 md:divide-x md:divide-y-0 ${expanded ? "" : "md:h-[32rem]"}` : "flex flex-col"}`}
      >
        {view !== "preview" ? writeArea : null}
        {view !== "write" ? (
          <div
            className={`${view === "preview" ? heightClassName : ""} ${view === "split" && !expanded ? "max-h-[32rem] md:h-full md:max-h-none" : ""} ${expanded ? "h-full" : ""} min-h-0 overflow-y-auto`}
          >
            {preview}
          </div>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border/70 px-4 py-1.5 text-xs text-muted-foreground">
        <span className="min-w-0 truncate">
          {hint ?? t("markdown.supported")}
        </span>
        <span className="shrink-0 tabular-nums" id={`${id}-count`}>
          {maxLength !== undefined
            ? `${value.length.toLocaleString()}/${maxLength.toLocaleString()}`
            : value.length.toLocaleString()}
        </span>
      </div>
    </div>
  )
}

/** Sanitized GitHub-flavoured Markdown with readable defaults (headings, lists, tasks, quotes, code, tables). */
export function MarkdownPreview({ content }: Readonly<{ content: string }>) {
  return (
    <div className="space-y-3 break-words text-sm leading-6 text-foreground [&_a]:text-primary [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-border [&_blockquote]:pl-3 [&_blockquote]:text-muted-foreground [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.85em] [&_h1]:text-xl [&_h1]:font-semibold [&_h2]:mt-5 [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:mt-4 [&_h3]:font-semibold [&_input]:mr-1.5 [&_input]:align-middle [&_li]:my-0.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-muted [&_pre]:p-3 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_table]:block [&_table]:overflow-x-auto [&_td]:border [&_td]:border-border [&_td]:px-2 [&_td]:py-1 [&_th]:border [&_th]:border-border [&_th]:px-2 [&_th]:py-1 [&_ul]:list-disc [&_ul]:pl-6 [&_ul:has(input)]:list-none [&_ul:has(input)]:pl-1">
      <ReactMarkdown
        components={{
          a: ({ href, children }) => (
            <a href={href} rel="noopener noreferrer" target="_blank">
              {children}
            </a>
          ),
        }}
        rehypePlugins={[rehypeSanitize]}
        remarkPlugins={[remarkGfm]}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
