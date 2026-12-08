"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import { Download, FileText, Plus, Sheet, X } from "lucide-react"
import type {
  ChatAttachment,
  ChatAttachmentLink,
  ChatAttachmentTable,
  ChatAttachmentText,
} from "@trungpq15/lumora-ai-sdk"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  Input,
  Progress,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useCreateChatAttachmentMutation,
  useDeleteChatAttachmentMutation,
  useDownloadChatAttachmentMutation,
  useDownloadChatAttachmentTableMutation,
  useListChatAttachmentTablesMutation,
  usePreviewChatAttachmentTextMutation,
  useVerifyChatAttachmentMutation,
} from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"
import {
  ChatImage,
  ChatImageLightbox,
} from "@trungpq15/lumora-core-web/features/agentChat/components/chatImage"
import { isPicture } from "@trungpq15/lumora-core-web/features/agentChat/model/generatedFileLinks"
import {
  saveChatFile,
  useChatAttachmentPreview,
} from "../hooks/useChatAttachmentPreview"
import {
  chatAttachmentAccept,
  chatFileKey,
  MAX_CHAT_ATTACHMENTS,
  prepareChatFile,
  uploadChatBlob,
} from "@trungpq15/lumora-core-web/features/agentChat/model/chatAttachmentUpload"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** `sourceKey` identifies the file the person picked (chatFileKey), so the same file is not attached twice. */
export type DraftChatAttachment = ChatAttachment & {
  previewUrl?: string
  sourceKey?: string
}

/** Where draft files are uploaded: a direct chat with one agent or a group conversation. */
export type ChatAttachmentUploads = Readonly<{
  create: (
    file: Readonly<{ fileName: string; contentType: string; sizeBytes: number }>
  ) => Promise<Readonly<{ id: string; uploadUrl: string }>>
  verify: (attachmentId: string) => Promise<ChatAttachment>
  remove: (attachmentId: string) => Promise<void>
}>

/** Where message files are downloaded from; `scope` identifies the agent or group. */
export type ChatAttachmentDownloads = Readonly<{
  scope: string
  loading: boolean
  /** A short-lived read link to the file; ask for one each time a file is opened. */
  download: (attachmentId: string) => Promise<ChatAttachmentLink>
  /** Workbook sheets as derived CSV tables, where the scope offers them. */
  tables?: Readonly<{
    list: (attachmentId: string) => Promise<ChatAttachmentTable[]>
    download: (
      attachmentId: string,
      tableId: string
    ) => Promise<ChatAttachmentLink>
  }>
  /** The extracted text of PDF and Word files, where the scope offers it (Phase 8). */
  text?: (attachmentId: string) => Promise<ChatAttachmentText>
}>

const isDocument = (item: ChatAttachment) =>
  /\.(pdf|docx)$/i.test(item.fileName)

const isWorkbook = (item: ChatAttachment) =>
  item.contentType ===
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
  item.fileName.toLowerCase().endsWith(".xlsx")

export function useChatAttachments(
  agentId: string,
  sessionId: string | null,
  onError: (message: string) => void
) {
  const [create] = useCreateChatAttachmentMutation()
  const [verify] = useVerifyChatAttachmentMutation()
  const [remove] = useDeleteChatAttachmentMutation()
  return useChatAttachmentDrafts(
    {
      create: (file) =>
        create({ agentId, body: { ...file, sessionId } }).unwrap(),
      verify: (attachmentId) => verify({ agentId, attachmentId }).unwrap(),
      remove: async (attachmentId) => {
        await remove({ agentId, attachmentId }).unwrap()
      },
    },
    onError
  )
}

/** Draft files of the message being written: upload, verify, remove, and release previews once sent. */
export function useChatAttachmentDrafts(
  uploads: ChatAttachmentUploads,
  onError: (message: string) => void
) {
  const { t } = useLocale()
  const [items, setItems] = useState<DraftChatAttachment[]>([])
  const [progress, setProgress] = useState<number | null>(null)
  const busyRef = useRef(false)
  const abortRef = useRef<AbortController | null>(null)
  const previews = useRef(new Set<string>())

  useEffect(
    () => () => {
      abortRef.current?.abort()
      for (const url of previews.current) URL.revokeObjectURL(url)
      previews.current.clear()
    },
    []
  )

  // Picked, dropped and pasted files share this path. Files already attached are skipped, only as many as there are
  // free slots are taken (the first ones), and a file that fails does not stop the others; the reasons are reported once.
  async function add(files: FileList | readonly File[] | null) {
    if (!files?.length || busyRef.current) return
    const notices: string[] = []
    const known = new Set(
      items.flatMap((item) => (item.sourceKey ? [item.sourceKey] : []))
    )
    const fresh = Array.from(files).filter((file) => {
      const key = chatFileKey(file)
      if (known.has(key)) return false
      known.add(key)
      return true
    })
    if (fresh.length < files.length)
      notices.push(
        fillMessage(t("chat.filesDuplicate"), {
          count: files.length - fresh.length,
        })
      )
    const free = Math.max(0, MAX_CHAT_ATTACHMENTS - items.length)
    const accepted = fresh.slice(0, free)
    if (fresh.length > free)
      notices.push(
        fillMessage(t("chat.filesOverLimit"), {
          count: fresh.length - free,
          max: MAX_CHAT_ATTACHMENTS,
        })
      )
    if (!accepted.length) {
      onError(notices.join(" "))
      return
    }
    busyRef.current = true
    const controller = new AbortController()
    abortRef.current = controller
    setProgress(0)
    try {
      for (const original of accepted) {
        if (controller.signal.aborted) break
        let id: string | undefined
        try {
          controller.signal.throwIfAborted()
          const file = await prepareChatFile(original)
          controller.signal.throwIfAborted()
          const grant = await uploads.create({
            fileName: file.name,
            contentType: file.type,
            sizeBytes: file.size,
          })
          id = grant.id
          controller.signal.throwIfAborted()
          await uploadChatBlob(
            grant.uploadUrl,
            file,
            setProgress,
            controller.signal
          )
          controller.signal.throwIfAborted()
          const attachment = await uploads.verify(id)
          controller.signal.throwIfAborted()
          const previewUrl = file.type.startsWith("image/")
            ? URL.createObjectURL(file)
            : undefined
          if (previewUrl) previews.current.add(previewUrl)
          setItems((current) => [
            ...current,
            { ...attachment, previewUrl, sourceKey: chatFileKey(original) },
          ])
        } catch (failure: unknown) {
          if (controller.signal.aborted) break
          let cleanupError = ""
          if (id) {
            try {
              await uploads.remove(id)
            } catch (error: unknown) {
              cleanupError = getApiErrorMessage(error, t("chat.cleanupFailed"))
            }
          }
          notices.push(
            `${original.name}: ${fileFailure(failure)}${cleanupError ? ` ${cleanupError}` : ""}`
          )
        }
      }
    } finally {
      busyRef.current = false
      abortRef.current = null
      setProgress(null)
      if (notices.length) onError(notices.join(" "))
    }
  }

  function fileFailure(failure: unknown): string {
    const code = failure instanceof Error ? failure.message : ""
    if (code === "CHAT_FILE_LIMIT") return t("chat.fileRejected")
    if (code === "CHAT_IMAGE_SIZE") return t("chat.imageSize")
    if (code === "CHAT_IMAGE_UNREADABLE") return t("chat.imageUnreadable")
    return code.startsWith("CHAT_")
      ? t("chat.uploadFailed")
      : getApiErrorMessage(failure, t("chat.uploadFailed"))
  }

  function release(itemsToRelease: DraftChatAttachment[]) {
    for (const item of itemsToRelease)
      if (item.previewUrl) {
        URL.revokeObjectURL(item.previewUrl)
        previews.current.delete(item.previewUrl)
      }
  }

  async function discard(id?: string) {
    if (busyRef.current) return false
    busyRef.current = true
    setProgress(0)
    let success = true
    const selected = id ? items.filter((item) => item.id === id) : items
    try {
      for (const item of selected) {
        try {
          await uploads.remove(item.id)
          release([item])
          setItems((current) =>
            current.filter((existing) => existing.id !== item.id)
          )
        } catch (failure: unknown) {
          success = false
          onError(getApiErrorMessage(failure, t("chat.cleanupFailed")))
        }
      }
      return success
    } finally {
      busyRef.current = false
      setProgress(null)
    }
  }

  function sent() {
    release(items)
    setItems([])
  }

  return { items, progress, add, discard, sent, busy: progress !== null }
}

export function ChatAttachmentPicker({
  id,
  disabled,
  onAdd,
  compact = false,
}: {
  id: string
  disabled: boolean
  onAdd: (files: FileList | null) => void
  compact?: boolean
}) {
  const { t } = useLocale()
  const input = useRef<HTMLInputElement>(null)
  return (
    <>
      <Input
        accept={chatAttachmentAccept}
        aria-label={t("chat.attach")}
        className="hidden"
        disabled={disabled}
        id={id}
        multiple
        onChange={(event) => {
          onAdd(event.target.files)
          event.target.value = ""
        }}
        ref={input}
        type="file"
      />
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              aria-label={t("chat.attach")}
              className={
                compact
                  ? "rounded-full text-muted-foreground"
                  : "h-8 gap-1.5 rounded-full px-2.5 text-xs text-muted-foreground hover:text-foreground"
              }
              disabled={disabled}
              onClick={() => input.current?.click()}
              size={compact ? "icon-sm" : "sm"}
              type="button"
              variant="ghost"
            />
          }
        >
          <Plus aria-hidden="true" className="size-3.5" />
          {!compact ? <span>{t("chat.attach")}</span> : null}
        </TooltipTrigger>
        <TooltipContent className="max-w-64">
          {t("chat.fileLimits")}
        </TooltipContent>
      </Tooltip>
    </>
  )
}

export function ChatAttachmentComposer({
  attachments,
  progress,
  disabled,
  onRemove,
}: {
  attachments: DraftChatAttachment[]
  progress: number | null
  disabled: boolean
  onRemove: (id: string) => void
}) {
  const { t } = useLocale()
  if (!attachments.length && progress === null) return null
  return (
    <div className="space-y-2">
      {progress !== null ? (
        <div role="status" className="space-y-1">
          <p className="text-xs">
            {t("chat.uploading")} {progress}%
          </p>
          <Progress aria-label={t("chat.uploading")} value={progress} />
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2">
        {attachments.map((item) => (
          <div
            className="flex h-9 max-w-full items-center gap-2 rounded-lg border border-border/70 bg-muted/50 pr-1 pl-2.5"
            key={item.id}
          >
            {item.previewUrl ? (
              <Image
                alt={item.fileName}
                className="size-5 rounded object-cover"
                height={20}
                src={item.previewUrl}
                unoptimized
                width={20}
              />
            ) : (
              <FileText
                aria-hidden="true"
                className="size-3.5 shrink-0 text-muted-foreground"
              />
            )}
            <span className="max-w-32 truncate text-xs" title={item.fileName}>
              {item.fileName}
            </span>
            <span className="text-[10px] whitespace-nowrap text-muted-foreground">
              {Math.max(1, Math.round(item.sizeBytes / 1024))} KB
            </span>
            <Button
              aria-label={`${t("chat.removeAttachment")}: ${item.fileName}`}
              disabled={disabled || progress !== null}
              onClick={() => onRemove(item.id)}
              size="icon-xs"
              type="button"
              variant="ghost"
            >
              <X className="size-3" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Downloads a file of a direct chat by its id, for example from a link in the reply; a failure shows a toast. */
export function useChatFileDownload(agentId: string) {
  const { t } = useLocale()
  const [download] = useDownloadChatAttachmentMutation()
  return useCallback(
    (attachmentId: string) => {
      download({ agentId, attachmentId })
        .unwrap()
        .then(saveChatFile, (failure: unknown) => {
          notify.error(getApiErrorMessage(failure, t("chat.downloadFailed")))
        })
    },
    [agentId, download, t]
  )
}

/** A delivered image placed inside an answer's text. */
function ChatReplyImage({
  agentId,
  attachmentId,
  alt,
}: Readonly<{ agentId: string; attachmentId: string; alt: string }>) {
  const [download] = useDownloadChatAttachmentMutation()
  return (
    <ChatImage
      alt={alt}
      attachmentId={attachmentId}
      download={(id) => download({ agentId, attachmentId: id }).unwrap()}
    />
  )
}

/** `renderImage` for the answers of a direct chat. */
export function useChatImageRenderer(agentId: string) {
  return useCallback(
    (attachmentId: string, alt: string) => (
      <ChatReplyImage agentId={agentId} alt={alt} attachmentId={attachmentId} />
    ),
    [agentId]
  )
}

export function ChatMessageAttachments({
  agentId,
  attachments,
  inlineImages,
  shownInText,
}: Readonly<{
  agentId: string
  attachments: ChatAttachment[]
  inlineImages?: boolean
  shownInText?: readonly string[]
}>) {
  const [download, state] = useDownloadChatAttachmentMutation()
  const [listTables] = useListChatAttachmentTablesMutation()
  const [downloadTable] = useDownloadChatAttachmentTableMutation()
  const [previewText] = usePreviewChatAttachmentTextMutation()
  return (
    <ChatAttachmentList
      attachments={attachments}
      inlineImages={inlineImages}
      shownInText={shownInText}
      downloads={{
        scope: agentId,
        loading: state.isLoading,
        download: (attachmentId) =>
          download({ agentId, attachmentId }).unwrap(),
        tables: {
          list: (attachmentId) =>
            listTables({ agentId, attachmentId }).unwrap(),
          download: (attachmentId, tableId) =>
            downloadTable({ agentId, attachmentId, tableId }).unwrap(),
        },
        text: (attachmentId) => previewText({ agentId, attachmentId }).unwrap(),
      }}
    />
  )
}

/** A PDF or Word file's extracted text, read in a dialog without downloading the file. */
function DocumentTextPreview({
  item,
  text,
}: Readonly<{
  item: ChatAttachment
  text: NonNullable<ChatAttachmentDownloads["text"]>
}>) {
  const { t } = useLocale()
  const [state, setState] = useState<{
    open: boolean
    loading: boolean
    value: ChatAttachmentText | null
    error: string
  }>({ open: false, loading: false, value: null, error: "" })

  async function show() {
    setState((current) => ({ ...current, open: true }))
    if (state.value || state.loading) return
    setState({ open: true, loading: true, value: null, error: "" })
    try {
      setState({
        open: true,
        loading: false,
        value: await text(item.id),
        error: "",
      })
    } catch (failure: unknown) {
      setState({
        open: true,
        loading: false,
        value: null,
        error: getApiErrorMessage(failure, t("chat.textFailed")),
      })
    }
  }

  return (
    <>
      <Button
        aria-label={`${t("chat.previewText")}: ${item.fileName}`}
        onClick={() => void show()}
        size="icon-sm"
        variant="outline"
      >
        <FileText aria-hidden="true" className="size-4" />
      </Button>
      <Dialog
        onOpenChange={(open) => setState((current) => ({ ...current, open }))}
        open={state.open}
      >
        <DialogContent className="max-h-[85vh] overflow-hidden sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="truncate">{item.fileName}</DialogTitle>
            <DialogDescription>{t("chat.previewTextHint")}</DialogDescription>
          </DialogHeader>
          {state.loading ? (
            <p className="text-xs text-muted-foreground" role="status">
              {t("chat.textLoading")}
            </p>
          ) : null}
          {state.error ? (
            <p className="text-xs text-destructive" role="alert">
              {state.error}
            </p>
          ) : null}
          {state.value ? (
            <div className="max-h-[60vh] overflow-y-auto rounded-md border bg-muted/30 p-3">
              <pre className="font-sans text-sm leading-6 whitespace-pre-wrap break-words text-foreground">
                {state.value.text}
              </pre>
              {state.value.truncated ? (
                <p className="mt-2 text-xs text-muted-foreground">
                  {t("chat.textTruncated")}
                </p>
              ) : null}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}

/** A workbook's sheets, each downloadable as CSV; the list loads when the menu opens. */
function WorkbookSheetsMenu({
  item,
  tables,
}: Readonly<{
  item: ChatAttachment
  tables: NonNullable<ChatAttachmentDownloads["tables"]>
}>) {
  const { t } = useLocale()
  const [state, setState] = useState<{
    loading: boolean
    items: ChatAttachmentTable[] | null
    error: string
  }>({ loading: false, items: null, error: "" })

  async function load() {
    if (state.loading || state.items) return
    setState({ loading: true, items: null, error: "" })
    try {
      setState({ loading: false, items: await tables.list(item.id), error: "" })
    } catch (failure: unknown) {
      setState({
        loading: false,
        items: null,
        error: getApiErrorMessage(failure, t("chat.sheetsFailed")),
      })
    }
  }

  async function save(table: ChatAttachmentTable) {
    try {
      saveChatFile(await tables.download(item.id, table.id))
    } catch (failure: unknown) {
      setState((current) => ({
        ...current,
        error: getApiErrorMessage(failure, t("chat.downloadFailed")),
      }))
    }
  }

  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (open) void load()
      }}
    >
      <DropdownMenuTrigger
        render={
          <Button
            aria-label={`${t("chat.sheetsAsCsv")}: ${item.fileName}`}
            size="icon-sm"
            variant="outline"
          />
        }
      >
        <Sheet aria-hidden="true" className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56 p-1">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-1.5 text-xs">
            {t("chat.sheetsAsCsv")}
          </DropdownMenuLabel>
          {state.loading ? (
            <p
              className="px-2 py-1.5 text-xs text-muted-foreground"
              role="status"
            >
              {t("chat.sheetsLoading")}
            </p>
          ) : null}
          {state.error ? (
            <p className="px-2 py-1.5 text-xs text-destructive" role="alert">
              {state.error}
            </p>
          ) : null}
          {state.items && !state.items.length ? (
            <p className="px-2 py-1.5 text-xs text-muted-foreground">
              {t("chat.sheetsNone")}
            </p>
          ) : null}
          {state.items?.map((table) => (
            <DropdownMenuItem
              className="flex min-w-0 items-center gap-2 px-2 py-2"
              key={table.id}
              onClick={() => {
                void save(table)
              }}
            >
              <Download
                aria-hidden="true"
                className="size-3.5 shrink-0 text-muted-foreground"
              />
              <span className="min-w-0 flex-1 truncate">{table.name}</span>
              <span className="text-[10px] whitespace-nowrap text-muted-foreground">
                {Math.max(1, Math.round(table.sizeBytes / 1024))} KB
              </span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function ChatAttachmentList({
  attachments,
  downloads,
  inlineImages = false,
  shownInText = [],
}: Readonly<{
  attachments: readonly ChatAttachment[]
  downloads: ChatAttachmentDownloads
  /** Shows the images without a click, as for the files an agent's answer delivers. */
  inlineImages?: boolean
  /** Lower-case names of the images the message text already shows; they are not repeated below it. */
  shownInText?: readonly string[]
}>) {
  const { t } = useLocale()
  const { open, close, preview, error } = useChatAttachmentPreview(
    downloads.scope,
    downloads.download
  )
  const [enlarged, setEnlarged] = useState(false)
  const loading = downloads.loading
  const pictures = inlineImages ? attachments.filter(isPicture) : []
  const below = pictures.filter(
    (item) => !shownInText.includes(item.fileName.toLowerCase())
  )
  // Every picture is shown (here or in the text), so none needs a file button.
  const files = inlineImages
    ? attachments.filter((item) => !isPicture(item))
    : attachments
  if (!files.length && !below.length) return null

  return (
    <div className="mt-2 space-y-2" data-testid="message-attachments">
      {below.map((item) => (
        <ChatImage
          attachmentId={item.id}
          download={downloads.download}
          key={item.id}
        />
      ))}
      <div className="flex flex-wrap gap-2">
        {files.map((item) => (
          <div className="flex items-center gap-1" key={item.id}>
            <Button
              disabled={loading}
              onClick={() => void open(item)}
              size="sm"
              variant="outline"
            >
              <Download className="size-4" />
              <span className="max-w-48 truncate">{item.fileName}</span>
            </Button>
            {downloads.tables && isWorkbook(item) ? (
              <WorkbookSheetsMenu item={item} tables={downloads.tables} />
            ) : null}
            {downloads.text && isDocument(item) ? (
              <DocumentTextPreview item={item} text={downloads.text} />
            ) : null}
          </div>
        ))}
      </div>
      {preview ? (
        <div>
          {/* Clicking the image opens it large, fitted to the screen. */}
          <Button
            aria-label={`${t("chat.viewLarger")}: ${preview.name}`}
            className="h-auto p-0"
            onClick={() => setEnlarged(true)}
            title={t("chat.viewLarger")}
            type="button"
            variant="ghost"
          >
            <Image
              alt={preview.name}
              className="h-auto max-h-80 w-auto max-w-full cursor-zoom-in rounded-lg object-contain"
              height={320}
              src={preview.url}
              unoptimized
              width={480}
            />
          </Button>
          <Button
            onClick={() => {
              setEnlarged(false)
              close()
            }}
            size="sm"
            variant="ghost"
          >
            {t("chat.closePreview")}
          </Button>
          <ChatImageLightbox
            name={preview.name}
            onOpenChange={setEnlarged}
            open={enlarged}
            url={preview.url}
          />
        </div>
      ) : null}
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
