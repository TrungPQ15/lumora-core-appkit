"use client"

import { useState } from "react"
import { ThumbsDown, ThumbsUp } from "lucide-react"
import { AgentMessageFeedback } from "@trungpq15/lumora-ai-sdk"
import { Button } from "@trungpq15/lumora-core-web/components/controls"
import { useRateChatMessageMutation } from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type ChatFeedbackProps = Readonly<{
  agentId: string
  sessionId: string
  messageId: string
  initial: AgentMessageFeedback | null | undefined
}>

/**
 * Thumbs up and down for one answer (Phase 17, after Chatbot Studio). Choosing the current rating again clears it. The
 * agent's managers only see counts; the conversation stays private.
 */
export function ChatFeedback({
  agentId,
  sessionId,
  messageId,
  initial,
}: ChatFeedbackProps) {
  const { t } = useLocale()
  const [rating, setRating] = useState<AgentMessageFeedback | null>(
    initial ?? null
  )
  const [failed, setFailed] = useState(false)
  const [rate] = useRateChatMessageMutation()

  async function choose(next: AgentMessageFeedback) {
    const previous = rating
    const value = rating === next ? null : next
    setRating(value)
    setFailed(false)
    try {
      await rate({ agentId, sessionId, messageId, rating: value }).unwrap()
    } catch {
      setRating(previous)
      setFailed(true)
    }
  }

  const option = (
    value: AgentMessageFeedback,
    label: string,
    Icon: typeof ThumbsUp
  ) => {
    const pressed = rating === value
    return (
      <Button
        aria-label={label}
        aria-pressed={pressed}
        className={pressed ? "text-primary" : "text-muted-foreground"}
        data-testid={`chat-feedback-${value}`}
        onClick={() => void choose(value)}
        size="icon-sm"
        title={label}
        type="button"
        variant="ghost"
      >
        <Icon
          aria-hidden="true"
          className="size-3.5"
          fill={pressed ? "currentColor" : "none"}
        />
      </Button>
    )
  }

  return (
    <>
      {option(
        AgentMessageFeedback.Helpful,
        t("chat.feedback.helpful"),
        ThumbsUp
      )}
      {option(
        AgentMessageFeedback.NotHelpful,
        t("chat.feedback.notHelpful"),
        ThumbsDown
      )}
      {failed ? (
        <span className="self-center text-xs text-destructive" role="status">
          {t("chat.feedback.failed")}
        </span>
      ) : null}
    </>
  )
}
