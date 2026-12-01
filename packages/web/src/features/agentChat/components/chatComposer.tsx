"use client"

import {
  createContext,
  use,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type ComponentProps,
  type DragEvent,
  type KeyboardEvent,
  type ReactNode,
  type SubmitEvent,
} from "react"
import { ArrowUp, Square } from "lucide-react"
import {
  Button,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** `page` is the full chat layout; `compact` is the floating quick-chat popup. */
export type ChatComposerVariant = "page" | "compact"

const ChatComposerContext = createContext<ChatComposerVariant>("page")

/**
 * Shared message input for direct and group chat. Compose it from the parts below; each chat only adds its extras
 * (model picker, @mentions, voice) as children instead of switching behaviour with flags.
 */
export function ChatComposer({
  variant = "page",
  children,
}: Readonly<{ variant?: ChatComposerVariant; children: ReactNode }>) {
  return (
    <ChatComposerContext value={variant}>
      <div
        className={
          variant === "compact"
            ? "shrink-0 border-t border-border/50 bg-muted/20 px-3 pt-3 pb-2"
            : "shrink-0 px-3 pt-2 pb-2 sm:px-6 sm:pb-3"
        }
      >
        <div className="mx-auto max-w-3xl space-y-2">{children}</div>
      </div>
    </ChatComposerContext>
  )
}

const hasFiles = (event: DragEvent<HTMLElement>) =>
  Array.from(event.dataTransfer.types).includes("Files")

/**
 * The framed input. While `overlay` is set (e.g. the voice panel) it covers the frame and the input underneath is inert.
 * With `onFiles`, files dropped on the frame or pasted into it are attached through the same checks as the picker;
 * while `filesDisabled`, a drop is ignored instead of the browser opening the file.
 */
export function ChatComposerForm({
  label,
  onSubmit,
  overlay = null,
  onFiles,
  filesDisabled = false,
  children,
}: Readonly<{
  label: string
  onSubmit: () => void
  overlay?: ReactNode
  onFiles?: (files: File[]) => void
  filesDisabled?: boolean
  children: ReactNode
}>) {
  const variant = use(ChatComposerContext)
  const { t } = useLocale()
  const [dragging, setDragging] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const covered = overlay !== null && overlay !== false
  const wasCoveredRef = useRef(covered)

  // Closing the overlay removes the focused control, so focus returns to the message input.
  useEffect(() => {
    if (wasCoveredRef.current && !covered) {
      const form = formRef.current
      if (
        form &&
        (document.activeElement === document.body || !document.activeElement)
      )
        form.querySelector("textarea")?.focus()
    }
    wasCoveredRef.current = covered
  }, [covered])

  const acceptsFiles = Boolean(onFiles) && !filesDisabled && !covered
  const fileHandlers = onFiles
    ? {
        onDragOver: (event: DragEvent<HTMLFormElement>) => {
          if (!hasFiles(event)) return
          event.preventDefault()
          event.dataTransfer.dropEffect = acceptsFiles ? "copy" : "none"
          if (acceptsFiles) setDragging(true)
        },
        onDragLeave: (event: DragEvent<HTMLFormElement>) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            setDragging(false)
        },
        onDrop: (event: DragEvent<HTMLFormElement>) => {
          if (!hasFiles(event)) return
          event.preventDefault()
          setDragging(false)
          if (acceptsFiles) onFiles(Array.from(event.dataTransfer.files))
        },
        // Only pasted files are taken; pasted text goes into the message as usual.
        onPaste: (event: ClipboardEvent<HTMLFormElement>) => {
          const files = Array.from(event.clipboardData.files)
          if (!files.length || !acceptsFiles) return
          event.preventDefault()
          onFiles(files)
        },
      }
    : {}

  return (
    <form
      aria-label={label}
      className={`relative rounded-2xl border bg-card shadow-sm transition-[border-color,box-shadow] focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/10 ${dragging ? "border-primary ring-2 ring-primary/20" : "border-border"} ${variant === "compact" ? "p-2.5" : "p-3"}`}
      onSubmit={(event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (!covered) onSubmit()
      }}
      ref={formRef}
      {...fileHandlers}
    >
      <div className="space-y-2" inert={covered}>
        {children}
      </div>
      {dragging ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 grid place-items-center rounded-[inherit] bg-primary/5 text-sm font-medium text-primary"
          data-testid="chat-composer-drop"
        >
          {t("chat.dropFiles")}
        </div>
      ) : null}
      {covered ? (
        <div
          className="absolute inset-0 z-10 flex overflow-hidden rounded-[inherit] bg-card"
          data-testid="chat-composer-overlay"
        >
          {overlay}
        </div>
      ) : null}
    </form>
  )
}

/** Message textarea: Enter sends, Shift+Enter adds a line and IME composition (e.g. Vietnamese Telex) never sends. */
export function ChatComposerInput({
  onKeyDown,
  value,
  className = "",
  ref,
  ...props
}: ComponentProps<typeof Textarea> & { value: string }) {
  const variant = use(ChatComposerContext)
  const innerRef = useRef<HTMLTextAreaElement | null>(null)
  const maxHeight = variant === "compact" ? 120 : 240

  useLayoutEffect(() => {
    const element = innerRef.current
    if (!element) return
    element.style.height = "auto"
    element.style.height = `${Math.min(element.scrollHeight, maxHeight)}px`
  }, [maxHeight, value])

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    onKeyDown?.(event)
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      event.key !== "Enter" ||
      event.shiftKey
    )
      return
    event.preventDefault()
    event.currentTarget.form?.requestSubmit()
  }

  return (
    <Textarea
      className={`w-full resize-none rounded-none border-0 bg-transparent py-1 text-sm leading-6 shadow-none focus-visible:border-transparent focus-visible:ring-0 dark:bg-transparent ${variant === "compact" ? "max-h-30 min-h-11 px-1" : "max-h-[min(240px,30svh)] min-h-14 px-0"} ${className}`}
      maxLength={10_000}
      onKeyDown={handleKeyDown}
      ref={(element: HTMLTextAreaElement | null) => {
        innerRef.current = element
        if (typeof ref === "function") ref(element)
        else if (ref) ref.current = element
      }}
      value={value}
      {...props}
    />
  )
}

export function ChatComposerFooter({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <div className="flex items-end justify-between gap-2">{children}</div>
}

/** Left side of the footer: pickers and the attach button. */
export function ChatComposerTools({
  children,
}: Readonly<{ children: ReactNode }>) {
  const variant = use(ChatComposerContext)
  return (
    <div
      className={`flex min-w-0 flex-wrap items-center ${variant === "compact" ? "gap-1" : "gap-1.5 sm:gap-2"}`}
    >
      {children}
    </div>
  )
}

/** Right side of the footer: voice, then send or stop. */
export function ChatComposerActions({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <div className="flex shrink-0 items-center gap-1">{children}</div>
}

export function ChatComposerSend({
  disabled,
  pending = false,
  label,
  testId,
}: Readonly<{
  disabled: boolean
  pending?: boolean
  label?: string
  testId?: string
}>) {
  const { t } = useLocale()
  const text = label ?? t("chat.send")
  return (
    <Button
      aria-label={text}
      className="rounded-full shadow-none"
      data-testid={testId}
      disabled={disabled}
      loading={pending}
      size="icon"
      title={text}
      type="submit"
    >
      <ArrowUp aria-hidden="true" className="size-[18px]" />
    </Button>
  )
}

export function ChatComposerStop({
  onStop,
  disabled = false,
}: Readonly<{ onStop: () => void; disabled?: boolean }>) {
  const { t } = useLocale()
  return (
    <Button
      aria-label={t("chat.stop")}
      className="rounded-full"
      disabled={disabled}
      onClick={onStop}
      size="icon"
      title={t("chat.stop")}
      type="button"
      variant="secondary"
    >
      <Square aria-hidden="true" className="size-3.5 fill-current" />
    </Button>
  )
}

export function ChatComposerDisclaimer() {
  const { t } = useLocale()
  return (
    <p
      className="text-center text-[11px] leading-4 text-balance text-muted-foreground"
      data-testid="chat-composer-disclaimer"
    >
      {t("chat.composerDisclaimer")}
    </p>
  )
}
