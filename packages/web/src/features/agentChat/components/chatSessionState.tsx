"use client"

import { CircleCheck, MessageCircleQuestion } from "lucide-react"
import { AgentSessionState } from "@trungpq15/lumora-ai-sdk"
import { Button } from "@trungpq15/lumora-core-web/components/controls"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** Phase 16: the typed result a session ended with, one row per field. */
export function ChatSessionOutput({ output }: Readonly<{ output: unknown }>) {
  const { t } = useLocale()
  const entries =
    output && typeof output === "object" && !Array.isArray(output)
      ? Object.entries(output as Record<string, unknown>)
      : []
  return (
    <section
      aria-label={t("chat.session.result")}
      className="rounded-xl border border-border bg-card px-4 py-3"
      data-testid="chat-session-output"
    >
      <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <CircleCheck aria-hidden="true" className="size-4 text-primary" />
        {t("chat.session.result")}
      </h3>
      {entries.length ? (
        <dl className="grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] gap-x-4 gap-y-1 text-sm">
          {entries.map(([name, value]) => (
            <div className="contents" key={name}>
              <dt className="truncate text-muted-foreground">{name}</dt>
              <dd className="min-w-0 break-words">
                {value === null || value === undefined
                  ? "—"
                  : typeof value === "object"
                    ? JSON.stringify(value)
                    : String(value)}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-sm text-muted-foreground">
          {t("chat.session.emptyResult")}
        </p>
      )}
    </section>
  )
}

/** Above the composer: the agent waits for an answer, or the session is complete and takes no more messages. */
export function ChatSessionStateNotice({
  state,
}: Readonly<{ state: AgentSessionState }>) {
  const { t } = useLocale()
  if (state === AgentSessionState.WaitingForInput) {
    return (
      <p
        className="flex items-center gap-2 text-xs text-muted-foreground"
        data-testid="chat-session-waiting"
      >
        <MessageCircleQuestion
          aria-hidden="true"
          className="size-3.5 text-primary"
        />
        {t("chat.session.waiting")}
      </p>
    )
  }
  if (state === AgentSessionState.Completed) {
    return (
      <p
        className="text-sm text-muted-foreground"
        data-testid="chat-session-completed"
      >
        {t("chat.session.completed")}
      </p>
    )
  }
  return null
}

/** An idle conversation pinned to an older published version may move to the latest one. */
export function ChatVersionNotice({
  current,
  latest,
  busy,
  onUseLatest,
}: Readonly<{
  current: number
  latest: number
  busy: boolean
  onUseLatest: () => void
}>) {
  const { t } = useLocale()
  return (
    <div
      className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
      data-testid="chat-version-notice"
    >
      <span>
        {t("chat.session.olderVersion")
          .replace("{current}", String(current))
          .replace("{latest}", String(latest))}
      </span>
      <Button disabled={busy} onClick={onUseLatest} size="sm" variant="outline">
        {t("chat.session.useLatest").replace("{latest}", String(latest))}
      </Button>
    </div>
  )
}
