"use client"

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react"
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Copy,
  Download,
  Eye,
  Maximize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  codeLanguageLabel,
  highlightCode,
} from "@trungpq15/lumora-core-web/features/agentChat/model/codeHighlight"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/**
 * A fenced code block in an answer: language name, Copy, syntax highlighting (Shiki) and, for `mermaid`, a switch between
 * the code and the drawn diagram. Highlighting and Mermaid load on first use.
 */
export function CodeBlock({
  code,
  language,
}: Readonly<{ code: string; language: string | null }>) {
  const { t } = useLocale()
  const isMermaid = language?.toLowerCase() === "mermaid"
  const [view, setView] = useState<"code" | "diagram">("code")
  const [html, setHtml] = useState<{ code: string; value: string } | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let alive = true
    highlightCode(code, language)
      .then((value) => {
        if (alive && value) setHtml({ code, value })
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [code, language])

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const highlighted = html?.code === code ? html.value : null
  return (
    <div
      className="not-prose my-3 overflow-hidden rounded-lg border border-border bg-muted/40"
      data-code-block={language ?? "text"}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/60 px-3 py-1.5">
        <span className="font-mono text-xs text-muted-foreground">
          {codeLanguageLabel(language)}
        </span>
        <div className="flex items-center gap-1">
          <Button
            aria-label={copied ? t("chat.code.copied") : t("chat.code.copy")}
            className="h-7 gap-1.5 px-2 text-xs"
            onClick={() => void copy()}
            size="sm"
            type="button"
            variant="ghost"
          >
            {copied ? (
              <Check aria-hidden="true" className="size-3.5" />
            ) : (
              <Copy aria-hidden="true" className="size-3.5" />
            )}
            {copied ? t("chat.code.copied") : t("chat.code.copy")}
          </Button>
          {isMermaid ? (
            <Button
              aria-pressed={view === "diagram"}
              className={`h-7 gap-1.5 px-2 text-xs ${view === "diagram" ? "text-primary" : ""}`}
              onClick={() => setView(view === "code" ? "diagram" : "code")}
              size="sm"
              type="button"
              variant="ghost"
            >
              {view === "code" ? (
                <Eye aria-hidden="true" className="size-3.5" />
              ) : (
                <Code2 aria-hidden="true" className="size-3.5" />
              )}
              {view === "code"
                ? t("chat.code.showDiagram")
                : t("chat.code.showCode")}
            </Button>
          ) : null}
        </div>
      </div>
      {view === "diagram" && isMermaid ? (
        <MermaidDiagram code={code} />
      ) : highlighted ? (
        // Shiki escapes the code and emits only styled spans; dark colours come from --shiki-dark.
        <div
          className="overflow-x-auto text-[13px] leading-6 [&_.shiki]:!m-0 [&_.shiki]:!rounded-none [&_.shiki]:!bg-transparent [&_.shiki]:!p-4 [&_code]:!bg-transparent [&_code]:!p-0 dark:[&_span]:![color:var(--shiki-dark)]"
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />
      ) : (
        <pre className="!m-0 overflow-x-auto !rounded-none !bg-transparent !p-4 text-[13px] leading-6">
          <code className="!bg-transparent !p-0">{code}</code>
        </pre>
      )}
    </div>
  )
}

/** A Mermaid diagram drawn in the browser (strict security: no scripts or HTML labels), with zoom, pan and download. */
function MermaidDiagram({ code }: Readonly<{ code: string }>) {
  const { t } = useLocale()
  const id = useId().replace(/[^a-zA-Z0-9]/g, "")
  const [state, setState] = useState<{ svg: string | null; error: boolean }>({
    svg: null,
    error: false,
  })
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const mermaid = (await import("mermaid")).default
        const dark = document.documentElement.classList.contains("dark")
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: dark ? "dark" : "default",
          fontFamily: "inherit",
        })
        const { svg } = await mermaid.render(
          `mermaid-${id}-${Date.now()}`,
          code
        )
        if (alive) setState({ svg, error: false })
      } catch {
        if (alive) setState({ svg: null, error: true })
      }
    })()
    return () => {
      alive = false
    }
  }, [code, id])

  function download() {
    if (!state.svg) return
    const url = URL.createObjectURL(
      new Blob([state.svg], { type: "image/svg+xml" })
    )
    const link = document.createElement("a")
    link.href = url
    link.download = "diagram.svg"
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  if (state.error)
    return (
      <p className="p-4 text-sm text-destructive" role="alert">
        {t("chat.code.diagramFailed")}
      </p>
    )
  if (!state.svg)
    return (
      <p className="p-4 text-sm text-muted-foreground" role="status">
        {t("chat.code.diagramLoading")}
      </p>
    )
  return (
    <>
      <DiagramViewport
        extra={
          <>
            <Button
              aria-label={t("chat.code.downloadDiagram")}
              onClick={download}
              size="icon-sm"
              title={t("chat.code.downloadDiagram")}
              type="button"
              variant="outline"
            >
              <Download aria-hidden="true" />
            </Button>
            <Button
              aria-label={t("chat.code.fullscreen")}
              onClick={() => setFullscreen(true)}
              size="icon-sm"
              title={t("chat.code.fullscreen")}
              type="button"
              variant="outline"
            >
              <Maximize2 aria-hidden="true" />
            </Button>
          </>
        }
        height="h-[420px]"
        svg={state.svg}
      />
      <Dialog onOpenChange={setFullscreen} open={fullscreen}>
        <DialogContent className="h-[92vh] w-[92vw] max-w-[92vw] sm:max-w-[92vw]">
          <DialogHeader className="sr-only">
            <DialogTitle>{t("chat.code.diagram")}</DialogTitle>
            <DialogDescription>{t("chat.code.diagramHint")}</DialogDescription>
          </DialogHeader>
          <DiagramViewport
            extra={
              <Button
                aria-label={t("chat.code.downloadDiagram")}
                onClick={download}
                size="icon-sm"
                title={t("chat.code.downloadDiagram")}
                type="button"
                variant="outline"
              >
                <Download aria-hidden="true" />
              </Button>
            }
            height="h-full"
            svg={state.svg}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}

const PAN_STEP = 60

/** Shows an SVG with zoom (buttons, wheel with Ctrl), pan (arrow buttons or dragging) and reset. */
function DiagramViewport({
  svg,
  height,
  extra,
}: Readonly<{ svg: string; height: string; extra?: React.ReactNode }>) {
  const { t } = useLocale()
  const [scale, setScale] = useState(1)
  const [fit, setFit] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number } | null>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  // Opens with the whole diagram in view (never enlarged); Reset returns to that view.
  useLayoutEffect(() => {
    const frame = frameRef.current?.getBoundingClientRect()
    const content = contentRef.current
      ?.querySelector("svg")
      ?.getBoundingClientRect()
    if (!frame || !content?.width || !content.height) return
    const value = Math.min(
      1,
      (frame.width - 32) / content.width,
      (frame.height - 32) / content.height
    )
    setFit(value)
    setScale(value)
    setOffset({ x: 0, y: 0 })
  }, [svg])
  const zoom = (factor: number) =>
    setScale((value) => Math.min(6, Math.max(0.2, value * factor)))
  const pan = (x: number, y: number) =>
    setOffset((value) => ({ x: value.x + x, y: value.y + y }))

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    drag.current = { x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    pan(event.clientX - drag.current.x, event.clientY - drag.current.y)
    drag.current = { x: event.clientX, y: event.clientY }
  }

  return (
    <div
      className={`relative overflow-hidden bg-background ${height}`}
      ref={frameRef}
    >
      <div
        aria-label={t("chat.code.diagram")}
        className="flex h-full w-full cursor-grab items-start justify-center pt-4 active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => {
          drag.current = null
        }}
        onWheel={(event) => {
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault()
            zoom(event.deltaY < 0 ? 1.1 : 1 / 1.1)
          }
        }}
        role="img"
      >
        {/* Mermaid's strict mode sanitizes the SVG (no scripts, no HTML labels). */}
        <div
          className="origin-top transition-transform duration-75 [&_svg]:h-auto [&_svg]:max-w-none"
          dangerouslySetInnerHTML={{ __html: svg }}
          ref={contentRef}
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
          }}
        />
      </div>
      <div className="absolute right-3 top-3 flex flex-col items-end gap-2">
        {extra ? (
          <div className="flex gap-1 rounded-md border border-border bg-card p-1 shadow-sm">
            {extra}
          </div>
        ) : null}
        <div className="grid grid-cols-3 gap-0.5 rounded-md border border-border bg-card p-1 shadow-sm">
          <span />
          <Button
            aria-label={t("chat.code.panUp")}
            onClick={() => pan(0, PAN_STEP)}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ChevronUp aria-hidden="true" />
          </Button>
          <Button
            aria-label={t("chat.code.zoomIn")}
            onClick={() => zoom(1.2)}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ZoomIn aria-hidden="true" />
          </Button>
          <Button
            aria-label={t("chat.code.panLeft")}
            onClick={() => pan(PAN_STEP, 0)}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            aria-label={t("chat.code.reset")}
            onClick={() => {
              setScale(fit)
              setOffset({ x: 0, y: 0 })
            }}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <RotateCcw aria-hidden="true" />
          </Button>
          <Button
            aria-label={t("chat.code.panRight")}
            onClick={() => pan(-PAN_STEP, 0)}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ChevronRight aria-hidden="true" />
          </Button>
          <span />
          <Button
            aria-label={t("chat.code.panDown")}
            onClick={() => pan(0, -PAN_STEP)}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ChevronDown aria-hidden="true" />
          </Button>
          <Button
            aria-label={t("chat.code.zoomOut")}
            onClick={() => zoom(1 / 1.2)}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ZoomOut aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  )
}
