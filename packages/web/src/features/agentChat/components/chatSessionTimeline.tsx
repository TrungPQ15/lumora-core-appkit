"use client"

import { useId, useState } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  AgentSessionState,
  type AgentSessionEvent,
  type AgentSessionTimeline,
} from "@trungpq15/lumora-ai-sdk"
import {
  Badge,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@trungpq15/lumora-core-web/components/controls"
import { useGetAgentSessionTimelineQuery } from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import { timelineAt } from "@trungpq15/lumora-core-web/features/agentChat/model/sessionTimeline"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export const sessionStateLabels: Record<AgentSessionState, MessageKey> = {
  [AgentSessionState.Idle]: "agents.sessions.state.idle",
  [AgentSessionState.WaitingForInput]: "agents.sessions.state.waiting",
  [AgentSessionState.Completed]: "agents.sessions.state.completed",
}

const eventLabels: Readonly<Record<string, MessageKey>> = {
  "session.started": "agents.sessions.event.started",
  "message.user": "agents.sessions.event.userMessage",
  "message.assistant": "agents.sessions.event.assistantMessage",
  "clarification.asked": "agents.sessions.event.clarificationAsked",
  "clarification.answered": "agents.sessions.event.clarificationAnswered",
  "proposal.decided": "agents.sessions.event.proposalDecided",
  "event.received": "agents.sessions.event.eventReceived",
  "output.returned": "agents.sessions.event.outputReturned",
  "version.changed": "agents.sessions.event.versionChanged",
  "run.failed": "agents.sessions.event.runFailed",
}

const latest = "latest"

/**
 * A session's events in order, with the messages they name (Phase 16). "As of" shows the session as it stood after one
 * event: the events up to it, its state then and the result once returned.
 */
export function SessionTimeline({
  timeline,
}: Readonly<{ timeline: AgentSessionTimeline }>) {
  const { t, locale } = useLocale()
  const pointId = useId()
  const [point, setPoint] = useState(latest)
  const formatTime = (value: string) => new Date(value).toLocaleString(locale)
  const messages = new Map(
    timeline.messages.map((message) => [message.id, message])
  )
  const view = timelineAt(timeline, point === latest ? null : Number(point))
  const label = (event: AgentSessionEvent) =>
    eventLabels[event.type] ? t(eventLabels[event.type]) : event.type
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="min-w-0 truncate text-sm font-semibold">
          {timeline.session.title}
        </h3>
        <Badge variant="outline">{t(sessionStateLabels[view.state])}</Badge>
        {view.versionNumber ? (
          <Badge variant="outline">{`v${view.versionNumber}`}</Badge>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Label className="text-xs" htmlFor={pointId}>
          {t("agents.sessions.asOf")}
        </Label>
        <Select
          onValueChange={(value) => {
            if (value) setPoint(value)
          }}
          value={point}
        >
          <SelectTrigger className="min-w-48" id={pointId} size="sm">
            <SelectValue>
              {point === latest
                ? t("agents.sessions.now")
                : (() => {
                    const event = timeline.events.find(
                      (item) => String(item.sequence) === point
                    )
                    return event ? `${event.sequence}. ${label(event)}` : point
                  })()}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={latest}>{t("agents.sessions.now")}</SelectItem>
            {timeline.events.map((event) => (
              <SelectItem key={event.sequence} value={String(event.sequence)}>
                {`${event.sequence}. ${label(event)} · ${formatTime(event.createdAt)}`}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <ol
        className="space-y-2 border-l border-border pl-4"
        data-testid="agent-session-timeline"
      >
        {view.events.map((event) => {
          const message = messageOf(event, messages)
          return (
            <li className="relative" key={event.sequence}>
              <span
                aria-hidden="true"
                className="absolute -left-[21px] top-1.5 size-2 rounded-full bg-primary/60"
              />
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  {label(event)}
                </span>
                {" · "}
                {event.actor}
                {" · "}
                {formatTime(event.createdAt)}
              </p>
              {message?.content ? (
                <p className="mt-1 line-clamp-4 whitespace-pre-wrap break-words text-sm">
                  {message.content}
                </p>
              ) : null}
            </li>
          )
        })}
      </ol>
      {view.output !== null && view.output !== undefined ? (
        <div className="rounded-md border border-border p-3">
          <h4 className="mb-1 text-xs font-semibold">
            {t("chat.session.result")}
          </h4>
          <pre className="overflow-x-auto whitespace-pre-wrap break-words text-xs">
            {JSON.stringify(view.output, null, 2)}
          </pre>
        </div>
      ) : null}
    </div>
  )
}

/** The owner's view of their own conversation's timeline, from the chat header. */
export function ChatSessionTimelineDialog({
  agentId,
  sessionId,
  open,
  onOpenChange,
}: Readonly<{
  agentId: string
  sessionId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}>) {
  const { t } = useLocale()
  const query = useGetAgentSessionTimelineQuery(
    open ? { agentId, sessionId } : skipToken,
    { refetchOnMountOrArgChange: true }
  )
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="max-h-[90vh] gap-4 overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("chat.session.timeline")}</DialogTitle>
          <DialogDescription>
            {t("chat.session.timelineDescription")}
          </DialogDescription>
        </DialogHeader>
        {query.isLoading ? (
          <p className="text-sm text-muted-foreground" role="status">
            {t("agents.sessions.loading")}
          </p>
        ) : null}
        {query.isError ? (
          <p className="text-sm text-destructive" role="alert">
            {getApiErrorMessage(query.error, t("agents.sessions.loadFailed"))}
          </p>
        ) : null}
        {query.data ? <SessionTimeline timeline={query.data} /> : null}
      </DialogContent>
    </Dialog>
  )
}

function messageOf(
  event: AgentSessionEvent,
  messages: ReadonlyMap<string, AgentSessionTimeline["messages"][number]>
) {
  const payload = event.payload
  if (!payload || typeof payload !== "object" || Array.isArray(payload))
    return undefined
  const id = (payload as Record<string, unknown>).messageId
  return typeof id === "string" ? messages.get(id) : undefined
}
