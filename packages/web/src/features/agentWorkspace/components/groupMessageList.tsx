"use client"

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Ban,
  Check,
  CircleHelp,
  Copy,
  Crown,
  LoaderCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react"
import {
  activityFromRunSummary,
  AgentGroupMessageKind,
  AgentGroupMessageSender,
  type AgentGroupMember,
  type AgentGroupMessage,
  type AgentGroupRun,
} from "@trungpq15/lumora-ai-sdk"
import { Badge, Button } from "@trungpq15/lumora-core-web/components/controls"
import {
  AssistantMarkdown,
  ChatActionProposal,
  ChatActivity,
  ChatAttachmentList,
  ChatPinnedPrompt,
  type ChatAttachmentDownloads,
} from "@trungpq15/lumora-core-web/features/agentChat"
import { AgentAvatar } from "@trungpq15/lumora-core-web/shared/components/agentAvatar"
import { useSmoothText } from "@trungpq15/lumora-core-web/features/agentWorkspace/hooks/useSmoothText"
import { useThreadScroll } from "@trungpq15/lumora-core-web/features/agentWorkspace/hooks/useThreadScroll"
import {
  groupAgentNames,
  isGroupRunActive,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupMessages"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const copyFeedbackMs = 2_500

enum CopyState {
  Idle = "idle",
  Copied = "copied",
  Failed = "failed",
}

function CopyMessageButton({ content }: Readonly<{ content: string }>) {
  const { t } = useLocale()
  const [state, setState] = useState(CopyState.Idle)
  const resetRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (resetRef.current !== null) clearTimeout(resetRef.current)
    },
    []
  )

  async function copy() {
    try {
      await navigator.clipboard.writeText(content)
      setState(CopyState.Copied)
    } catch {
      setState(CopyState.Failed)
    }
    if (resetRef.current !== null) clearTimeout(resetRef.current)
    resetRef.current = setTimeout(() => {
      setState(CopyState.Idle)
      resetRef.current = null
    }, copyFeedbackMs)
  }

  const label =
    state === CopyState.Failed
      ? t("chat.copyFailed")
      : state === CopyState.Copied
        ? t("chat.copied")
        : t("chat.copy")
  return (
    <>
      <Button
        aria-label={label}
        className={
          state === CopyState.Failed
            ? "text-destructive"
            : "text-muted-foreground"
        }
        data-copy-state={state}
        data-testid="group-message-copy"
        onClick={() => void copy()}
        size="icon-sm"
        title={label}
        variant="ghost"
      >
        {state === CopyState.Copied ? (
          <Check aria-hidden="true" className="size-3.5" />
        ) : (
          <Copy aria-hidden="true" className="size-3.5" />
        )}
      </Button>
      <span aria-live="polite" className="sr-only">
        {state === CopyState.Idle ? "" : label}
      </span>
    </>
  )
}

export type GroupMessageListProps = Readonly<{
  messages: readonly AgentGroupMessage[]
  /** The open conversation: member replies load their step details through it (Phase 8). */
  conversation?: Readonly<{ groupId: string; conversationId: string }>
  members: ReadonlyMap<string, AgentGroupMember>
  /** Accessible agents, used to name members that were removed from the group after they took part. */
  knownAgents?: readonly Readonly<{ id: string; name: string }>[]
  run: AgentGroupRun | null
  canRetry: boolean
  retrying: boolean
  onRetry: () => void
  hasOlder: boolean
  olderLoading: boolean
  olderError: unknown
  onLoadOlder: () => void
  attachmentDownloads: ChatAttachmentDownloads
  empty: ReactNode
}>

/**
 * Group transcript with the direct chat's reading behaviour: follows new content until the reader scrolls up, then
 * offers "scroll to bottom"; pins the user's question being answered; shows the speaking member's reply as it grows.
 */
export function GroupMessageList(props: GroupMessageListProps) {
  const { t } = useLocale()
  const { messages, members, run, knownAgents } = props
  const agentNames = useMemo(
    () =>
      groupAgentNames(
        new Map(
          [...members].map(([agentId, member]) => [agentId, member.name])
        ),
        messages,
        knownAgents
      ),
    [knownAgents, members, messages]
  )
  const live = isGroupRunActive(run) && run?.activeAgentId ? run : null
  const liveText = useSmoothText(live?.partialContent ?? "")
  const lastErrorId = [...messages]
    .reverse()
    .find((message) => message.kind === AgentGroupMessageKind.Error)?.id
  const lastUserId = [...messages]
    .reverse()
    .find((message) => message.sender === AgentGroupMessageSender.User)?.id
  const {
    containerProps,
    contentRef,
    afterRender,
    scrollToBottom,
    showScrollToBottom,
    pinnedId,
    jumpTo,
  } = useThreadScroll({
    canLoadOlder: props.hasOlder && !props.olderLoading && !props.olderError,
    onLoadOlder: props.onLoadOlder,
  })

  useLayoutEffect(() => {
    afterRender(messages[0]?.id, lastUserId)
  }, [afterRender, lastUserId, messages, liveText, live?.activeAgentId])

  const nameOf = (message: AgentGroupMessage) =>
    message.agentName ??
    (message.agentId ? agentNames.get(message.agentId) : undefined) ??
    t("groupChat.unknownAgent")
  const targetName = (message: AgentGroupMessage) =>
    message.targetAgentId
      ? (agentNames.get(message.targetAgentId) ?? t("groupChat.unknownAgent"))
      : null

  const pinned = pinnedId
    ? messages.find((message) => message.id === pinnedId)
    : undefined

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div
        aria-busy={props.olderLoading}
        aria-label={t("groupChat.messages")}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-inset sm:px-6"
        data-testid="group-message-list"
        {...containerProps}
        role="region"
        style={{ overflowAnchor: "none", scrollbarGutter: "stable" }}
        tabIndex={0}
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-4" ref={contentRef}>
          {props.hasOlder ? (
            <div className="flex min-h-9 flex-col items-center justify-center gap-1">
              {props.olderLoading ? (
                <span
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                  role="status"
                >
                  <LoaderCircle
                    aria-hidden="true"
                    className="size-3.5 motion-safe:animate-spin"
                  />
                  {t("chat.loadingOlder")}
                </span>
              ) : (
                <>
                  {props.olderError ? (
                    <p className="text-xs text-destructive" role="alert">
                      {getApiErrorMessage(
                        props.olderError,
                        t("groupChat.olderFailed")
                      )}
                    </p>
                  ) : null}
                  <Button
                    data-testid="group-load-older"
                    onClick={props.onLoadOlder}
                    size="sm"
                    variant="ghost"
                  >
                    {t("groupChat.loadOlder")}
                  </Button>
                </>
              )}
            </div>
          ) : null}

          {messages.length === 0 && !live ? props.empty : null}

          {messages.map((message) => {
            if (message.sender === AgentGroupMessageSender.User) {
              const target = targetName(message)
              return (
                <div
                  className="flex justify-end"
                  data-sequence={message.sequence}
                  data-testid="group-message"
                  key={message.id}
                >
                  <div className="flex min-w-0 max-w-[85%] flex-col items-end gap-0.5">
                    <article
                      aria-label={t("chat.role.user")}
                      className="min-w-0 max-w-full rounded-2xl rounded-br-md bg-primary/10 px-4 py-2.5"
                      data-user-message-id={message.id}
                    >
                      {target ? (
                        <p className="mb-1 text-xs font-medium text-primary">
                          {fillMessage(t("groupChat.toAgent"), {
                            name: target,
                          })}
                        </p>
                      ) : null}
                      <p className="text-sm leading-6 break-words whitespace-pre-wrap">
                        {message.content}
                      </p>
                      {message.attachments?.length ? (
                        <ChatAttachmentList
                          attachments={message.attachments}
                          downloads={props.attachmentDownloads}
                        />
                      ) : null}
                    </article>
                    <CopyMessageButton content={message.content} />
                  </div>
                </div>
              )
            }

            if (
              message.kind === AgentGroupMessageKind.Notice ||
              (message.sender === AgentGroupMessageSender.System &&
                message.kind !== AgentGroupMessageKind.Error)
            ) {
              return (
                <p
                  className="mx-auto max-w-xl text-center text-xs text-muted-foreground"
                  data-sequence={message.sequence}
                  data-testid="group-message"
                  key={message.id}
                >
                  {message.content}
                </p>
              )
            }

            if (message.kind === AgentGroupMessageKind.Error) {
              return (
                <div
                  className="mx-auto flex max-w-xl flex-wrap items-center justify-center gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive"
                  data-sequence={message.sequence}
                  data-testid="group-message"
                  key={message.id}
                  role="alert"
                >
                  <AlertTriangle
                    aria-hidden="true"
                    className="size-3.5 shrink-0"
                  />
                  <span className="min-w-0 break-words">
                    {message.agentId ? `${nameOf(message)}: ` : ""}
                    {message.content}
                  </span>
                  {props.canRetry && message.id === lastErrorId ? (
                    <Button
                      data-testid="group-error-retry-button"
                      disabled={props.retrying}
                      onClick={props.onRetry}
                      size="xs"
                      variant="outline"
                    >
                      <RotateCcw aria-hidden="true" className="size-3" />
                      {t("groupChat.retry")}
                    </Button>
                  ) : null}
                </div>
              )
            }

            const name = nameOf(message)
            const agentId = message.agentId ?? name
            const member = message.agentId
              ? members.get(message.agentId)
              : undefined

            if (message.kind === AgentGroupMessageKind.Assignment) {
              return (
                <div
                  className="flex gap-2.5 pl-0.5"
                  data-sequence={message.sequence}
                  data-testid="group-message"
                  key={message.id}
                >
                  <AgentAvatar agentId={agentId} name={name} size="sm" />
                  <article
                    aria-label={fillMessage(t("groupChat.assignmentLabel"), {
                      from: name,
                      to: targetName(message) ?? "",
                    })}
                    className="min-w-0 max-w-xl flex-1 rounded-xl border border-dashed border-border bg-card/70 px-3 py-2 text-xs"
                  >
                    <p className="flex flex-wrap items-center gap-1 font-medium">
                      <Crown
                        aria-hidden="true"
                        className="size-3 text-warning"
                      />
                      <span>{name}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3 text-muted-foreground"
                      />
                      <span className="text-primary">
                        @{targetName(message) ?? t("groupChat.unknownAgent")}
                      </span>
                    </p>
                    <p className="mt-1 line-clamp-6 leading-5 break-words whitespace-pre-wrap text-muted-foreground">
                      {message.content}
                    </p>
                  </article>
                </div>
              )
            }

            const question = message.kind === AgentGroupMessageKind.Question
            const final = message.kind === AgentGroupMessageKind.Final
            const declined = message.kind === AgentGroupMessageKind.Declined
            const highlight = question
              ? "rounded-2xl border border-warning/40 bg-warning/5 px-4 py-3"
              : final
                ? "rounded-2xl border border-success/40 bg-success/5 px-4 py-3"
                : declined
                  ? "rounded-2xl border border-dashed border-border bg-muted/40 px-4 py-3"
                  : ""
            return (
              <div
                className="flex gap-2.5"
                data-sequence={message.sequence}
                data-testid="group-message"
                key={message.id}
              >
                <AgentAvatar agentId={agentId} name={name} className="mt-0.5" />
                <article
                  aria-label={name}
                  className={`min-w-0 flex-1 ${highlight}`}
                >
                  <div className="mb-1 flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-semibold">{name}</span>
                    <Badge
                      className="h-4 px-1.5 text-[10px]"
                      variant="secondary"
                    >
                      {t("workspace.aiLabel")}
                    </Badge>
                    {member?.isCoordinator ? (
                      <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                        <Crown
                          aria-hidden="true"
                          className="size-3 text-warning"
                        />
                        {t("groupChat.coordinator")}
                      </span>
                    ) : null}
                    {/* A member who asked a colleague directly; that colleague answers next. */}
                    {message.kind === AgentGroupMessageKind.Message &&
                    message.targetAgentId ? (
                      <span
                        className="flex items-center gap-0.5 text-[11px] font-medium text-primary"
                        data-testid="group-message-addressed"
                        title={fillMessage(t("groupChat.toAgent"), {
                          name: targetName(message) ?? "",
                        })}
                      >
                        <ArrowRight aria-hidden="true" className="size-3" />@
                        {targetName(message)}
                      </span>
                    ) : null}
                    {question ? (
                      <span className="flex items-center gap-1 text-[11px] font-medium text-warning">
                        <CircleHelp aria-hidden="true" className="size-3" />
                        {t("groupChat.kind.question")}
                      </span>
                    ) : null}
                    {final ? (
                      <span className="flex items-center gap-1 text-[11px] font-medium text-success">
                        <Sparkles aria-hidden="true" className="size-3" />
                        {t("groupChat.kind.final")}
                      </span>
                    ) : null}
                    {declined ? (
                      <span
                        className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground"
                        data-testid="group-declined-badge"
                      >
                        <Ban aria-hidden="true" className="size-3" />
                        {t("groupChat.kind.declined")}
                      </span>
                    ) : null}
                  </div>
                  {/* Replies made with LumoraOntology functions show their steps (details load through the conversation) and sources. */}
                  {message.run && message.agentId ? (
                    <ChatActivity
                      activity={activityFromRunSummary(
                        message.run,
                        message.citations ?? undefined
                      )}
                      agentId={message.agentId}
                      className="mb-2"
                      group={props.conversation}
                      sessionId={null}
                    />
                  ) : null}
                  {declined ? (
                    <p className="text-sm leading-6 break-words whitespace-pre-wrap text-muted-foreground">
                      {message.content}
                    </p>
                  ) : (
                    <AssistantMarkdown
                      citationLabel={t("chat.citation.source")}
                      citations={message.citations ?? undefined}
                      consultedLabel={t("chat.citation.consulted")}
                      content={message.content}
                      openObjectLabel={t("chat.citation.openObject")}
                      openPageLabel={t("chat.citation.openPage")}
                      webSourcesLabel={t("chat.citation.web")}
                    />
                  )}
                  {/* Actions a member proposed: the person confirms or rejects each here, as in direct chat. */}
                  {(message.proposals ?? []).map((proposal) => (
                    <div className="mt-2" key={proposal.id}>
                      <ChatActionProposal proposal={proposal} />
                    </div>
                  ))}
                  <div className="mt-1 flex gap-0.5">
                    <CopyMessageButton content={message.content} />
                  </div>
                </article>
              </div>
            )
          })}

          {live
            ? (() => {
                const member = live.activeAgentId
                  ? members.get(live.activeAgentId)
                  : undefined
                const name = member?.name ?? t("groupChat.unknownAgent")
                return (
                  <div className="flex gap-2.5" data-testid="group-typing">
                    <AgentAvatar
                      agentId={live.activeAgentId ?? name}
                      name={name}
                      className="mt-0.5"
                    />
                    <article
                      aria-label={fillMessage(t("groupChat.typing"), {
                        agent: name,
                      })}
                      className="min-w-0 flex-1"
                    >
                      <div className="mb-1 flex items-center gap-1.5">
                        <span className="text-xs font-semibold">{name}</span>
                        <Badge
                          className="h-4 px-1.5 text-[10px]"
                          variant="secondary"
                        >
                          {t("workspace.aiLabel")}
                        </Badge>
                        {member?.isCoordinator ? (
                          <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                            <Crown
                              aria-hidden="true"
                              className="size-3 text-warning"
                            />
                            {t("groupChat.coordinator")}
                          </span>
                        ) : null}
                      </div>
                      {liveText ? (
                        <>
                          <AssistantMarkdown content={liveText} />
                          <span
                            aria-hidden="true"
                            className="mt-1 inline-block h-4 w-1.5 rounded-sm bg-primary motion-safe:animate-pulse"
                          />
                        </>
                      ) : (
                        <div
                          className="flex items-center gap-3 py-1 text-sm text-muted-foreground"
                          data-testid="group-thinking"
                        >
                          <span>{t("chat.thinking")}</span>
                          <span aria-hidden="true" className="flex gap-1">
                            {[0, 150, 300].map((delay) => (
                              <span
                                className="size-1.5 rounded-full bg-primary/70 motion-safe:animate-bounce"
                                key={delay}
                                style={{ animationDelay: `${delay}ms` }}
                              />
                            ))}
                          </span>
                        </div>
                      )}
                    </article>
                  </div>
                )
              })()
            : null}
        </div>
      </div>
      {pinned?.content.trim() ? (
        <ChatPinnedPrompt
          label={t("chat.jumpToMessage")}
          onSelect={() => jumpTo(pinned.id)}
          text={pinned.content.trim()}
        />
      ) : null}
      {showScrollToBottom ? (
        <Button
          aria-label={t("chat.scrollToBottom")}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border bg-card shadow-md hover:bg-accent"
          data-testid="group-scroll-to-bottom"
          onClick={scrollToBottom}
          size="icon"
          title={t("chat.scrollToBottom")}
          variant="outline"
        >
          <ArrowDown aria-hidden="true" className="size-4" />
        </Button>
      ) : null}
    </div>
  )
}
