"use client"

import {
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type UIEvent,
} from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {
  ArrowDown,
  Bot,
  Check,
  Copy,
  LoaderCircle,
  MessageCircleQuestion,
  Plus,
  Sparkles,
} from "lucide-react"
import { AssistantMarkdown } from "@trungpq15/lumora-core-web/features/agentChat/components/assistantMarkdown"
import {
  embeddedImageNames,
  filesByMessage,
} from "@trungpq15/lumora-core-web/features/agentChat/model/generatedFileLinks"
import { shownSteps } from "@trungpq15/lumora-core-web/features/agentChat/model/activityDisplay"
import { ChatMemoryButton } from "@trungpq15/lumora-core-web/features/agentChat/components/chatMemoryDialog"
import { ChatActionProposal } from "@trungpq15/lumora-core-web/features/agentChat/components/chatActionProposal"
import { ChatAttachmentKnowledge } from "@trungpq15/lumora-core-web/features/agentChat/components/chatAttachmentKnowledge"
import { ChatPinnedPrompt } from "@trungpq15/lumora-core-web/features/agentChat/components/chatPinnedPrompt"
import { pinnedPromptId } from "@trungpq15/lumora-core-web/features/agentChat/model/pinnedPrompt"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { ChatActivity } from "@trungpq15/lumora-core-web/features/agentChat/components/chatActivity"
import { ChatSessionSwitcher } from "@trungpq15/lumora-core-web/features/agentChat/components/chatSessionSwitcher"
import { ChatThreadActions } from "@trungpq15/lumora-core-web/features/agentChat/components/chatThreadActions"
import {
  ChatMessagePlugins,
  ChatPickedPlugins,
  ChatPluginPicker,
} from "@trungpq15/lumora-core-web/features/agentChat/components/chatPluginPicker"
import {
  ChatComposer,
  ChatComposerActions,
  ChatComposerDisclaimer,
  ChatComposerFooter,
  ChatComposerForm,
  ChatComposerInput,
  ChatComposerSend,
  ChatComposerStop,
  ChatComposerTools,
} from "@trungpq15/lumora-core-web/features/agentChat/components/chatComposer"
import {
  ChatVoiceButton,
  ChatVoicePanel,
} from "@trungpq15/lumora-core-web/features/agentChat/components/chatVoiceControls"
import { useVoiceConversation } from "@trungpq15/lumora-core-web/features/agentChat/hooks/useVoiceConversation"
import {
  threadIdFromPath,
  useConversationIdentity,
} from "@trungpq15/lumora-core-web/features/agentChat/hooks/useConversationIdentity"
import {
  ChatAttachmentComposer,
  ChatAttachmentPicker,
  ChatMessageAttachments,
  useChatAttachments,
  useChatFileDownload,
  useChatImageRenderer,
} from "@trungpq15/lumora-core-web/features/agentChat/components/chatAttachments"
import { MAX_CHAT_ATTACHMENTS } from "@trungpq15/lumora-core-web/features/agentChat/model/chatAttachmentUpload"
import {
  ChatSessionInputs,
  ChatSessionInputsSummary,
  missingRequiredInput,
} from "@trungpq15/lumora-core-web/features/agentChat/components/chatSessionInputs"
import { ChatQuestionForm } from "@trungpq15/lumora-core-web/features/agentChat/components/chatQuestionForm"
import { ChatApprovalCard } from "@trungpq15/lumora-core-web/features/agentChat/components/chatApprovalCard"
import { localizeApprovalNote } from "@trungpq15/lumora-core-web/features/agentChat/model/toolApproval"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { ChatFeedback } from "@trungpq15/lumora-core-web/features/agentChat/components/chatFeedback"
import {
  ChatSessionOutput,
  ChatSessionStateNotice,
  ChatVersionNotice,
} from "@trungpq15/lumora-core-web/features/agentChat/components/chatSessionState"
import { inputValuesFromText } from "@trungpq15/lumora-core-web/features/agentManagement/components/agentSessionPreview"
import {
  Button,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  subscribeToAgentChatStream,
  useGetAgentVoiceAvailabilityQuery,
  useLazyListChatMessagesQuery,
  useListChatAgentsQuery,
  useListChatMessagesQuery,
  useListChatModelsQuery,
  useListChatPluginsQuery,
  useStreamAgentChatMessageMutation,
  useGetChatSessionQuery,
  useUseLatestChatSessionVersionMutation,
} from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"
import {
  AgentChatMessageRole,
  type AgentChatMessage,
} from "@trungpq15/lumora-core-web/features/agentChat/model/agentChatContracts"
import {
  activityFromRunSummary,
  AgentChatMessageKind,
  AgentChatSessionStatus,
  AgentSessionState,
  OntologyActionProposalStatus,
  createAgentActivity,
  reduceAgentActivity,
  type ActionProposal,
  type AgentActivity,
  type AgentPendingQuestion,
  type AgentToolApprovalDecision,
  type AgentToolApprovalRequest,
  type AgentChatStreamEvent,
  type AgentListItemResponse,
  type AgentChatPlugin,
} from "@trungpq15/lumora-ai-sdk"
import { AgentStatus } from "@trungpq15/lumora-core-web/features/agentManagement"
import {
  getApiErrorMessage,
  normalizeApiError,
} from "@trungpq15/lumora-core-web/shared/api/apiError"
import { ChatUsageNotice } from "@trungpq15/lumora-core-web/features/billing/components/chatUsageNotice"
import { useRefreshUsage } from "@trungpq15/lumora-core-web/features/billing/hooks/useUsageStatus"
import { USAGE_LIMIT_REACHED } from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { AgentAvatar } from "@trungpq15/lumora-core-web/shared/components/agentAvatar"
import {
  readStoredValue,
  writeStoredValue,
} from "@trungpq15/lumora-core-web/shared/hooks/usePersistentState"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function AgentChatPage({
  initialSessionId = null,
  mode = "page",
  active = true,
  popupStorageKey,
  leading = null,
}: {
  initialSessionId?: string | null
  mode?: "page" | "popup"
  active?: boolean
  /** Per-user key under which the popup remembers its agent and open conversation. */
  popupStorageKey?: string
  /** Rendered before the agent name in the page header, e.g. the workspace's narrow-screen Back link. */
  leading?: ReactNode
}) {
  const { t } = useLocale()
  const searchParams = useSearchParams()
  const agentsQuery = useListChatAgentsQuery()
  const agents = (agentsQuery.data ?? []).filter(
    (agent) =>
      agent.status === AgentStatus.Ready ||
      agent.status === AgentStatus.Published
  )
  // The popup restores the conversation it showed last, so leaving and coming back keeps the thread.
  const [popup, setPopup] = useState(() => {
    const saved = popupStorageKey
      ? readPopupChat(popupStorageKey)
      : emptyPopupChat
    return {
      agentId: saved.agentId,
      sessionId: saved.agentId ? (saved.sessions[saved.agentId] ?? null) : null,
    }
  })
  const savePopup = (update: (saved: PopupChat) => PopupChat) => {
    if (popupStorageKey)
      writeStoredValue(popupStorageKey, update(readPopupChat(popupStorageKey)))
  }
  const selectPopupAgent = (nextAgentId: string) => {
    const saved = popupStorageKey
      ? readPopupChat(popupStorageKey)
      : emptyPopupChat
    savePopup((current) => ({ ...current, agentId: nextAgentId }))
    setPopup({
      agentId: nextAgentId,
      sessionId: saved.sessions[nextAgentId] ?? null,
    })
  }
  const requestedAgentId =
    mode === "popup" ? popup.agentId : searchParams.get("agentId")
  const agentId =
    agents.find((agent) => agent.id === requestedAgentId)?.id ??
    (requestedAgentId && mode === "page" ? "" : (agents[0]?.id ?? ""))
  const pathname = usePathname()
  // A page conversation follows its address, also after a new one has taken over its thread's address.
  const sessionId =
    mode === "popup"
      ? popup.agentId === agentId
        ? popup.sessionId
        : null
      : (initialSessionId ?? threadIdFromPath(pathname))
  const conversation = useConversationIdentity(sessionId)

  // Before a conversation can render, keep the header's leading control (Back on narrow screens) reachable.
  const withLeading = (content: ReactNode) =>
    leading ? (
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="px-2 pt-2">{leading}</div>
        {content}
      </div>
    ) : (
      content
    )
  if (agentsQuery.isLoading)
    return withLeading(
      <p className="p-4" role="status">
        {t("chat.loadingAgents")}
      </p>
    )
  if (agentsQuery.isError)
    return withLeading(
      <div role="alert" className="space-y-3 p-4 text-destructive">
        <p>{getApiErrorMessage(agentsQuery.error, t("chat.loadFailed"))}</p>
        <Button onClick={() => void agentsQuery.refetch()} variant="outline">
          {t("chat.retry")}
        </Button>
      </div>
    )
  if (!agentId)
    return withLeading(
      <p className="p-4" role="status">
        {t("chat.noReadyAgents")}
      </p>
    )

  const forgetPopupSession = () => {
    savePopup((current) => ({
      ...current,
      sessions: Object.fromEntries(
        Object.entries(current.sessions).filter(([key]) => key !== agentId)
      ),
    }))
    setPopup({ agentId, sessionId: null })
  }
  return (
    <ChatConversation
      active={active}
      agentId={agentId}
      agents={agents}
      initialModelId={
        mode === "popup" ? "" : (searchParams.get("modelId") ?? "")
      }
      initialSessionId={conversation.openedSessionId}
      key={`${agentId}:${conversation.revision}`}
      leading={leading}
      mode={mode}
      onAgentChange={selectPopupAgent}
      onSessionCreated={conversation.keepFor}
      onPopupNewChat={forgetPopupSession}
      onPopupSession={(id) =>
        savePopup((current) => ({
          agentId,
          sessions: { ...current.sessions, [agentId]: id },
        }))
      }
    />
  )
}

// Decisions the agent continues from; an expired or cancelled proposal was never decided by the person.
const continuableStatuses: ReadonlySet<OntologyActionProposalStatus> = new Set([
  OntologyActionProposalStatus.Applied,
  OntologyActionProposalStatus.Rejected,
  OntologyActionProposalStatus.Failed,
])

type PopupChat = { agentId: string; sessions: Record<string, string> }
const emptyPopupChat: PopupChat = { agentId: "", sessions: {} }
function readPopupChat(key: string): PopupChat {
  const value = readStoredValue(key)
  if (!value || typeof value !== "object") return emptyPopupChat
  const { agentId, sessions } = value as Partial<PopupChat>
  return {
    agentId: typeof agentId === "string" ? agentId : "",
    sessions:
      sessions && typeof sessions === "object"
        ? Object.fromEntries(
            Object.entries(sessions).filter(
              (entry): entry is [string, string] => typeof entry[1] === "string"
            )
          )
        : {},
  }
}

function ChatConversation({
  active,
  agentId,
  agents,
  initialModelId,
  initialSessionId,
  leading,
  mode,
  onAgentChange,
  onPopupNewChat,
  onPopupSession,
  onSessionCreated,
}: {
  active: boolean
  agentId: string
  agents: AgentListItemResponse[]
  initialModelId: string
  initialSessionId: string | null
  leading: ReactNode
  mode: "page" | "popup"
  onAgentChange: (agentId: string) => void
  onPopupNewChat: () => void
  onPopupSession: (sessionId: string) => void
  onSessionCreated: (sessionId: string) => void
}) {
  // Promoting a chat file to knowledge also needs access to this agent; the server checks that.
  const session = useAuthSession()
  const canManageKnowledge = hasPermission(
    session,
    PermissionCode.AgentManageKnowledge
  )
  const mayUpdateAgents = hasPermission(session, PermissionCode.AgentUpdate)
  const { t } = useLocale()
  const router = useRouter()
  const agentSelectId = useId()
  const modelSelectId = useId()
  const attachmentInputId = useId()
  // Set once a new conversation has taken over its thread's address. Its messages are already on screen, so only the
  // session is read; the history query stays tied to the session the view opened with.
  const [createdSessionId, setCreatedSessionId] = useState<string | null>(null)
  const savedSessionId = initialSessionId ?? createdSessionId
  const sessionQuery = useGetChatSessionQuery(
    { agentId, sessionId: savedSessionId ?? "" },
    { skip: !savedSessionId }
  )
  const modelsQuery = useListChatModelsQuery(agentId)
  // Voice is offered only where it works: a voice model is set up and the agent asks for no inputs first.
  const voiceAvailable =
    useGetAgentVoiceAvailabilityQuery(agentId, { skip: !agentId }).data
      ?.available === true
  // 2026-11-27: the agent's plugins for the "@" picker, and the ones picked for the next message.
  const pluginsQuery = useListChatPluginsQuery({
    agentId,
    sessionId: savedSessionId ?? undefined,
  })
  const chatPlugins = pluginsQuery.data ?? []
  const [pickedPlugins, setPickedPlugins] = useState<AgentChatPlugin[]>([])
  const [pluginMenuOpen, setPluginMenuOpen] = useState(false)
  const [pickedFor, setPickedFor] = useState(agentId)
  if (pickedFor !== agentId) {
    setPickedFor(agentId)
    setPickedPlugins([])
  }
  const togglePlugin = (plugin: AgentChatPlugin) =>
    setPickedPlugins((current) =>
      current.some((item) => item.connectorId === plugin.connectorId)
        ? current.filter((item) => item.connectorId !== plugin.connectorId)
        : [...current, plugin]
    )
  const [selectedModelId, setSelectedModelId] = useState(initialModelId)
  const models = modelsQuery.currentData ?? []
  const preferredModelId =
    selectedModelId || sessionQuery.currentData?.aiModelDeploymentId
  const modelId =
    models.find((model) => model.aiModelDeploymentId === preferredModelId)
      ?.aiModelDeploymentId ??
    models.find((model) => model.isDefault)?.aiModelDeploymentId ??
    models[0]?.aiModelDeploymentId ??
    ""
  const historyQuery = useListChatMessagesQuery(
    { agentId, sessionId: initialSessionId ?? "" },
    { skip: !initialSessionId, refetchOnMountOrArgChange: true }
  )
  const [loadOlder, olderState] = useLazyListChatMessagesQuery()
  const [olderMessages, setOlderMessages] = useState<AgentChatMessage[]>([])
  const [olderCursor, setOlderCursor] = useState<string | null | undefined>()
  const nextMessageCursor =
    olderCursor === undefined
      ? historyQuery.currentData?.nextCursor
      : olderCursor
  const [streamMessage] = useStreamAgentChatMessageMutation()
  const requestRef = useRef<ReturnType<typeof streamMessage> | null>(null)
  const unsubscribeRef = useRef<(() => void) | null>(null)
  const cancelledRef = useRef(false)
  const mountedRef = useRef(true)
  const scrollRef = useRef<HTMLDivElement>(null)
  const messageContentRef = useRef<HTMLDivElement>(null)
  const followRef = useRef(true)
  const scrollIntentRef = useRef(false)
  const touchYRef = useRef<number | null>(null)
  const lastScrollTopRef = useRef(0)
  const followFrameRef = useRef<number | null>(null)
  const streamFrameRef = useRef<number | null>(null)
  const olderRequestRef = useRef<ReturnType<typeof loadOlder> | null>(null)
  const olderAttemptRef = useRef<string | null>(null)
  const prependAnchorRef = useRef<{ height: number; top: number } | null>(null)
  const [olderError, setOlderError] = useState("")
  const [showScrollToBottom, setShowScrollToBottom] = useState(false)
  const [pinnedId, setPinnedId] = useState<string | null>(null)
  const [sessionId, setSessionId] = useState(initialSessionId)
  const [voiceSessionId, setVoiceSessionId] = useState<string | null>(null)
  const [messages, setMessages] = useState<AgentChatMessage[]>([])
  const [streamText, setStreamText] = useState("")
  // Activity of the reply being streamed, and of replies finished in this view (history carries its own).
  const [streamActivity, setStreamActivity] = useState<AgentActivity | null>(
    null
  )
  const [streamProposals, setStreamProposals] = useState<ActionProposal[]>([])
  const [liveActivities, setLiveActivities] = useState<
    Readonly<Record<string, AgentActivity>>
  >({})
  const [isStreaming, setIsStreaming] = useState(false)
  const [draft, setDraft] = useState("")
  const [notice, setNotice] = useState("")
  const refreshUsage = useRefreshUsage()
  const [copiedId, setCopiedId] = useState("")
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const attachments = useChatAttachments(agentId, sessionId, setNotice)
  const openFile = useChatFileDownload(agentId)
  const renderImage = useChatImageRenderer(agentId)
  const archived =
    sessionQuery.currentData?.status === AgentChatSessionStatus.Archived
  const selectedAgent = agents.find((agent) => agent.id === agentId)
  const canEditAgent =
    mayUpdateAgents || Boolean(selectedAgent?.access?.canManage)
  // Phase 16: a new conversation with an agent that has inputs asks for them; they go with the first message.
  const [sessionInputText, setSessionInputText] = useState<
    Record<string, string>
  >({})
  const newSessionInputs = !sessionId
    ? (selectedAgent?.sessionInputs ?? [])
    : []
  const inputsMissing = missingRequiredInput(newSessionInputs, sessionInputText)
  // Phase 17: example prompts the agent offers an empty, new conversation.
  const starterPrompts = !sessionId ? (selectedAgent?.starterPrompts ?? []) : []
  const historyBlocked =
    archived ||
    Boolean(
      initialSessionId &&
      (historyQuery.isFetching ||
        historyQuery.isError ||
        sessionQuery.isFetching ||
        sessionQuery.isError)
    )
  // Phase 16: the session's state and typed output; a reply in this view updates them before the session is read again.
  const [liveSession, setLiveSession] = useState<{
    state: AgentSessionState
    output?: unknown
    question?: AgentPendingQuestion
    approvals?: readonly AgentToolApprovalRequest[]
  } | null>(null)
  const sessionState =
    liveSession?.state ??
    sessionQuery.currentData?.state ??
    AgentSessionState.Idle
  const sessionOutput = liveSession?.output ?? sessionQuery.currentData?.output
  const sessionCompleted = sessionState === AgentSessionState.Completed
  // The agent's form while the session waits: it replaces the message box until the person submits it.
  const pendingQuestion =
    sessionState === AgentSessionState.WaitingForInput
      ? liveSession
        ? liveSession.question
        : (sessionQuery.currentData?.pendingQuestion ?? undefined)
      : undefined
  const questionForm = pendingQuestion?.questions.length
    ? pendingQuestion
    : null
  // Phase 19: connector calls waiting for the person; the card replaces the message box until they decide.
  const pendingApprovals =
    sessionState === AgentSessionState.WaitingForInput && !questionForm
      ? liveSession
        ? liveSession.approvals
        : (sessionQuery.currentData?.pendingApprovals ?? undefined)
      : undefined
  const approvalCard = pendingApprovals?.length ? pendingApprovals : null
  const [switchToLatestVersion, latestVersionState] =
    useUseLatestChatSessionVersionMutation()
  const sessionVersion = sessionQuery.currentData?.agentVersionNumber
  const latestVersion = selectedAgent?.latestVersionNumber
  const historyMessages = voiceSessionId
    ? []
    : [...olderMessages, ...(historyQuery.currentData?.items ?? [])]
  const visibleMessages = Array.from(
    new Map(
      [...historyMessages, ...messages].map((message) => [message.id, message])
    ).values()
  )
  // Kept between renders, so a streaming reply does not render every earlier answer again.
  const olderItems = historyQuery.currentData?.items
  const replyFiles = useMemo(
    () =>
      filesByMessage(
        Array.from(
          new Map(
            [
              ...(voiceSessionId
                ? []
                : [...olderMessages, ...(olderItems ?? [])]),
              ...messages,
            ].map((message) => [message.id, message])
          ).values()
        )
      ),
    [messages, olderItems, olderMessages, voiceSessionId]
  )
  const onVoiceSession = (newSessionId: string) => {
    setVoiceSessionId(newSessionId)
    setSessionId(newSessionId)
    setMessages([])
    setStreamText("")
  }
  const onVoiceTranscript = (role: "user" | "assistant", text: string) => {
    setMessages((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        role:
          role === "user"
            ? AgentChatMessageRole.User
            : AgentChatMessageRole.Assistant,
        kind: AgentChatMessageKind.Message,
        content: text,
        createdAt: new Date().toISOString(),
      },
    ])
  }
  const voice = useVoiceConversation(agentId, onVoiceSession, onVoiceTranscript)
  // Picking, dropping and pasting files share one condition.
  const attachmentsBlocked =
    sessionCompleted ||
    voice.active ||
    isStreaming ||
    historyBlocked ||
    attachments.busy ||
    attachments.items.length >= MAX_CHAT_ATTACHMENTS

  const rememberPopupSession = useEffectEvent((id: string) =>
    onPopupSession(id)
  )
  useEffect(() => {
    if (mode === "popup" && sessionId) rememberPopupSession(sessionId)
  }, [mode, sessionId])
  // A remembered popup thread that was deleted or archived elsewhere is dropped so the popup can chat again.
  const sessionGone =
    mode === "popup" &&
    Boolean(initialSessionId) &&
    (archived ||
      (sessionQuery.isError &&
        (sessionQuery.error as { status?: unknown } | undefined)?.status ===
          404))
  const forgetPopupLatest = useEffectEvent(onPopupNewChat)
  useEffect(() => {
    if (sessionGone) forgetPopupLatest()
  }, [sessionGone])

  function stopResponse() {
    cancelledRef.current = true
    requestRef.current?.abort()
  }

  function exitVoice() {
    voice.stop()
    const endedSessionId = voiceSessionId
    setVoiceSessionId(null)
    if (mode === "page" && endedSessionId) {
      router.replace(
        `/c/${endedSessionId}?agentId=${encodeURIComponent(agentId)}&modelId=${encodeURIComponent(modelId)}`
      )
    }
  }

  const stopVoiceLatest = useEffectEvent(voice.stop)
  useEffect(() => {
    if (!active) stopVoiceLatest()
  }, [active])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      unsubscribeRef.current?.()
      requestRef.current?.abort()
      olderRequestRef.current?.abort()
      if (followFrameRef.current !== null)
        cancelAnimationFrame(followFrameRef.current)
      if (streamFrameRef.current !== null)
        cancelAnimationFrame(streamFrameRef.current)
      followFrameRef.current = null
      streamFrameRef.current = null
      if (copyTimeoutRef.current !== null) clearTimeout(copyTimeoutRef.current)
    }
  }, [])

  function scrollToBottom() {
    const node = scrollRef.current
    if (!node) return
    followRef.current = true
    scrollIntentRef.current = false
    setShowScrollToBottom(false)
    node.scrollTop = node.scrollHeight
    lastScrollTopRef.current = node.scrollTop
  }

  function scheduleFollow() {
    if (followFrameRef.current !== null) return
    followFrameRef.current = requestAnimationFrame(() => {
      followFrameRef.current = null
      const node = scrollRef.current
      if (!node || !followRef.current) return
      node.scrollTop = node.scrollHeight
      lastScrollTopRef.current = node.scrollTop
    })
  }

  useLayoutEffect(() => {
    const node = scrollRef.current
    if (!node) return
    const anchor = prependAnchorRef.current
    if (anchor) {
      node.scrollTop = anchor.top + node.scrollHeight - anchor.height
      prependAnchorRef.current = null
      lastScrollTopRef.current = node.scrollTop
    } else if (followRef.current) {
      scheduleFollow()
    }
  }, [
    streamText,
    messages,
    olderMessages,
    historyQuery.currentData,
    isStreaming,
  ])

  useEffect(() => {
    const node = scrollRef.current
    const content = messageContentRef.current
    if (!node || !content) return
    const observer = new ResizeObserver(() => {
      if (followRef.current) scheduleFollow()
    })
    observer.observe(node)
    observer.observe(content)
    return () => observer.disconnect()
  }, [])

  function pauseFollow() {
    scrollIntentRef.current = true
    followRef.current = false
  }

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const node = event.currentTarget
    const upward =
      scrollIntentRef.current && node.scrollTop < lastScrollTopRef.current
    const downward =
      scrollIntentRef.current && node.scrollTop > lastScrollTopRef.current
    lastScrollTopRef.current = node.scrollTop
    const atBottom = node.scrollHeight - node.scrollTop - node.clientHeight <= 2
    if (atBottom && (!scrollIntentRef.current || downward)) {
      followRef.current = true
      scrollIntentRef.current = false
      setShowScrollToBottom(false)
    } else if (upward) {
      followRef.current = false
      setShowScrollToBottom(true)
    }
    if (upward && node.scrollTop < 80 && !olderError)
      void showOlderMessages(true)
    updatePinnedPrompt(node)
  }

  // The user's message whose reply is being read stays pinned at the top (like a sticky header).
  function updatePinnedPrompt(node: HTMLDivElement) {
    const prompts = Array.from(
      node.querySelectorAll<HTMLElement>("[data-user-message-id]"),
      (element) => ({
        id: element.dataset.userMessageId ?? "",
        bottom: element.getBoundingClientRect().bottom,
      })
    )
    setPinnedId(pinnedPromptId(prompts, node.getBoundingClientRect().top))
  }

  function jumpToMessage(id: string) {
    const node = scrollRef.current
    const target = node
      ? Array.from(
          node.querySelectorAll<HTMLElement>("[data-user-message-id]")
        ).find((element) => element.dataset.userMessageId === id)
      : undefined
    if (!node || !target) return
    pauseFollow()
    setShowScrollToBottom(true)
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches
    node.scrollTo({
      top:
        node.scrollTop +
        target.getBoundingClientRect().top -
        node.getBoundingClientRect().top -
        12,
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  async function showOlderMessages(automatic = false) {
    if (
      !initialSessionId ||
      !nextMessageCursor ||
      olderRequestRef.current ||
      isStreaming
    )
      return
    if (automatic && olderAttemptRef.current === nextMessageCursor) return
    olderAttemptRef.current = nextMessageCursor
    const request = loadOlder({
      agentId,
      sessionId: initialSessionId,
      cursor: nextMessageCursor,
    })
    olderRequestRef.current = request
    setOlderError("")
    followRef.current = false
    try {
      const page = await request.unwrap()
      if (!mountedRef.current) return
      const container = scrollRef.current
      if (container)
        prependAnchorRef.current = {
          height: container.scrollHeight,
          top: container.scrollTop,
        }
      setOlderMessages((current) => [...page.items, ...current])
      setOlderCursor(page.nextCursor)
    } catch (error: unknown) {
      if (mountedRef.current)
        setOlderError(getApiErrorMessage(error, t("chat.historyFailed")))
    } finally {
      olderRequestRef.current = null
    }
  }

  async function copyMessage(message: AgentChatMessage) {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopiedId(message.id)
      if (copyTimeoutRef.current !== null) clearTimeout(copyTimeoutRef.current)
      copyTimeoutRef.current = setTimeout(() => {
        setCopiedId((current) => (current === message.id ? "" : current))
        copyTimeoutRef.current = null
      }, 2500)
    } catch {
      setNotice(t("chat.copyFailed"))
    }
  }

  async function startNewChat() {
    voice.stop()
    setVoiceSessionId(null)
    if (!(await attachments.discard())) return
    followRef.current = true
    scrollIntentRef.current = false
    setShowScrollToBottom(false)
    if (initialSessionId && mode === "popup") {
      onPopupNewChat()
    } else if (savedSessionId) {
      router.push(
        `/chat?agentId=${encodeURIComponent(agentId)}&modelId=${encodeURIComponent(modelId)}`
      )
    } else {
      if (mode === "popup") onPopupNewChat()
      setSessionId(null)
      setLiveSession(null)
      setMessages([])
      setStreamText("")
      setDraft("")
      setNotice("")
    }
  }

  /** `continueAfter` (Phase 16): the person decided this proposal, so the agent continues without a typed message. */
  async function sendText(
    message: string,
    {
      fromVoice = false,
      continueAfter,
      answers,
      approvals,
    }: {
      fromVoice?: boolean
      continueAfter?: ActionProposal
      answers?: Record<string, string>
      approvals?: AgentToolApprovalDecision[]
    } = {}
  ): Promise<string | undefined> {
    if (
      (!message && !continueAfter) ||
      message.length > 10_000 ||
      !modelId ||
      isStreaming ||
      requestRef.current ||
      historyBlocked ||
      modelsQuery.isFetching ||
      (!continueAfter && attachments.busy) ||
      inputsMissing ||
      sessionCompleted
    )
      return
    const sentFiles = continueAfter ? [] : attachments.items
    const sentPlugins =
      continueAfter || answers || approvals ? [] : pickedPlugins

    setNotice("")
    setIsStreaming(true)
    setStreamText("")
    setStreamActivity(null)
    setStreamProposals([])
    cancelledRef.current = false
    followRef.current = true
    scrollIntentRef.current = false
    setShowScrollToBottom(false)
    const requestId = crypto.randomUUID()
    let assistantText = ""
    let activeSessionId = sessionId
    let started = false
    let completion:
      Extract<AgentChatStreamEvent, { type: "completed" }> | undefined
    let activity = createAgentActivity()
    let proposals: ActionProposal[] = []
    const unsubscribe = subscribeToAgentChatStream(requestId, (streamEvent) => {
      if (!mountedRef.current) return
      const nextActivity = reduceAgentActivity(activity, streamEvent)
      if (nextActivity !== activity) {
        activity = nextActivity
        setStreamActivity(nextActivity)
      }
      if (streamEvent.type === "started") {
        started = true
        if (!continueAfter) attachments.sent()
        activeSessionId = streamEvent.sessionId
        setSessionId(streamEvent.sessionId)
        const userMessageId = streamEvent.userMessageId
        if (userMessageId) {
          setMessages((current) =>
            current.map((item) =>
              item.id === `user-${requestId}`
                ? {
                    ...item,
                    id: userMessageId,
                    createdAt: streamEvent.createdAt ?? item.createdAt,
                  }
                : item
            )
          )
        }
      } else if (streamEvent.type === "delta") {
        assistantText += streamEvent.text
        if (streamFrameRef.current === null) {
          streamFrameRef.current = requestAnimationFrame(() => {
            streamFrameRef.current = null
            if (mountedRef.current) setStreamText(assistantText)
          })
        }
      } else if (streamEvent.type === "action_proposed") {
        proposals = [...proposals, streamEvent.proposal]
        setStreamProposals(proposals)
      } else if (streamEvent.type === "completed") {
        completion = streamEvent
      }
      // Other event types (for example future activity steps) never complete the reply.
    })
    unsubscribeRef.current = unsubscribe
    setMessages((current) => [
      ...current,
      {
        id: `user-${requestId}`,
        role: AgentChatMessageRole.User,
        createdAt: new Date().toISOString(),
        kind: continueAfter
          ? AgentChatMessageKind.Event
          : AgentChatMessageKind.Message,
        content: continueAfter
          ? `${continueAfter.status}: ${continueAfter.summary}`
          : message,
        aiModelDeploymentId: modelId,
        attachments: sentFiles.map(
          ({ id, fileName, contentType, sizeBytes }) => ({
            id,
            fileName,
            contentType,
            sizeBytes,
          })
        ),
        plugins: sentPlugins.map((plugin) => plugin.name),
      },
    ])
    if (!fromVoice && !continueAfter) setDraft("")
    if (sentPlugins.length) setPickedPlugins([])
    try {
      const request = streamMessage({
        agentId,
        requestId,
        sessionId,
        message,
        aiModelDeploymentId: modelId,
        attachmentIds: sentFiles.map((item) => item.id),
        ...(sentPlugins.length
          ? { pluginIds: sentPlugins.map((plugin) => plugin.connectorId) }
          : {}),
        ...(continueAfter ? { continueAfterProposalId: continueAfter.id } : {}),
        ...(answers ? { answers } : {}),
        ...(approvals ? { approvals } : {}),
        ...(newSessionInputs.length
          ? { inputs: inputValuesFromText(newSessionInputs, sessionInputText) }
          : {}),
      })
      requestRef.current = request
      await request.unwrap()
      if (!mountedRef.current) return
      if (!completion)
        throw new Error("The chat stream ended without a completion event.")
      const completedMessage = completion
      if (activity.steps.length)
        setLiveActivities((current) => ({
          ...current,
          [completedMessage.assistantMessageId]: activity,
        }))
      if (completedMessage.sessionState)
        setLiveSession({
          state: completedMessage.sessionState,
          output: completedMessage.output ?? undefined,
          question: completedMessage.question,
          approvals: completedMessage.approvals,
        })
      setMessages((current) => [
        ...current,
        {
          id: completedMessage.assistantMessageId,
          role: AgentChatMessageRole.Assistant,
          kind: completedMessage.messageKind ?? AgentChatMessageKind.Message,
          content: assistantText,
          createdAt: completedMessage.createdAt,
          aiModelDeploymentId: modelId,
          citations: [...completedMessage.citations],
          actionProposals: proposals.length ? proposals : undefined,
          attachments: completedMessage.attachments.length
            ? [...completedMessage.attachments]
            : undefined,
        },
      ])
      if (mode === "page" && !fromVoice && !savedSessionId && activeSessionId) {
        setCreatedSessionId(activeSessionId)
        onSessionCreated(activeSessionId)
        // Only the address changes: navigating to the thread route would rebuild the whole page. The state must be
        // null for the Next.js router to follow the new address.
        window.history.replaceState(
          null,
          "",
          `/c/${activeSessionId}?agentId=${encodeURIComponent(agentId)}&modelId=${encodeURIComponent(modelId)}`
        )
      }
      return assistantText
    } catch (error: unknown) {
      if (!mountedRef.current) return
      if (activity.steps.length)
        setLiveActivities((current) => ({
          ...current,
          [`partial-${requestId}`]: activity,
        }))
      if (assistantText)
        setMessages((current) => [
          ...current,
          {
            id: `partial-${requestId}`,
            role: AgentChatMessageRole.Assistant,
            kind: AgentChatMessageKind.Message,
            content: assistantText,
            createdAt: new Date().toISOString(),
          },
        ])
      const errorCode = normalizeApiError(error).errorCode
      // The usage notice above the box explains a reached limit with its reset time.
      setNotice(
        cancelledRef.current
          ? t("chat.stopped")
          : errorCode === USAGE_LIMIT_REACHED
            ? ""
            : errorCode === "CodeRunFailed"
              ? t("chat.codeRunFailed")
              : errorCode === "ModelBusy"
                ? t("chat.modelBusy")
                : getApiErrorMessage(error, t("chat.sendFailed"))
      )
      if (!started && !continueAfter && !answers && !approvals) {
        setDraft(message)
        await attachments.discard()
      }
      // A form answer or a continuation that never reached the server is not part of the conversation; the form keeps its values.
      if (!started && (continueAfter || answers || approvals))
        setMessages((current) =>
          current.filter((item) => item.id !== `user-${requestId}`)
        )
    } finally {
      // Each message spends the plan's allowance; the usage notice reads it again.
      refreshUsage()
      if (streamFrameRef.current !== null) {
        cancelAnimationFrame(streamFrameRef.current)
        streamFrameRef.current = null
      }
      unsubscribe()
      unsubscribeRef.current = null
      requestRef.current = null
      if (mountedRef.current) {
        setStreamText("")
        setStreamActivity(null)
        setStreamProposals([])
        setIsStreaming(false)
      }
    }
  }

  // A decision on a proposal in this conversation lets the agent continue from it (it never applies anything itself).
  function continueAfterDecision(proposal: ActionProposal) {
    if (
      !sessionId ||
      (proposal.sessionId && proposal.sessionId !== sessionId) ||
      !continuableStatuses.has(proposal.status)
    )
      return
    void sendText("", { continueAfter: proposal })
  }

  const voiceDisabled =
    sessionCompleted ||
    isStreaming ||
    historyBlocked ||
    attachments.busy ||
    attachments.items.length > 0

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      {mode === "page" ? (
        <header className="shrink-0 space-y-1 border-b border-border bg-card px-2 py-2 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            {leading}
            <AgentAvatar
              agentId={agentId}
              className="shrink-0"
              name={selectedAgent?.name ?? ""}
              size="sm"
            />
            <div className="min-w-0 flex-1">
              <h1
                className="truncate text-sm font-semibold"
                data-testid="chat-agent-name"
              >
                {selectedAgent?.name}
              </h1>
              {selectedAgent?.description ? (
                <p
                  className="truncate text-xs text-muted-foreground"
                  data-testid="chat-agent-role"
                  title={selectedAgent.description}
                >
                  {selectedAgent.description}
                </p>
              ) : null}
            </div>
          </div>
          <div className="flex min-w-0 items-center gap-1">
            <div className="min-w-0 flex-1">
              <ChatSessionSwitcher
                agentId={agentId}
                currentId={sessionId}
                currentTitle={
                  voiceSessionId
                    ? null
                    : (sessionQuery.currentData?.title ?? null)
                }
                titleLoading={
                  !voiceSessionId &&
                  Boolean(initialSessionId) &&
                  !sessionQuery.currentData &&
                  !sessionQuery.isError
                }
                deleteAllDisabled={attachments.items.length > 0}
                disabled={isStreaming || attachments.busy}
                onDeletedAll={() => {
                  if (sessionId)
                    router.replace(
                      `/chat?agentId=${encodeURIComponent(agentId)}`
                    )
                }}
                onSelect={async (id) => {
                  if (await attachments.discard())
                    router.push(
                      `/c/${id}?agentId=${encodeURIComponent(agentId)}`
                    )
                }}
              />
            </div>
            {sessionQuery.currentData && !voiceSessionId ? (
              <ChatThreadActions
                agentId={agentId}
                disabled={
                  isStreaming ||
                  attachments.busy ||
                  attachments.items.length > 0
                }
                onDeleted={() =>
                  router.replace(`/chat?agentId=${encodeURIComponent(agentId)}`)
                }
                session={sessionQuery.currentData}
              />
            ) : null}
            {selectedAgent?.usesMemory ? (
              <ChatMemoryButton
                agentId={agentId}
                agentName={selectedAgent.name}
                disabled={isStreaming}
              />
            ) : null}
            <Button
              aria-label={t("chat.newChat")}
              className="shrink-0"
              data-testid="chat-new-conversation"
              disabled={isStreaming || attachments.busy}
              onClick={() => void startNewChat()}
              size="sm"
              title={t("chat.newChat")}
              variant="outline"
            >
              <Plus aria-hidden="true" className="size-3.5" />
              <span className="hidden sm:inline">{t("chat.newChat")}</span>
            </Button>
          </div>
        </header>
      ) : null}

      <section
        aria-label={t("chat.title")}
        className={`flex min-h-0 min-w-0 flex-1 flex-col ${mode === "popup" ? "bg-background" : "bg-muted/30"}`}
      >
        <div className="relative flex min-h-0 flex-1 flex-col">
          <div
            aria-busy={
              isStreaming || historyQuery.isFetching || olderState.isFetching
            }
            aria-label={t("chat.messages")}
            className={`min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-inset ${mode === "popup" ? "px-4 py-4" : "px-4 py-5 sm:px-6"}`}
            onKeyDown={(event) => {
              if (["ArrowUp", "PageUp", "Home"].includes(event.key))
                pauseFollow()
            }}
            onPointerDown={pauseFollow}
            onTouchStart={(event) => {
              touchYRef.current = event.touches[0]?.clientY ?? null
            }}
            onTouchMove={(event) => {
              const y = event.touches[0]?.clientY
              if (
                y !== undefined &&
                touchYRef.current !== null &&
                y > touchYRef.current
              )
                pauseFollow()
              touchYRef.current = y ?? null
            }}
            onWheel={(event) => {
              if (event.deltaY < 0) pauseFollow()
            }}
            onScroll={handleScroll}
            ref={scrollRef}
            role="region"
            style={{
              overflowAnchor: "none",
              scrollbarWidth: "thin",
              scrollbarGutter: "stable",
            }}
            tabIndex={0}
          >
            <div
              className={`mx-auto flex max-w-3xl flex-col ${mode === "popup" ? "min-h-full gap-4" : "gap-6"}`}
              ref={messageContentRef}
            >
              {historyQuery.isFetching ? (
                <p role="status" className="text-sm text-muted-foreground">
                  {t("chat.loadingHistory")}
                </p>
              ) : null}
              {historyQuery.isError ? (
                <div role="alert" className="text-sm text-destructive">
                  <p>
                    {getApiErrorMessage(
                      historyQuery.error,
                      t("chat.historyFailed")
                    )}
                  </p>
                  <Button
                    onClick={() => void historyQuery.refetch()}
                    variant="outline"
                  >
                    {t("chat.retry")}
                  </Button>
                </div>
              ) : null}
              {nextMessageCursor ? (
                <div className="flex min-h-9 flex-col items-center justify-center gap-1">
                  {olderState.isFetching ? (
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
                      {olderError ? (
                        <p className="text-xs text-destructive" role="alert">
                          {olderError}
                        </p>
                      ) : null}
                      <Button
                        disabled={isStreaming}
                        onClick={() => void showOlderMessages()}
                        size="sm"
                        variant="ghost"
                      >
                        {t(olderError ? "chat.retry" : "chat.olderMessages")}
                      </Button>
                    </>
                  )}
                </div>
              ) : null}
              {!visibleMessages.length && !isStreaming && !historyBlocked ? (
                <div
                  className={`flex flex-col items-center text-center ${mode === "popup" ? "flex-1 justify-center px-4 py-8" : "py-16"}`}
                >
                  <span
                    className={
                      mode === "popup"
                        ? "mb-4 grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary"
                        : "mb-4 text-primary"
                    }
                  >
                    <Bot
                      aria-hidden="true"
                      className={mode === "popup" ? "size-6" : "size-8"}
                    />
                  </span>
                  <h2
                    className={
                      mode === "popup"
                        ? "text-base font-semibold tracking-tight"
                        : "text-xl font-semibold"
                    }
                  >
                    {t("chat.emptyTitle")}
                  </h2>
                  <p
                    className={`mt-2 text-sm text-muted-foreground ${mode === "popup" ? "max-w-60 leading-6" : ""}`}
                  >
                    {t("chat.emptyDescription")}
                  </p>
                  {/* Phase 17: the agent's conversation starters send the prompt as the first message. */}
                  {starterPrompts.length ? (
                    <div
                      aria-label={t("chat.starters")}
                      className="mt-5 flex w-full max-w-xl flex-wrap justify-center gap-2"
                      role="group"
                    >
                      {starterPrompts.map((prompt) => (
                        <Button
                          className="h-auto max-w-full whitespace-normal py-2 text-left"
                          data-testid="chat-starter"
                          disabled={
                            archived ||
                            voice.active ||
                            inputsMissing ||
                            !modelId ||
                            isStreaming
                          }
                          key={prompt}
                          onClick={() => void sendText(prompt)}
                          size="sm"
                          type="button"
                          variant="outline"
                        >
                          {prompt}
                        </Button>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
              {visibleMessages.map((message, index) => {
                if (message.kind === AgentChatMessageKind.Event) {
                  return (
                    <p
                      className="mx-auto max-w-[90%] rounded-full bg-muted px-3 py-1 text-center text-xs text-muted-foreground"
                      data-testid="chat-event-note"
                      key={message.id}
                      role="note"
                    >
                      {message.content}
                    </p>
                  )
                }
                const user = message.role === AgentChatMessageRole.User
                const question =
                  message.kind === AgentChatMessageKind.Clarification
                // The open question's fields are in the form below the conversation; the reply keeps only its intro.
                const formOpen =
                  question &&
                  Boolean(questionForm) &&
                  index === visibleMessages.length - 1
                const activity = user
                  ? null
                  : (liveActivities[message.id] ??
                    (message.run
                      ? activityFromRunSummary(message.run, message.citations)
                      : null))
                return (
                  <div
                    className={`flex ${user ? "justify-end" : "justify-start"}`}
                    key={message.id}
                  >
                    <article
                      aria-label={t(
                        user ? "chat.role.user" : "chat.role.assistant"
                      )}
                      data-user-message-id={user ? message.id : undefined}
                      className={`min-w-0 max-w-[90%] ${user ? "rounded-2xl bg-primary/10 px-4 py-3" : "w-full"} ${mode === "popup" ? (user ? "rounded-br-md" : "max-w-full") : ""}`}
                    >
                      <p
                        className={
                          mode === "popup" && user
                            ? "sr-only"
                            : "mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
                        }
                      >
                        {question ? (
                          <MessageCircleQuestion
                            aria-hidden="true"
                            className="size-3.5 text-primary"
                          />
                        ) : null}
                        {t(
                          user
                            ? "chat.role.user"
                            : question
                              ? "chat.session.question"
                              : "chat.role.assistant"
                        )}
                      </p>
                      {activity?.steps.length ? (
                        <ChatActivity
                          activity={activity}
                          agentId={agentId}
                          className="mb-3"
                          sessionId={sessionId}
                        />
                      ) : null}
                      {user ? (
                        <ChatMessagePlugins names={message.plugins} />
                      ) : null}
                      {user ? (
                        <p className="whitespace-pre-wrap break-words text-sm leading-7">
                          {message.content}
                        </p>
                      ) : (
                        <AssistantMarkdown
                          citationLabel={t("chat.citation.source")}
                          consultedLabel={t("chat.citation.consulted")}
                          openObjectLabel={t("chat.citation.openObject")}
                          openPageLabel={t("chat.citation.openPage")}
                          webSourcesLabel={t("chat.citation.web")}
                          citations={message.citations ?? activity?.citations}
                          content={
                            formOpen && questionForm
                              ? questionForm.question
                              : message.kind === AgentChatMessageKind.Approval
                                ? localizeApprovalNote(
                                    message.content,
                                    (tools) =>
                                      fillMessage(t("chat.approval.note"), {
                                        tools,
                                      })
                                  )
                                : message.content
                          }
                          files={replyFiles.get(message.id)}
                          onOpenFile={openFile}
                          renderImage={renderImage}
                        />
                      )}
                      {message.actionProposals?.map((proposal) => (
                        <ChatActionProposal
                          key={proposal.id}
                          onDecided={continueAfterDecision}
                          proposal={proposal}
                        />
                      ))}
                      {message.attachments?.length ? (
                        <ChatMessageAttachments
                          agentId={agentId}
                          attachments={message.attachments}
                          inlineImages={!user}
                          shownInText={
                            user
                              ? undefined
                              : embeddedImageNames(message.content)
                          }
                        />
                      ) : null}
                      {user &&
                      canManageKnowledge &&
                      message.attachments?.length ? (
                        <ChatAttachmentKnowledge
                          agentId={agentId}
                          attachments={message.attachments}
                        />
                      ) : null}
                      <div className="mt-2 flex gap-1">
                        <Button
                          aria-label={t("chat.copy")}
                          title={t("chat.copy")}
                          className="text-muted-foreground"
                          onClick={() => void copyMessage(message)}
                          size="icon-sm"
                          variant="ghost"
                        >
                          {copiedId === message.id ? (
                            <Check className="size-3.5" />
                          ) : (
                            <Copy className="size-3.5" />
                          )}
                        </Button>
                        {!user &&
                        !question &&
                        sessionId &&
                        !message.id.startsWith("partial-") ? (
                          <ChatFeedback
                            agentId={agentId}
                            initial={message.feedback}
                            key={message.id}
                            messageId={message.id}
                            sessionId={sessionId}
                          />
                        ) : null}
                      </div>
                    </article>
                  </div>
                )
              })}
              {isStreaming ? (
                <article
                  aria-label={t("chat.role.assistant")}
                  className="min-w-0"
                >
                  <p className="mb-2 text-xs font-medium text-muted-foreground">
                    {t("chat.role.assistant")}
                  </p>
                  {streamActivity?.steps.length ? (
                    <ChatActivity
                      activity={streamActivity}
                      agentId={agentId}
                      className="mb-3"
                      live
                      sessionId={sessionId}
                    />
                  ) : null}
                  {streamProposals.map((proposal) => (
                    <ChatActionProposal key={proposal.id} proposal={proposal} />
                  ))}
                  {streamText ? (
                    <>
                      <AssistantMarkdown content={streamText} />
                      <span
                        aria-hidden="true"
                        className="mt-1 inline-block h-4 w-1.5 rounded-sm bg-primary motion-safe:animate-pulse"
                      />
                    </>
                  ) : shownSteps(streamActivity?.steps ?? [], selectedAgent)
                      .length ? null : (
                    <div
                      className="flex items-center gap-3 py-2 text-sm text-muted-foreground"
                      role="status"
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
              ) : null}
              {sessionCompleted &&
              !isStreaming &&
              sessionOutput !== undefined &&
              sessionOutput !== null ? (
                <ChatSessionOutput output={sessionOutput} />
              ) : null}
            </div>
          </div>
          {(() => {
            const pinned = pinnedId
              ? visibleMessages.find((message) => message.id === pinnedId)
              : undefined
            return pinned?.content.trim() ? (
              <ChatPinnedPrompt
                label={t("chat.jumpToMessage")}
                onSelect={() => jumpToMessage(pinned.id)}
                text={pinned.content.trim()}
              />
            ) : null
          })()}
          {showScrollToBottom ? (
            <Button
              aria-label={t("chat.scrollToBottom")}
              title={t("chat.scrollToBottom")}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border bg-card shadow-md hover:bg-accent"
              onClick={scrollToBottom}
              size="icon"
              variant="outline"
            >
              <ArrowDown aria-hidden="true" className="size-4" />
            </Button>
          ) : null}
        </div>

        <ChatComposer variant={mode === "popup" ? "compact" : "page"}>
          <ChatUsageNotice />
          {notice ? (
            <p className="text-sm text-destructive" role="alert">
              {notice}
            </p>
          ) : null}
          {sessionQuery.isError ? (
            <div role="alert">
              <p className="text-sm text-destructive">
                {getApiErrorMessage(
                  sessionQuery.error,
                  t("chat.historyFailed")
                )}
              </p>
              <Button
                onClick={() => void sessionQuery.refetch()}
                size="sm"
                variant="ghost"
              >
                {t("chat.retry")}
              </Button>
            </div>
          ) : null}
          {archived ? (
            <p className="text-sm text-muted-foreground">
              {t("chat.archivedNotice")}
            </p>
          ) : null}
          {sessionId && !isStreaming && !questionForm && !approvalCard ? (
            <ChatSessionStateNotice state={sessionState} />
          ) : null}
          {approvalCard ? (
            <div className={isStreaming ? "hidden" : undefined}>
              <ChatApprovalCard
                disabled={
                  isStreaming ||
                  historyBlocked ||
                  !modelId ||
                  modelsQuery.isFetching
                }
                key={`${sessionId}:${approvalCard.map((request) => request.id).join(",")}`}
                requests={approvalCard}
                onSubmit={(message, approvals) =>
                  void sendText(message, { approvals })
                }
              />
            </div>
          ) : null}
          {/* Submitting closes the form at once; it stays mounted (hidden) while the answers are sent, so a failed send
                brings it back with what was entered. */}
          {questionForm ? (
            <div className={isStreaming ? "hidden" : undefined}>
              <ChatQuestionForm
                compact={mode === "popup"}
                disabled={
                  isStreaming ||
                  historyBlocked ||
                  !modelId ||
                  modelsQuery.isFetching
                }
                key={`${sessionId}:${questionForm.question}`}
                pending={questionForm}
                onSubmit={(message, answers) =>
                  void sendText(message, { answers })
                }
              />
            </div>
          ) : null}
          {sessionId &&
          sessionState === AgentSessionState.Idle &&
          sessionVersion &&
          latestVersion &&
          latestVersion > sessionVersion &&
          !isStreaming ? (
            <ChatVersionNotice
              busy={latestVersionState.isLoading}
              current={sessionVersion}
              latest={latestVersion}
              onUseLatest={() =>
                void switchToLatestVersion({ agentId, sessionId })
                  .unwrap()
                  .catch((error: unknown) =>
                    setNotice(
                      getApiErrorMessage(error, t("chat.session.versionFailed"))
                    )
                  )
              }
            />
          ) : null}
          {modelsQuery.isError ? (
            <div role="alert" className="text-sm text-destructive">
              <p>
                {getApiErrorMessage(modelsQuery.error, t("chat.modelsFailed"))}
              </p>
              <Button
                onClick={() => void modelsQuery.refetch()}
                size="sm"
                variant="ghost"
              >
                {t("chat.retry")}
              </Button>
            </div>
          ) : null}
          {!modelsQuery.isFetching && !modelsQuery.isError && !models.length ? (
            <p className="text-sm text-muted-foreground">
              {t("chat.noModels")}
            </p>
          ) : null}
          {newSessionInputs.length ? (
            <ChatSessionInputs
              disabled={isStreaming || historyBlocked}
              initialMessage={selectedAgent?.initialMessage}
              inputs={newSessionInputs}
              onChange={(name, value) =>
                setSessionInputText((current) => ({
                  ...current,
                  [name]: value,
                }))
              }
              onStart={(message) => void sendText(message)}
              values={sessionInputText}
            />
          ) : sessionQuery.currentData?.inputs ? (
            <ChatSessionInputsSummary
              inputs={selectedAgent?.sessionInputs ?? []}
              values={sessionQuery.currentData.inputs}
            />
          ) : null}
          {(questionForm || approvalCard) && !isStreaming ? null : (
            <>
              <ChatComposerForm
                filesDisabled={attachmentsBlocked}
                label={t("chat.placeholder")}
                onFiles={(files) => void attachments.add(files)}
                onSubmit={() => void sendText(draft.trim())}
                overlay={
                  voice.active ? (
                    <ChatVoicePanel
                      onExit={exitVoice}
                      onInterrupt={voice.controller.interrupt}
                      onMute={voice.controller.toggleMute}
                      onRetry={() => void voice.start(agentId)}
                      retryDisabled={voiceDisabled}
                      snapshot={voice}
                    />
                  ) : null
                }
              >
                <ChatAttachmentComposer
                  attachments={attachments.items}
                  disabled={isStreaming || historyBlocked}
                  onRemove={(id) => void attachments.discard(id)}
                  progress={attachments.progress}
                />
                <ChatPickedPlugins
                  disabled={isStreaming}
                  onRemove={togglePlugin}
                  plugins={pickedPlugins}
                />
                <ChatComposerInput
                  aria-label={t("chat.placeholder")}
                  disabled={archived || voice.active || sessionCompleted}
                  onChange={(event) => {
                    const value = event.target.value
                    // Typing "@" at the start or after a space opens the plugin list instead of writing it.
                    if (
                      chatPlugins.length &&
                      value.length === draft.length + 1 &&
                      value.endsWith("@") &&
                      (value.length === 1 || /\s/.test(value.at(-2) ?? ""))
                    ) {
                      setDraft(value.slice(0, -1))
                      setPluginMenuOpen(true)
                      return
                    }
                    setDraft(value)
                  }}
                  placeholder={
                    sessionState === AgentSessionState.WaitingForInput
                      ? t("chat.session.answerPlaceholder")
                      : selectedAgent?.inputPlaceholder || t("chat.placeholder")
                  }
                  value={draft}
                />
                <ChatComposerFooter>
                  <ChatComposerTools>
                    {mode === "popup" ? (
                      <div className="min-w-0 max-w-28">
                        <Label className="sr-only" htmlFor={agentSelectId}>
                          {t("chat.chooseAgent")}
                        </Label>
                        <Select
                          disabled={
                            voice.active ||
                            isStreaming ||
                            attachments.busy ||
                            attachments.items.length > 0
                          }
                          onValueChange={(value) => {
                            if (value) onAgentChange(value)
                          }}
                          value={agentId}
                        >
                          <SelectTrigger
                            aria-label={t("chat.chooseAgent")}
                            className="gap-1.5 rounded-full border-primary/10 bg-primary/10 text-xs font-medium text-primary dark:bg-primary/10 [&>svg]:size-3"
                            id={agentSelectId}
                            size="sm"
                          >
                            <Bot aria-hidden="true" className="size-3.5" />
                            <SelectValue>{selectedAgent?.name}</SelectValue>
                          </SelectTrigger>
                          <SelectContent
                            align="start"
                            alignItemWithTrigger={false}
                            side="top"
                          >
                            {agents.map((agent) => (
                              <SelectItem key={agent.id} value={agent.id}>
                                {agent.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    ) : null}
                    <div
                      className={
                        mode === "popup"
                          ? "min-w-0 max-w-28"
                          : "min-w-0 max-w-44"
                      }
                    >
                      <Label className="sr-only" htmlFor={modelSelectId}>
                        {t("chat.chooseModel")}
                      </Label>
                      <Select
                        disabled={
                          voice.active ||
                          isStreaming ||
                          !models.length ||
                          modelsQuery.isFetching
                        }
                        onValueChange={(value) => {
                          if (value) setSelectedModelId(value)
                        }}
                        value={modelId}
                      >
                        <SelectTrigger
                          aria-label={t("chat.chooseModel")}
                          className="gap-1.5 rounded-full border-border bg-transparent text-xs dark:bg-transparent [&>svg]:size-3"
                          id={modelSelectId}
                          size="sm"
                        >
                          <Sparkles
                            aria-hidden="true"
                            className="size-3.5 text-muted-foreground"
                          />
                          <SelectValue placeholder={t("chat.chooseModel")}>
                            {models.find(
                              (model) => model.aiModelDeploymentId === modelId
                            )?.displayName ?? t("chat.chooseModel")}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent
                          align="start"
                          alignItemWithTrigger={false}
                          side="top"
                        >
                          {models.map((model) => (
                            <SelectItem
                              key={model.aiModelDeploymentId}
                              value={model.aiModelDeploymentId}
                            >
                              {model.displayName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <ChatAttachmentPicker
                      compact={mode === "popup"}
                      disabled={attachmentsBlocked}
                      id={attachmentInputId}
                      onAdd={(files) => void attachments.add(files)}
                    />
                    {chatPlugins.length ? (
                      <ChatPluginPicker
                        compact={mode === "popup"}
                        disabled={isStreaming || voice.active || historyBlocked}
                        onOpenChange={setPluginMenuOpen}
                        allowHref={
                          canEditAgent
                            ? `/agents/${agentId}?tab=tools`
                            : undefined
                        }
                        onToggle={togglePlugin}
                        open={pluginMenuOpen}
                        plugins={chatPlugins}
                        selected={pickedPlugins}
                      />
                    ) : null}
                  </ChatComposerTools>
                  <ChatComposerActions>
                    {voiceAvailable ? (
                      <ChatVoiceButton
                        consent={t("chat.voice.consent")}
                        disabled={voiceDisabled}
                        onStart={() => void voice.start(agentId)}
                      />
                    ) : null}
                    {isStreaming ? (
                      <ChatComposerStop onStop={stopResponse} />
                    ) : (
                      <ChatComposerSend
                        disabled={
                          voice.active ||
                          !draft.trim() ||
                          !modelId ||
                          historyBlocked ||
                          modelsQuery.isFetching ||
                          attachments.busy ||
                          inputsMissing ||
                          sessionCompleted
                        }
                      />
                    )}
                  </ChatComposerActions>
                </ChatComposerFooter>
              </ChatComposerForm>
            </>
          )}
          <ChatComposerDisclaimer />
        </ChatComposer>
      </section>
    </div>
  )
}
