"use client"

import { useDeferredValue, useEffect, useRef, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  ArrowLeft,
  Bot,
  CircleCheck,
  FileX,
  Hand,
  Inbox,
  Search,
  SendHorizontal,
} from "lucide-react"
import {
  Badge,
  Button,
  Input,
  Skeleton,
  Tabs,
  TabsList,
  TabsTrigger,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  ChatAttachmentComposer,
  ChatAttachmentList,
  ChatAttachmentPicker,
  type ChatAttachmentDownloads,
} from "@trungpq15/lumora-core-web/features/agentChat"
import {
  useChangeConversationMutation,
  useGetConversationQuery,
  useListConversationsQuery,
  useReplyToConversationMutation,
} from "@trungpq15/lumora-core-web/features/channels/api/channelsApi"
import { ChannelIcon } from "@trungpq15/lumora-core-web/features/channels/components/agentChannelsPanel"
import {
  inboxFilters,
  maxReplyLength,
  type ChannelAttachment,
  type ChannelMessage,
  type Conversation,
  type InboxFilter,
} from "@trungpq15/lumora-core-web/features/channels/model/channelContracts"
import { deliveryFailureKey } from "@trungpq15/lumora-core-web/features/channels/model/deliveryFailure"
import {
  useInboxAttachmentDownloads,
  useInboxAttachments,
} from "@trungpq15/lumora-core-web/features/channels/hooks/useInboxAttachments"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  fillMessage,
  formatRelativeTime,
} from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { cn } from "@trungpq15/lumora-core-web/shared/utils"

// New customer messages appear without a reload; the page only asks while it is open.
const refreshEveryMs = 10_000
const pageSize = 30

/**
 * The customer inbox (2026-12-07): conversations from Telegram and Messenger. "Needs a person" comes first: the agent
 * handed them over or the customer asked for someone. Replying takes a conversation over; giving it back lets the
 * agent answer the next message.
 */
export function InboxPage() {
  const { t } = useLocale()
  const router = useRouter()
  const params = useSearchParams()
  const selectedId = params.get("conversation")
  const [filter, setFilter] = useState<InboxFilter>("needsPerson")
  const [search, setSearch] = useState("")
  const deferredSearch = useDeferredValue(search.trim())
  const list = useListConversationsQuery(
    { status: filter, search: deferredSearch, page: 1, pageSize },
    { pollingInterval: refreshEveryMs, skipPollingIfUnfocused: true }
  )

  const open = (id: string | null) =>
    router.replace(id ? `/inbox?conversation=${id}` : "/inbox")

  return (
    <>
      <PageHeading title={t("inbox.title")} />
      {/* The shell gives the inbox the screen's height (2026-12-16): each pane scrolls inside, never the page. */}
      <div className="grid min-h-[24rem] flex-1 grid-rows-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(300px,380px)_minmax(0,1fr)]">
        <section
          aria-label={t("inbox.title")}
          className={cn(
            "flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-card",
            selectedId ? "hidden lg:flex" : "flex"
          )}
        >
          <div className="space-y-3 border-b border-border/70 p-3">
            <Tabs
              onValueChange={(value) => setFilter(value as InboxFilter)}
              value={filter}
            >
              <TabsList
                aria-label={t("inbox.filters")}
                className="h-9 w-full overflow-x-auto"
              >
                {inboxFilters.map((value) => {
                  const count =
                    value === "all" ? null : list.data?.counts[value]
                  return (
                    <TabsTrigger
                      className="gap-1 px-2 text-xs"
                      key={value}
                      value={value}
                    >
                      {t(`inbox.filter.${value}`)}
                      {count ? (
                        <span
                          className={cn(
                            "tabular-nums",
                            value === "needsPerson"
                              ? "font-semibold text-warning-foreground dark:text-warning"
                              : "text-muted-foreground"
                          )}
                        >
                          {count}
                        </span>
                      ) : null}
                    </TabsTrigger>
                  )
                })}
              </TabsList>
            </Tabs>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                aria-label={t("inbox.search")}
                className="h-9 pl-8"
                maxLength={100}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t("inbox.search")}
                value={search}
              />
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {list.isLoading ? (
              <div aria-busy="true" className="space-y-2 p-3" role="status">
                {[0, 1, 2, 3].map((index) => (
                  <Skeleton className="h-14 w-full" key={index} />
                ))}
              </div>
            ) : list.isError ? (
              <div
                className="space-y-2 p-4 text-sm text-destructive"
                role="alert"
              >
                <p>{getApiErrorMessage(list.error, t("inbox.loadFailed"))}</p>
                <Button
                  onClick={() => void list.refetch()}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  {t("dashboard.retry")}
                </Button>
              </div>
            ) : (list.data?.items ?? []).length === 0 ? (
              <div className="flex flex-col items-center gap-2 px-6 py-12 text-center text-sm text-muted-foreground">
                <Inbox aria-hidden="true" className="size-5" />
                {t(
                  filter === "needsPerson"
                    ? "inbox.emptyNeedsPerson"
                    : "inbox.empty"
                )}
              </div>
            ) : (
              <ul className="divide-y divide-border/60">
                {(list.data?.items ?? []).map((conversation) => (
                  <ConversationRow
                    conversation={conversation}
                    key={conversation.id}
                    onOpen={() => open(conversation.id)}
                    selected={conversation.id === selectedId}
                  />
                ))}
              </ul>
            )}
          </div>
        </section>

        <section
          className={cn(
            "min-h-0 overflow-hidden rounded-lg border border-border bg-card",
            selectedId ? "flex flex-col" : "hidden lg:flex lg:flex-col"
          )}
        >
          {selectedId ? (
            <ConversationView
              conversationId={selectedId}
              key={selectedId}
              onBack={() => open(null)}
            />
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center text-sm text-muted-foreground">
              <Inbox aria-hidden="true" className="size-6" />
              {t("inbox.pick")}
            </div>
          )}
        </section>
      </div>
    </>
  )
}

function ConversationRow({
  conversation,
  selected,
  onOpen,
}: Readonly<{
  conversation: Conversation
  selected: boolean
  onOpen: () => void
}>) {
  const { t, locale } = useLocale()
  return (
    <li>
      <Button
        aria-current={selected ? "true" : undefined}
        className={cn(
          "h-auto w-full items-start justify-start gap-3 rounded-none px-3 py-2.5 text-left font-normal whitespace-normal hover:bg-muted/50",
          selected && "bg-muted"
        )}
        onClick={onOpen}
        type="button"
        variant="ghost"
      >
        <ChannelIcon
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          kind={conversation.channelKind}
        />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span
              className={cn(
                "truncate text-sm",
                conversation.needsReply
                  ? "font-semibold text-foreground"
                  : "font-medium text-foreground"
              )}
            >
              {customerName(conversation, t)}
            </span>
            <time
              className="shrink-0 text-[11px] text-muted-foreground"
              dateTime={conversation.lastMessageAt}
            >
              {formatRelativeTime(conversation.lastMessageAt, locale)}
            </time>
          </span>
          <span className="mt-0.5 block truncate text-xs text-muted-foreground">
            {previewText(
              conversation.lastMessageKind,
              conversation.lastMessagePreview,
              t
            )}
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            {conversation.needsReply ? (
              <span
                aria-label={t("inbox.waiting")}
                className="size-1.5 rounded-full bg-warning"
              />
            ) : null}
            <span className="truncate">
              {conversation.agentName} · {conversation.channelName}
            </span>
          </span>
        </span>
      </Button>
    </li>
  )
}

function ConversationView({
  conversationId,
  onBack,
}: Readonly<{ conversationId: string; onBack: () => void }>) {
  const { t, locale } = useLocale()
  const detail = useGetConversationQuery(conversationId ?? skipToken, {
    pollingInterval: refreshEveryMs,
    skipPollingIfUnfocused: true,
  })
  const [reply, replyState] = useReplyToConversationMutation()
  const [change, changeState] = useChangeConversationMutation()
  const [text, setText] = useState("")
  const [error, setError] = useState<string | null>(null)
  const drafts = useInboxAttachments(conversationId, setError)
  const downloads = useInboxAttachmentDownloads(conversationId)
  const thread = useRef<HTMLDivElement>(null)
  // Whether the reader is at the newest message; a photo that loads later keeps them there.
  const atEnd = useRef(true)
  const messages = detail.data?.messages ?? []
  const lastId = messages.at(-1)?.id
  const shown = Boolean(detail.data)

  useEffect(() => {
    // Scrolls the message list only: scrollIntoView would also scroll the page.
    const list = thread.current
    if (!list) return
    list.scrollTop = list.scrollHeight
    atEnd.current = true
  }, [lastId])

  useEffect(() => {
    // Photos load after the list has scrolled to the end and make it taller (2026-12-19).
    const list = thread.current
    if (!list) return
    const onScroll = () => {
      atEnd.current =
        list.scrollHeight - list.scrollTop - list.clientHeight < 64
    }
    // "load" does not bubble, so the list listens while it is captured.
    const onLoad = () => {
      if (atEnd.current) list.scrollTop = list.scrollHeight
    }
    list.addEventListener("scroll", onScroll, { passive: true })
    list.addEventListener("load", onLoad, true)
    return () => {
      list.removeEventListener("scroll", onScroll)
      list.removeEventListener("load", onLoad, true)
    }
  }, [shown])

  if (detail.isLoading)
    return (
      <div aria-busy="true" className="space-y-3 p-5" role="status">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    )
  if (detail.isError || !detail.data)
    return (
      <div className="space-y-2 p-5 text-sm text-destructive" role="alert">
        <p>{getApiErrorMessage(detail.error, t("inbox.loadFailed"))}</p>
        <Button onClick={onBack} size="sm" type="button" variant="outline">
          {t("inbox.back")}
        </Button>
      </div>
    )

  const conversation = detail.data.conversation
  const busy = replyState.isLoading || changeState.isLoading
  // Text, files, or both; never while a file is still uploading.
  const canSend =
    (text.trim().length > 0 || drafts.items.length > 0) &&
    conversation.canReply &&
    !busy &&
    !drafts.busy

  async function send() {
    setError(null)
    try {
      await reply({
        conversationId,
        text: text.trim(),
        attachmentIds: drafts.items.map((item) => item.id),
      }).unwrap()
      setText("")
      drafts.sent()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("inbox.sendFailed")))
    }
  }

  async function act(action: "takeOver" | "returnToAgent" | "close") {
    setError(null)
    try {
      await change({ conversationId, action }).unwrap()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("inbox.sendFailed")))
    }
  }

  return (
    <>
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-start gap-2">
          <Button
            aria-label={t("inbox.back")}
            className="-ml-2 lg:hidden"
            onClick={onBack}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ArrowLeft aria-hidden="true" />
          </Button>
          <div className="min-w-0">
            <h2 className="flex flex-wrap items-center gap-2 text-sm font-semibold text-foreground">
              <span className="truncate">{customerName(conversation, t)}</span>
              <Badge
                variant={
                  conversation.status === "Human"
                    ? "warning"
                    : conversation.status === "Agent"
                      ? "info"
                      : "muted"
                }
              >
                {t(`inbox.status.${conversation.status}`)}
              </Badge>
            </h2>
            <p className="mt-0.5 flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
              <ChannelIcon
                className="size-3.5"
                kind={conversation.channelKind}
              />
              {conversation.channelName} · {conversation.agentName}
              {conversation.assigneeName
                ? ` · ${fillMessage(t("inbox.assignee"), { name: conversation.assigneeName })}`
                : null}
            </p>
            {conversation.status === "Human" && conversation.handoffReason ? (
              <p className="mt-1 text-xs text-muted-foreground">
                {fillMessage(t("inbox.reason"), {
                  reason: reasonText(conversation.handoffReason, t),
                })}
              </p>
            ) : null}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {conversation.status === "Agent" ? (
            <Button
              disabled={busy}
              onClick={() => void act("takeOver")}
              size="sm"
              type="button"
              variant="outline"
            >
              <Hand aria-hidden="true" />
              {t("inbox.takeOver")}
            </Button>
          ) : null}
          {conversation.status === "Human" ? (
            <Button
              disabled={busy}
              onClick={() => void act("returnToAgent")}
              size="sm"
              type="button"
              variant="outline"
            >
              <Bot aria-hidden="true" />
              {t("inbox.returnToAgent")}
            </Button>
          ) : null}
          {conversation.status !== "Closed" ? (
            <Button
              disabled={busy}
              onClick={() => void act("close")}
              size="sm"
              type="button"
              variant="ghost"
            >
              <CircleCheck aria-hidden="true" />
              {t("inbox.close")}
            </Button>
          ) : null}
        </div>
      </header>

      <div
        aria-live="polite"
        className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-muted/20 px-4 py-4 sm:px-5"
        ref={thread}
      >
        {messages.map((message) => (
          <MessageBubble
            downloads={downloads}
            key={message.id}
            message={message}
          />
        ))}
      </div>

      <form
        className="space-y-2 border-t border-border/70 p-3 sm:p-4"
        onSubmit={(event) => {
          event.preventDefault()
          if (canSend) void send()
        }}
      >
        {!conversation.canReply ? (
          <p className="text-xs text-muted-foreground" role="status">
            {t("inbox.windowClosed")}
          </p>
        ) : null}
        <ChatAttachmentComposer
          attachments={drafts.items}
          disabled={busy}
          onRemove={(id) => void drafts.discard(id)}
          progress={drafts.progress}
        />
        <Textarea
          aria-label={t("inbox.reply")}
          disabled={!conversation.canReply || busy}
          maxLength={maxReplyLength}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
              event.preventDefault()
              if (canSend) void send()
            }
          }}
          placeholder={t("inbox.replyPlaceholder")}
          rows={3}
          value={text}
        />
        {error ? (
          <p className="text-xs text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <ChatAttachmentPicker
              compact
              disabled={!conversation.canReply || busy || drafts.busy}
              id={`inbox-files-${conversationId}`}
              onAdd={(files) => void drafts.add(files)}
            />
            <p className="text-xs text-muted-foreground">
              {conversation.status === "Agent"
                ? t("inbox.replyHint")
                : fillMessage(t("inbox.lastCustomerMessage"), {
                    time: formatRelativeTime(
                      conversation.lastInboundAt,
                      locale
                    ),
                  })}
            </p>
          </div>
          <Button
            disabled={!canSend}
            loading={replyState.isLoading}
            size="sm"
            type="submit"
          >
            <SendHorizontal aria-hidden="true" />
            {t("inbox.send")}
          </Button>
        </div>
      </form>
    </>
  )
}

function MessageBubble({
  message,
  downloads,
}: Readonly<{ message: ChannelMessage; downloads: ChatAttachmentDownloads }>) {
  const { t, locale } = useLocale()
  if (message.kind === "Note")
    return (
      <p className="text-center text-[11px] text-muted-foreground">
        {noteText(message, t)} · {formatRelativeTime(message.createdAt, locale)}
      </p>
    )
  const fromCustomer = message.author === "Customer"
  const files = message.attachments ?? []
  const kept = files.filter((file) => file.status === "Ready")
  const notKept = files.filter((file) => file.status !== "Ready")
  const failureKey =
    message.delivery === "Failed" ? deliveryFailureKey(message.error) : null
  const author =
    message.author === "Customer"
      ? t("inbox.author.customer")
      : message.author === "Agent"
        ? t("inbox.author.agent")
        : message.staffUserId
          ? (message.staffName ?? t("inbox.author.staff"))
          : t("inbox.author.page")
  return (
    <div className={cn("flex", fromCustomer ? "justify-start" : "justify-end")}>
      <div className="max-w-[80%] space-y-1">
        <p
          className={cn(
            "text-[11px] text-muted-foreground",
            fromCustomer ? "text-left" : "text-right"
          )}
        >
          {author} · {formatRelativeTime(message.createdAt, locale)}
        </p>
        {/* A message with its files listed needs a bubble only for its words. */}
        {!files.length || message.text.trim() ? (
          <p
            className={cn(
              "rounded-lg px-3 py-2 text-sm leading-6 break-words whitespace-pre-wrap",
              fromCustomer
                ? "border border-border bg-card text-foreground"
                : message.author === "Agent"
                  ? "bg-primary/10 text-foreground"
                  : "bg-primary text-primary-foreground"
            )}
          >
            {files.length
              ? message.text
              : messageText(message.kind, message.text, t)}
          </p>
        ) : null}
        {/* A photo is shown at a readable size and opens full size when clicked. */}
        {kept.length ? (
          <div
            className={cn(
              "flex max-w-sm [&_img]:max-h-72",
              fromCustomer ? "justify-start" : "ml-auto justify-end"
            )}
          >
            <ChatAttachmentList
              attachments={kept}
              downloads={downloads}
              inlineImages
            />
          </div>
        ) : null}
        {notKept.map((file) => (
          <p
            className={cn(
              "flex items-center gap-1.5 text-xs text-muted-foreground",
              fromCustomer ? "justify-start" : "justify-end"
            )}
            key={file.id}
          >
            <FileX aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="max-w-48 truncate" title={file.fileName}>
              {fileLabel(file, t)}
            </span>
            <span>· {t(`inbox.fileNotKept.${notKeptReason(file)}`)}</span>
          </p>
        ))}
        {message.delivery === "Failed" ? (
          <p
            className="text-right text-[11px] leading-4 text-destructive"
            title={message.error ?? undefined}
          >
            {t("inbox.failed")}
            {failureKey ? ` · ${t(failureKey)}` : null}
            {message.error ? (
              <span className="text-muted-foreground"> ({message.error})</span>
            ) : null}
          </p>
        ) : null}
      </div>
    </div>
  )
}

// Files that were not kept are named by the server after their kind when the app gave no name.
const fileKinds = [
  "photo",
  "file",
  "sticker",
  "video",
  "audio",
  "voice",
] as const

function fileLabel(file: ChannelAttachment, t: Translate): string {
  const kind = fileKinds.find((item) => item === file.fileName)
  return kind ? t(`inbox.fileKind.${kind}`) : file.fileName
}

function notKeptReason(
  file: ChannelAttachment
): "Unsupported" | "TooLarge" | "Failed" {
  return file.status === "TooLarge" || file.status === "Failed"
    ? file.status
    : "Unsupported"
}

/** The list does not say who wrote the last message, so a file there is named without its author. */
function previewText(
  kind: Conversation["lastMessageKind"],
  text: string,
  t: Translate
) {
  if (kind !== "Attachment") return text
  return text.trim()
    ? `${t("inbox.attachmentPreview")} ${text}`
    : t("inbox.attachmentPreview")
}

/** An attachment from before files were kept (2026-12-19) shows as such, with its caption when it has one. */
function messageText(kind: ChannelMessage["kind"], text: string, t: Translate) {
  if (kind !== "Attachment") return text
  return text.trim()
    ? `${t("inbox.attachment")} ${text}`
    : t("inbox.attachment")
}

/** The customer's name from the app, or the app and the end of their id when the app gives no name. */
export function customerName(
  conversation: Pick<
    Conversation,
    "displayName" | "channelKind" | "customerRef"
  >,
  t: Translate
): string {
  return (
    conversation.displayName ??
    fillMessage(t("inbox.customerFallback"), {
      app: t(`channels.kind.${conversation.channelKind}`),
      ref: conversation.customerRef,
    })
  )
}

type Translate = ReturnType<typeof useLocale>["t"]

const reasonKeys = {
  agentAsked: "inbox.handoff.agentAsked",
  empty: "inbox.handoff.empty",
  noModel: "inbox.handoff.noModel",
  allowance: "inbox.handoff.allowance",
  ownerAccess: "inbox.handoff.ownerAccess",
  agentUnavailable: "inbox.handoff.agentUnavailable",
  retries: "inbox.handoff.retries",
  pageReply: "inbox.handoff.pageReply",
} as const

const noteKeys = {
  tookOver: "inbox.note.tookOver",
  returned: "inbox.note.returned",
  closed: "inbox.note.closed",
} as const

/** A handoff reason code from the server ("agentAsked", "failed:Timeout") in the reader's language. */
export function reasonText(code: string, t: Translate): string {
  if (code.startsWith("failed:"))
    return fillMessage(t("inbox.handoff.failed"), {
      code: code.slice("failed:".length),
    })
  return code in reasonKeys
    ? t(reasonKeys[code as keyof typeof reasonKeys])
    : code
}

/** A history note: a staff action (with the staff member's name) or a handoff reason. */
export function noteText(
  message: Pick<ChannelMessage, "text" | "staffName">,
  t: Translate
): string {
  if (message.text in noteKeys)
    return fillMessage(t(noteKeys[message.text as keyof typeof noteKeys]), {
      name: message.staffName ?? t("inbox.author.staff"),
    })
  return reasonText(message.text, t)
}
