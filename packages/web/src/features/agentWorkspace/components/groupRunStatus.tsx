"use client"

import {
  CircleHelp,
  RotateCcw,
  Square,
  TriangleAlert,
  WifiOff,
} from "lucide-react"
import {
  AgentGroupRunStatus,
  type AgentGroupRun,
} from "@trungpq15/lumora-ai-sdk"
import { Button } from "@trungpq15/lumora-core-web/components/controls"
import {
  canRetryGroupRun,
  isGroupRunActive,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupMessages"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/**
 * How the last run ended (waiting for the user, failed or stopped, with Retry) and a reconnecting notice. While the
 * group works, the thread shows who is thinking and the composer offers Stop, as in the direct chat. The text sits in a
 * polite live region so changes are announced without stealing focus.
 */
export function GroupRunStatus({
  run,
  pollFailing,
  retrying,
  onRetry,
}: Readonly<{
  run: AgentGroupRun | null
  pollFailing: boolean
  retrying: boolean
  onRetry: () => void
}>) {
  const { t } = useLocale()
  const active = isGroupRunActive(run)
  const retryable = canRetryGroupRun(run)
  let text = ""
  let tone = "text-muted-foreground"
  let icon = null
  if (active) {
    // Nothing to say while it works; only a failing connection is worth a notice.
  } else if (run?.status === AgentGroupRunStatus.WaitingForUser) {
    text = t("groupChat.run.waitingForUser")
    tone = "text-warning"
    icon = <CircleHelp aria-hidden="true" className="size-3.5 shrink-0" />
  } else if (run?.status === AgentGroupRunStatus.Failed) {
    text = t("groupChat.run.failed")
    tone = "text-destructive"
    icon = <TriangleAlert aria-hidden="true" className="size-3.5 shrink-0" />
  } else if (run?.status === AgentGroupRunStatus.Stopped) {
    text = t("groupChat.run.stopped")
    icon = <Square aria-hidden="true" className="size-3 shrink-0" />
  }
  if (pollFailing && active) {
    text = t("groupChat.run.reconnecting")
    icon = (
      <WifiOff aria-hidden="true" className="size-3.5 shrink-0 text-warning" />
    )
  }

  return (
    <div
      className={
        text
          ? "flex min-h-9 items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-1.5"
          : "sr-only"
      }
      data-run-status={run?.status ?? "none"}
      data-testid="group-run-bar"
    >
      <p
        aria-atomic="true"
        aria-live="polite"
        className={`flex min-w-0 items-center gap-2 text-xs ${tone}`}
        data-testid="group-run-status"
        role="status"
      >
        {icon}
        <span className="min-w-0 truncate">{text}</span>
      </p>
      {retryable ? (
        <Button
          data-testid="group-retry-button"
          disabled={retrying}
          loading={retrying}
          onClick={onRetry}
          size="sm"
          variant="outline"
        >
          <RotateCcw aria-hidden="true" className="size-3" />
          {t("groupChat.retry")}
        </Button>
      ) : null}
    </div>
  )
}
