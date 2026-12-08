"use client"

import Image from "next/image"
import { useEffect, useEffectEvent, useRef, useState } from "react"
import { Download } from "lucide-react"
import type { ChatAttachmentLink } from "@trungpq15/lumora-ai-sdk"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import { saveChatFile } from "@trungpq15/lumora-core-web/features/agentChat/hooks/useChatAttachmentPreview"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** An image opened large: the whole picture, fitted to the screen, with nothing around it but the close button. */
export function ChatImageLightbox({
  name,
  url,
  open,
  onOpenChange,
}: Readonly<{
  name: string
  url: string
  open: boolean
  onOpenChange: (open: boolean) => void
}>) {
  const { t } = useLocale()
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      {/* The dialog takes the picture's size. The limits sit on the picture, in screen units, so it is never cut. */}
      <DialogContent className="max-h-[96vh] w-fit max-w-[96vw] justify-items-center px-3 pt-12 pb-3 sm:max-w-[96vw]">
        <DialogTitle className="sr-only">{name}</DialogTitle>
        <DialogDescription className="sr-only">
          {t("chat.viewLarger")}
        </DialogDescription>
        <Image
          alt={name}
          className="h-auto max-h-[calc(96vh-4rem)] w-auto max-w-[calc(96vw-1.75rem)] object-contain"
          height={1600}
          src={url}
          unoptimized
          width={1600}
        />
      </DialogContent>
    </Dialog>
  )
}

type Loaded = Readonly<{
  id: string
  link?: ChatAttachmentLink
  error?: string
}>

/**
 * An image file shown in the conversation: loaded when it comes near the screen, opened large on click. Built from
 * phrasing elements only, because Markdown places images inside paragraphs.
 */
export function ChatImage({
  attachmentId,
  alt,
  download,
}: Readonly<{
  attachmentId: string
  /** Describes the picture; the file name is used when omitted. */
  alt?: string
  download: (attachmentId: string) => Promise<ChatAttachmentLink>
}>) {
  const { t } = useLocale()
  const frame = useRef<HTMLSpanElement>(null)
  const [near, setNear] = useState(
    () => typeof IntersectionObserver === "undefined"
  )
  const [attempt, setAttempt] = useState(0)
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [enlarged, setEnlarged] = useState(false)
  const current = loaded?.id === attachmentId ? loaded : null

  useEffect(() => {
    if (near || !frame.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true)
      },
      { rootMargin: "400px" }
    )
    observer.observe(frame.current)
    return () => observer.disconnect()
  }, [near])

  // The caller's download function and translations change between renders; neither should load the file again.
  const load = useEffectEvent((id: string) => download(id))
  const failureText = useEffectEvent((failure: unknown) =>
    getApiErrorMessage(failure, t("chat.downloadFailed"))
  )

  useEffect(() => {
    if (!near) return
    let active = true
    load(attachmentId).then(
      (link) => {
        if (active) setLoaded({ id: attachmentId, link })
      },
      (failure: unknown) => {
        if (active) setLoaded({ id: attachmentId, error: failureText(failure) })
      }
    )
    return () => {
      active = false
    }
  }, [attachmentId, attempt, near])

  // A read link lasts five minutes: a picture that fails to load asks for a new one once.
  const [renewed, setRenewed] = useState<string | null>(null)
  function renew() {
    if (!current?.link || renewed === current.link.url) return
    setRenewed(current.link.url)
    setAttempt((value) => value + 1)
  }

  // Each download asks for a new link, so it works however long the page has been open.
  function save() {
    download(attachmentId).then(saveChatFile, (failure: unknown) =>
      setLoaded({
        id: attachmentId,
        error: getApiErrorMessage(failure, t("chat.downloadFailed")),
      })
    )
  }

  if (current?.error) {
    return (
      <span
        className="flex flex-wrap items-center gap-2 text-xs text-destructive"
        role="alert"
      >
        {current.error}
        <Button
          onClick={() => {
            setLoaded(null)
            setAttempt((value) => value + 1)
          }}
          size="sm"
          type="button"
          variant="outline"
        >
          {t("agents.retry")}
        </Button>
      </span>
    )
  }
  if (!current?.link) {
    return (
      <span
        className="block h-48 w-full max-w-xl animate-pulse rounded-lg bg-muted"
        ref={frame}
        role="status"
      >
        <span className="sr-only">{t("chat.imageLoading")}</span>
      </span>
    )
  }
  const { url, fileName: name } = current.link
  return (
    <span
      className="group relative block w-fit max-w-full"
      data-testid="chat-image"
    >
      {/* Clicking the image opens it large, fitted to the screen. */}
      <Button
        aria-label={`${t("chat.viewLarger")}: ${alt || name}`}
        className="h-auto max-w-full overflow-hidden rounded-lg border border-border p-0"
        onClick={() => setEnlarged(true)}
        title={t("chat.viewLarger")}
        type="button"
        variant="ghost"
      >
        <Image
          alt={alt || name}
          className="h-auto max-h-[28rem] w-auto max-w-full cursor-zoom-in object-contain"
          height={900}
          onError={renew}
          src={url}
          unoptimized
          width={1600}
        />
      </Button>
      {/* The one download of a picture: over its corner, shown on hover or focus, and always where there is no pointer. */}
      <Button
        aria-label={`${t("chat.downloadImage")}: ${name}`}
        className="absolute top-2 right-2 border border-border bg-card/90 opacity-0 shadow-sm group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
        onClick={save}
        size="icon-sm"
        title={t("chat.downloadImage")}
        type="button"
        variant="ghost"
      >
        <Download aria-hidden="true" className="size-4" />
      </Button>
      <ChatImageLightbox
        name={name}
        onOpenChange={setEnlarged}
        open={enlarged}
        url={url}
      />
    </span>
  )
}
