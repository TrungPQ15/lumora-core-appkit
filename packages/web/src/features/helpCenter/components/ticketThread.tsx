"use client"

import { Fragment, useState, type KeyboardEvent, type ReactNode } from "react"
import { CheckCircle2, Headset, Lock, RefreshCw, Send } from "lucide-react"
import {
  Badge,
  Button,
  Label,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import type { SupportTicket } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterContracts"
import { SupportTicketStatus } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterContracts"
import {
  helpCategoryLabels,
  ticketStatusViews,
} from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterPresentation"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth/model/authSession"
import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { UserAvatar } from "@trungpq15/lumora-core-web/shared/components/userAvatar"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const maxReplyLength = 5000

type TicketThreadProps = Readonly<{
  ticket: SupportTicket
  /** True in the support queue: names the requester and every author. */
  supportView: boolean
  isSending: boolean
  isClosing: boolean
  error: string | null
  onReply: (body: string) => Promise<boolean>
  onClose: () => void
  /** Support queue only: who handles the request, and the control to change it. */
  owner?: ReactNode
}>

/**
 * A support request as a conversation: messages with their author and day, the reply box at the end, and the
 * request's details (status, topic, requester, times) beside it. Presentational; the caller owns the API calls.
 */
export function TicketThread({
  ticket,
  supportView,
  isSending,
  isClosing,
  error,
  onReply,
  onClose,
  owner,
}: TicketThreadProps) {
  const { locale, t } = useLocale()
  const [draft, setDraft] = useState("")
  const status = ticketStatusViews[ticket.status]
  const closed = ticket.status === SupportTicketStatus.Closed
  const canReply = !(supportView && closed)
  const day = (value: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(
      new Date(value)
    )
  const clock = (value: string) =>
    new Intl.DateTimeFormat(locale, { timeStyle: "short" }).format(
      new Date(value)
    )
  const full = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))
  const requester =
    ticket.requesterName ?? ticket.requesterEmail ?? t("help.requester")
  const session = useAuthSession()
  const myName =
    [session?.firstName, session?.lastName].filter(Boolean).join(" ") ||
    session?.email ||
    t("help.you")

  async function send() {
    const body = draft.trim()
    if (!body || isSending) return
    if (await onReply(body)) setDraft("")
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      void send()
    }
  }

  const closeButton = !closed ? (
    <Button
      className="w-full"
      disabled={isClosing || isSending}
      onClick={onClose}
      type="button"
      variant="outline"
    >
      {isClosing ? (
        <RefreshCw aria-hidden="true" className="animate-spin" />
      ) : (
        <CheckCircle2 aria-hidden="true" />
      )}
      {supportView ? t("help.closeRequest") : t("help.markSolved")}
    </Button>
  ) : null

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <article
        aria-labelledby="ticket-subject"
        className="overflow-hidden rounded-xl border border-border bg-card"
      >
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-5 py-4">
          <div className="min-w-0">
            <h2
              className="text-lg font-semibold leading-snug tracking-tight text-foreground"
              id="ticket-subject"
            >
              {ticket.subject}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {t(helpCategoryLabels[ticket.category])} ·{" "}
              {fillMessage(t("help.messageCount"), {
                count: ticket.messages.length,
              })}
            </p>
          </div>
          <Badge variant={status.variant}>{t(status.label)}</Badge>
        </header>

        <ol aria-label={t("help.conversation")} className="space-y-5 px-5 py-5">
          {ticket.messages.map((message, index) => {
            const previous = ticket.messages[index - 1]
            const newDay =
              !previous || day(previous.createdAt) !== day(message.createdAt)
            const author = message.isFromSupport
              ? supportView && message.authorName
                ? message.authorName
                : t("help.supportTeam")
              : message.isMine
                ? t("help.you")
                : (message.authorName ?? requester)
            // One side per role: the support team on the right in the queue, the requester on the right in their own view.
            const right = supportView
              ? message.isFromSupport
              : !message.isFromSupport
            return (
              <Fragment key={message.id}>
                {newDay ? (
                  <li
                    aria-hidden="true"
                    className="flex items-center gap-3 text-[11px] font-medium text-muted-foreground"
                  >
                    <span className="h-px flex-1 bg-border" />
                    {day(message.createdAt)}
                    <span className="h-px flex-1 bg-border" />
                  </li>
                ) : null}
                <li className={`flex gap-3 ${right ? "flex-row-reverse" : ""}`}>
                  {message.isFromSupport &&
                  supportView &&
                  message.authorName ? (
                    <UserAvatar
                      avatarUrl={
                        message.isMine
                          ? session?.avatarUrl
                          : message.authorAvatarUrl
                      }
                      name={message.authorName}
                    />
                  ) : message.isFromSupport ? (
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"
                    >
                      <Headset className="size-4" />
                    </span>
                  ) : (
                    <UserAvatar
                      avatarUrl={
                        message.isMine
                          ? session?.avatarUrl
                          : message.authorAvatarUrl
                      }
                      name={message.isMine ? myName : author}
                    />
                  )}
                  <div
                    className={`min-w-0 max-w-[85%] sm:max-w-[75%] ${right ? "items-end text-right" : ""} flex flex-col`}
                  >
                    <p className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">
                        {author}
                      </span>
                      {message.isFromSupport &&
                      supportView &&
                      message.authorName ? (
                        <Badge
                          className="h-4 px-1.5 text-[10px]"
                          variant="secondary"
                        >
                          {t("help.supportTeam")}
                        </Badge>
                      ) : null}
                      <time
                        dateTime={message.createdAt}
                        title={full(message.createdAt)}
                      >
                        {clock(message.createdAt)}
                      </time>
                    </p>
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-left text-sm leading-6 whitespace-pre-wrap break-words ${
                        right
                          ? "rounded-tr-sm bg-primary text-primary-foreground"
                          : message.isFromSupport
                            ? "rounded-tl-sm border border-primary/20 bg-primary/5 text-foreground"
                            : "rounded-tl-sm bg-muted text-foreground"
                      }`}
                    >
                      {message.body}
                    </div>
                  </div>
                </li>
              </Fragment>
            )
          })}
        </ol>

        {canReply ? (
          <form
            className="border-t border-border/70 bg-muted/20 px-5 py-4"
            onSubmit={(event) => {
              event.preventDefault()
              void send()
            }}
          >
            {closed ? (
              <p className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                <Lock aria-hidden="true" className="size-3.5" />
                {t("help.reopenLabel")}
              </p>
            ) : null}
            <Label className="sr-only" htmlFor="ticket-reply">
              {closed ? t("help.reopenLabel") : t("help.replyLabel")}
            </Label>
            <Textarea
              className="min-h-24 resize-y bg-background"
              id="ticket-reply"
              maxLength={maxReplyLength}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder={
                supportView
                  ? t("help.replyPlaceholderSupport")
                  : t("help.replyPlaceholder")
              }
              rows={3}
              value={draft}
            />
            {error ? (
              <p className="mt-2 text-sm text-destructive" role="alert">
                {error}
              </p>
            ) : null}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                {t("help.sendShortcut")} ·{" "}
                <span className="tabular-nums">
                  {draft.length.toLocaleString()}/
                  {maxReplyLength.toLocaleString()}
                </span>
              </p>
              <Button disabled={isSending || !draft.trim()} type="submit">
                {isSending ? (
                  <RefreshCw aria-hidden="true" className="animate-spin" />
                ) : (
                  <Send aria-hidden="true" />
                )}
                {t("help.send")}
              </Button>
            </div>
          </form>
        ) : (
          <p className="flex items-center gap-2 border-t border-border/70 bg-muted/30 px-5 py-4 text-sm text-muted-foreground">
            <Lock aria-hidden="true" className="size-4" />
            {t("help.closedNotice")}
          </p>
        )}
      </article>

      <aside
        aria-labelledby="ticket-details"
        className="rounded-xl border border-border bg-card lg:sticky lg:top-20"
      >
        <h3
          className="border-b border-border/70 px-5 py-3.5 text-sm font-semibold text-foreground"
          id="ticket-details"
        >
          {t("help.details")}
        </h3>
        <dl className="space-y-4 px-5 py-4">
          <Detail label={t("help.status")}>
            <Badge variant={status.variant}>{t(status.label)}</Badge>
          </Detail>
          {owner ? <Detail label={t("helpAdmin.owner")}>{owner}</Detail> : null}
          <Detail label={t("help.category")}>
            {t(helpCategoryLabels[ticket.category])}
          </Detail>
          {supportView ? (
            <Detail label={t("help.requester")}>
              <PersonIdentity
                avatarUrl={ticket.requesterAvatarUrl}
                email={ticket.requesterEmail ?? ""}
                name={requester}
                userId={ticket.requesterUserId}
              />
            </Detail>
          ) : null}
          <Detail label={t("help.createdAt")}>{full(ticket.createdAt)}</Detail>
          <Detail label={t("help.lastActivity")}>
            {full(ticket.lastMessageAt)}
          </Detail>
          {ticket.closedAt ? (
            <Detail label={t("help.closedAt")}>{full(ticket.closedAt)}</Detail>
          ) : null}
        </dl>
        {closeButton ? (
          <div className="border-t border-border/70 px-5 py-4">
            {closeButton}
          </div>
        ) : null}
      </aside>
    </div>
  )
}

function Detail({
  label,
  children,
}: Readonly<{ label: string; children: ReactNode }>) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm text-foreground">{children}</dd>
    </div>
  )
}
