"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import { Crown } from "lucide-react"
import {
  ChatAttachmentComposer,
  ChatAttachmentPicker,
  ChatComposer,
  ChatComposerActions,
  ChatComposerDisclaimer,
  ChatComposerFooter,
  ChatComposerForm,
  ChatComposerInput,
  ChatComposerSend,
  ChatComposerStop,
  ChatComposerTools,
  MAX_CHAT_ATTACHMENTS,
} from "@trungpq15/lumora-core-web/features/agentChat"
import { AgentAvatar } from "@trungpq15/lumora-core-web/shared/components/agentAvatar"
import { useGroupAttachments } from "@trungpq15/lumora-core-web/features/agentWorkspace/hooks/useGroupAttachments"
import {
  filterMentionCandidates,
  findMentionQuery,
  insertMention,
  resolveMentionTarget,
  type MentionCandidate,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupMentions"
import {
  getApiErrorMessage,
  normalizeApiError,
} from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useRefreshUsage } from "@trungpq15/lumora-core-web/features/billing/hooks/useUsageStatus"
import { USAGE_LIMIT_REACHED } from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

export const groupMessageMaxLength = 10_000

export function GroupComposer({
  groupId,
  conversationId,
  members,
  archived,
  disabled,
  sending,
  runActive,
  stopping,
  onSend,
  onStop,
}: Readonly<{
  groupId: string
  conversationId: string | null
  members: readonly MentionCandidate[]
  /** Archived conversations cannot receive messages; only this case explains why the composer is disabled. */
  archived: boolean
  disabled: boolean
  sending: boolean
  /** While the group works, an empty composer offers Stop (as in the direct chat); typing a message offers Send. */
  runActive: boolean
  stopping: boolean
  onSend: (
    message: string,
    targetAgentId: string | undefined,
    attachmentIds: readonly string[]
  ) => Promise<void>
  onStop: () => void
}>) {
  const { t } = useLocale()
  const listboxId = useId()
  const attachmentInputId = useId()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [draft, setDraft] = useState("")
  const [caret, setCaret] = useState(0)
  const [picked, setPicked] = useState<readonly MentionCandidate[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [dismissedAt, setDismissedAt] = useState<number | null>(null)
  const [error, setError] = useState("")
  const refreshUsage = useRefreshUsage()
  const attachments = useGroupAttachments(groupId, conversationId, setError)
  // Picking, dropping and pasting files share one condition.
  const attachmentsBlocked =
    disabled ||
    sending ||
    attachments.busy ||
    attachments.items.length >= MAX_CHAT_ATTACHMENTS

  const mention = findMentionQuery(draft, caret)
  const candidates = mention
    ? filterMentionCandidates(members, mention.query)
    : []
  const pickerOpen =
    Boolean(mention) &&
    mention?.start !== dismissedAt &&
    candidates.length > 0 &&
    !disabled
  const activeCandidate = pickerOpen
    ? candidates[Math.min(activeIndex, candidates.length - 1)]
    : undefined
  const optionId = (agentId: string) => `${listboxId}-${agentId}`

  function syncCaret() {
    const element = textareaRef.current
    if (element) setCaret(element.selectionStart ?? element.value.length)
  }

  function pick(candidate: MentionCandidate) {
    if (!mention) return
    const next = insertMention(draft, mention, caret, candidate.name)
    setDraft(next.text)
    setCaret(next.caret)
    setActiveIndex(0)
    setPicked((current) => [
      ...current.filter((item) => item.agentId !== candidate.agentId),
      candidate,
    ])
    requestAnimationFrame(() => {
      const element = textareaRef.current
      element?.focus()
      element?.setSelectionRange(next.caret, next.caret)
    })
  }

  async function submit() {
    const message = draft.trim()
    if (!message || sending || disabled || attachments.busy) return
    setError("")
    try {
      await onSend(
        message,
        resolveMentionTarget(message, picked),
        attachments.items.map((item) => item.id)
      )
      attachments.sent()
      setDraft("")
      setCaret(0)
      setPicked([])
      setDismissedAt(null)
    } catch (failure: unknown) {
      // The usage notice above the composer explains a reached limit with its reset time.
      setError(
        normalizeApiError(failure).errorCode === USAGE_LIMIT_REACHED
          ? ""
          : getApiErrorMessage(failure, t("groupChat.sendFailed"))
      )
    } finally {
      refreshUsage()
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.nativeEvent.isComposing) return
    if (pickerOpen && activeCandidate) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault()
        const step = event.key === "ArrowDown" ? 1 : -1
        setActiveIndex(
          (current) =>
            (Math.min(current, candidates.length - 1) +
              step +
              candidates.length) %
            candidates.length
        )
        return
      }
      if (event.key === "Enter" || event.key === "Tab") {
        event.preventDefault()
        pick(activeCandidate)
        return
      }
      if (event.key === "Escape") {
        event.preventDefault()
        setDismissedAt(mention?.start ?? null)
        return
      }
    }
  }

  return (
    <ChatComposer>
      {archived ? (
        <p className="text-sm text-muted-foreground">
          {t("groupChat.archivedNotice")}
        </p>
      ) : null}
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <ChatComposerForm
        filesDisabled={attachmentsBlocked}
        label={t("groupChat.composer")}
        onFiles={(files) => void attachments.add(files)}
        onSubmit={() => void submit()}
      >
        {pickerOpen ? (
          <div
            aria-label={t("groupChat.mentionPicker")}
            className="absolute bottom-full left-2 z-20 mb-2 max-h-60 w-[min(18rem,calc(100%-1rem))] overflow-y-auto rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
            data-testid="mention-picker"
            id={listboxId}
            role="listbox"
          >
            {candidates.map((candidate) => {
              const selected = candidate.agentId === activeCandidate?.agentId
              return (
                <div
                  aria-selected={selected}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm ${selected ? "bg-accent text-accent-foreground" : "hover:bg-muted"}`}
                  data-agent-id={candidate.agentId}
                  data-testid="mention-option"
                  id={optionId(candidate.agentId)}
                  key={candidate.agentId}
                  onClick={() => pick(candidate)}
                  onMouseDown={(event) => event.preventDefault()}
                  role="option"
                >
                  <AgentAvatar
                    agentId={candidate.agentId}
                    name={candidate.name}
                    size="sm"
                  />
                  <span className="min-w-0 flex-1 truncate">
                    {candidate.name}
                  </span>
                  {candidate.isCoordinator ? (
                    <Crown
                      aria-label={t("groupChat.coordinator")}
                      className="size-3.5 shrink-0 text-warning"
                    />
                  ) : null}
                </div>
              )
            })}
          </div>
        ) : null}
        <ChatAttachmentComposer
          attachments={attachments.items}
          disabled={disabled || sending}
          onRemove={(id) => void attachments.discard(id)}
          progress={attachments.progress}
        />
        <ChatComposerInput
          aria-activedescendant={
            activeCandidate ? optionId(activeCandidate.agentId) : undefined
          }
          aria-autocomplete="list"
          aria-controls={pickerOpen ? listboxId : undefined}
          aria-label={t("groupChat.placeholder")}
          data-testid="group-composer"
          disabled={disabled}
          maxLength={groupMessageMaxLength}
          onChange={(event) => {
            const value = event.target.value
            const position = event.target.selectionStart ?? value.length
            // Escape only dismisses the mention being typed; a new "@" (even at the same index) reopens the picker.
            if (
              dismissedAt !== null &&
              findMentionQuery(value, position)?.start !== dismissedAt
            )
              setDismissedAt(null)
            setDraft(value)
            setCaret(position)
            setActiveIndex(0)
          }}
          onClick={syncCaret}
          onKeyDown={onKeyDown}
          onKeyUp={(event) => {
            if (
              !["ArrowDown", "ArrowUp", "Enter", "Tab", "Escape"].includes(
                event.key
              )
            )
              syncCaret()
          }}
          placeholder={t("groupChat.placeholder")}
          readOnly={sending}
          ref={textareaRef}
          value={draft}
        />
        <ChatComposerFooter>
          <ChatComposerTools>
            <ChatAttachmentPicker
              disabled={attachmentsBlocked}
              id={attachmentInputId}
              onAdd={(files) => void attachments.add(files)}
            />
          </ChatComposerTools>
          <ChatComposerActions>
            {runActive && !draft.trim() && !sending ? (
              <ChatComposerStop disabled={stopping} onStop={onStop} />
            ) : (
              <ChatComposerSend
                disabled={
                  sending || disabled || attachments.busy || !draft.trim()
                }
                label={t("groupChat.send")}
                pending={sending}
                testId="group-send-button"
              />
            )}
          </ChatComposerActions>
        </ChatComposerFooter>
      </ChatComposerForm>
      {draft.length > groupMessageMaxLength * 0.9 ? (
        <p className="text-right text-[11px] text-muted-foreground">
          {fillMessage(t("groupChat.characterCount"), {
            count: draft.length,
            max: groupMessageMaxLength,
          })}
        </p>
      ) : null}
      <ChatComposerDisclaimer />
    </ChatComposer>
  )
}
