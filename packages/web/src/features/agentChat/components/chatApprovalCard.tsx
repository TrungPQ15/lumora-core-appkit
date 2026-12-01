"use client"

import { useId, useState } from "react"
import { Check, CheckCheck, ShieldQuestion, X } from "lucide-react"
import type {
  AgentToolApprovalDecision,
  AgentToolApprovalRequest,
} from "@trungpq15/lumora-ai-sdk"
import { Button } from "@trungpq15/lumora-core-web/components/controls"
import {
  approvalSubmission,
  formatToolArguments,
  type ApprovalChoice,
} from "@trungpq15/lumora-core-web/features/agentChat/model/toolApproval"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/**
 * Phase 19: connector calls the agent waits for. One call is decided with a single click; several are chosen one by one
 * and sent together. "Always allow" stops asking for that tool of that connector (managed in Settings › Account).
 */
export function ChatApprovalCard({
  requests,
  disabled,
  onSubmit,
}: Readonly<{
  requests: readonly AgentToolApprovalRequest[]
  disabled: boolean
  onSubmit: (message: string, decisions: AgentToolApprovalDecision[]) => void
}>) {
  const { t } = useLocale()
  const id = useId()
  const [choices, setChoices] = useState<Record<string, ApprovalChoice>>({})
  const labels = {
    allowed: t("chat.approval.allowed"),
    denied: t("chat.approval.denied"),
  }
  const single = requests.length === 1

  function choose(request: AgentToolApprovalRequest, choice: ApprovalChoice) {
    const next = { ...choices, [request.id]: choice }
    setChoices(next)
    if (single) {
      const submission = approvalSubmission(requests, next, labels)
      if (submission) onSubmit(submission.message, submission.decisions)
    }
  }

  const submission = approvalSubmission(requests, choices, labels)
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="space-y-3 rounded-xl border border-primary/30 bg-card p-3"
      data-testid="chat-approval-card"
    >
      <div className="flex items-start gap-2">
        <ShieldQuestion
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-primary"
        />
        <div className="min-w-0">
          <p className="text-sm font-medium" id={`${id}-title`}>
            {single
              ? t("chat.approval.titleOne")
              : t("chat.approval.titleMany")}
          </p>
          <p className="text-xs leading-5 text-muted-foreground">
            {t("chat.approval.hint")}
          </p>
        </div>
      </div>
      <ul className="max-h-[min(45dvh,24rem)] space-y-2 overflow-y-auto overscroll-contain">
        {requests.map((request) => {
          const args = formatToolArguments(request.arguments)
          const choice = choices[request.id]
          return (
            <li
              className="space-y-2 rounded-lg border border-border bg-muted/30 p-2.5"
              key={request.id}
            >
              <p className="flex flex-wrap items-center gap-1.5 text-sm">
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs font-semibold text-foreground">
                  {request.toolName}
                </code>
                <span className="text-xs text-muted-foreground">
                  · {request.serverLabel}
                </span>
              </p>
              {args ? (
                <pre className="max-h-40 overflow-auto rounded-md bg-background p-2 font-mono text-xs leading-5 whitespace-pre-wrap break-words">
                  {args}
                </pre>
              ) : null}
              <div
                aria-label={`${request.serverLabel}.${request.toolName}`}
                className="flex flex-wrap gap-2"
                role="group"
              >
                <Button
                  aria-pressed={choice === "allow"}
                  disabled={disabled}
                  onClick={() => choose(request, "allow")}
                  size="sm"
                  type="button"
                  variant={choice === "allow" ? "default" : "outline"}
                >
                  <Check aria-hidden="true" />
                  {t("chat.approval.allow")}
                </Button>
                <Button
                  aria-pressed={choice === "always"}
                  disabled={disabled}
                  onClick={() => choose(request, "always")}
                  size="sm"
                  type="button"
                  variant={choice === "always" ? "default" : "outline"}
                >
                  <CheckCheck aria-hidden="true" />
                  {t("chat.approval.always")}
                </Button>
                <Button
                  aria-pressed={choice === "deny"}
                  disabled={disabled}
                  onClick={() => choose(request, "deny")}
                  size="sm"
                  type="button"
                  variant={choice === "deny" ? "destructive" : "outline"}
                >
                  <X aria-hidden="true" />
                  {t("chat.approval.deny")}
                </Button>
              </div>
            </li>
          )
        })}
      </ul>
      {single ? null : (
        <div className="flex justify-end">
          <Button
            disabled={disabled || !submission}
            onClick={() => {
              if (submission) onSubmit(submission.message, submission.decisions)
            }}
            size="sm"
            type="button"
          >
            {t("chat.approval.send")}
          </Button>
        </div>
      )}
    </section>
  )
}
