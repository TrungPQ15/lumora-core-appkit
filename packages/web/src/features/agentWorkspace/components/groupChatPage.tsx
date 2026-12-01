"use client"

import { useCallback, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Crown, Plus, Settings, UsersRound } from "lucide-react"
import {
  AgentGroupConversationStatus,
  type AgentGroup,
} from "@trungpq15/lumora-ai-sdk"
import {
  Button,
  buttonVariants,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import { useListChatAgentsQuery } from "@trungpq15/lumora-core-web/features/agentChat"
import { useGetAgentGroupQuery } from "@trungpq15/lumora-core-web/features/agentWorkspace/api/agentWorkspaceApi"
import { WorkspaceBackLink } from "@trungpq15/lumora-core-web/features/agentWorkspace/components/agentWorkspaceLayout"
import { GroupAvatarStack } from "@trungpq15/lumora-core-web/features/agentWorkspace/components/groupAvatarStack"
import { GroupComposer } from "@trungpq15/lumora-core-web/features/agentWorkspace/components/groupComposer"
import {
  GroupConversationActions,
  GroupConversationSwitcher,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/components/groupConversationSwitcher"
import { GroupDialog } from "@trungpq15/lumora-core-web/features/agentWorkspace/components/groupDialog"
import { GroupMessageList } from "@trungpq15/lumora-core-web/features/agentWorkspace/components/groupMessageList"
import { GroupRunStatus } from "@trungpq15/lumora-core-web/features/agentWorkspace/components/groupRunStatus"
import { useGroupAttachmentDownloads } from "@trungpq15/lumora-core-web/features/agentWorkspace/hooks/useGroupAttachments"
import {
  GroupConversationLoad,
  useGroupConversation,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/hooks/useGroupConversation"
import { groupParticipantCount } from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupForm"
import {
  canRetryGroupRun,
  isGroupRunActive,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupMessages"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { ChatUsageNotice } from "@trungpq15/lumora-core-web/features/billing/components/chatUsageNotice"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

/** Circles in the header stack, including the user and the "+N" overflow. */
const maxHeaderAvatars = 5

function groupHref(groupId: string, conversationId?: string | null) {
  const base = `/g/${encodeURIComponent(groupId)}`
  return conversationId
    ? `${base}?conversation=${encodeURIComponent(conversationId)}`
    : base
}

function isNotFound(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    error.status === 404
  )
}

export function GroupChatPage({ groupId }: Readonly<{ groupId: string }>) {
  const { t } = useLocale()
  const groupQuery = useGetAgentGroupQuery(groupId)
  // `currentData` (not `data`) so switching groups never shows the previous group while the next one loads.
  const group = groupQuery.currentData

  if (!group && !groupQuery.isError) {
    return (
      <div
        aria-label={t("groupChat.loading")}
        className="flex-1 space-y-4 p-4"
        role="status"
      >
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-2/3" />
      </div>
    )
  }
  if (!group) {
    const notFound = isNotFound(groupQuery.error)
    return (
      <div className="flex flex-1 flex-col items-start gap-3 p-4" role="alert">
        <p className="text-sm text-destructive">
          {notFound
            ? t("groupChat.notFound")
            : getApiErrorMessage(groupQuery.error, t("groupChat.loadFailed"))}
        </p>
        <div className="flex flex-wrap gap-2">
          {notFound ? null : (
            <Button
              onClick={() => void groupQuery.refetch()}
              size="sm"
              variant="outline"
            >
              {t("chat.retry")}
            </Button>
          )}
          <Link
            className={buttonVariants({
              size: "sm",
              variant: notFound ? "outline" : "ghost",
            })}
            data-testid="workspace-back-button"
            href="/chat"
          >
            {t("workspace.back")}
          </Link>
        </div>
      </div>
    )
  }
  // Route params change without remounting the page, so the view is keyed by group.
  return <GroupChatView group={group} key={group.id} />
}

type ConversationSession = Readonly<{
  param: string | null
  adopted: Readonly<{ id: string; key: string }> | null
  newCount: number
}>

function GroupChatView({ group }: Readonly<{ group: AgentGroup }>) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const conversationParam = searchParams.get("conversation") || null
  const [editing, setEditing] = useState(false)
  const [session, setSession] = useState<ConversationSession>({
    param: conversationParam,
    adopted: null,
    newCount: 0,
  })

  // A conversation created by the first send keeps its pane (no reload) after the URL gains `?conversation=`.
  let current = session
  if (session.param !== conversationParam) {
    current = {
      param: conversationParam,
      adopted:
        session.adopted?.id === conversationParam ? session.adopted : null,
      newCount:
        conversationParam === null ? session.newCount + 1 : session.newCount,
    }
    setSession(current)
  }
  const adopted =
    conversationParam !== null && current.adopted?.id === conversationParam
      ? current.adopted
      : null
  const paneKey = adopted?.key ?? conversationParam ?? `new:${current.newCount}`

  const onCreated = useCallback(
    (conversationId: string) => {
      setSession((value) => ({
        ...value,
        adopted: { id: conversationId, key: `new:${value.newCount}` },
      }))
      router.replace(groupHref(group.id, conversationId), { scroll: false })
    },
    [group.id, router]
  )

  return (
    <div
      className="flex min-h-0 flex-1 flex-col bg-muted/30"
      data-group-id={group.id}
      data-testid="group-chat"
    >
      <GroupConversationPane
        group={group}
        initialConversationId={adopted ? null : conversationParam}
        key={paneKey}
        onCreated={onCreated}
        onEdit={() => setEditing(true)}
        onNewConversation={() => router.push(groupHref(group.id))}
        onConversationsCleared={() => router.replace(groupHref(group.id))}
        onSelectConversation={(conversationId) =>
          router.push(groupHref(group.id, conversationId))
        }
      />
      <GroupDialog
        group={group}
        onDeleted={() => router.replace("/chat")}
        onOpenChange={setEditing}
        open={editing}
      />
    </div>
  )
}

function GroupConversationPane({
  group,
  initialConversationId,
  onCreated,
  onEdit,
  onNewConversation,
  onConversationsCleared,
  onSelectConversation,
}: Readonly<{
  group: AgentGroup
  initialConversationId: string | null
  onCreated: (conversationId: string) => void
  onEdit: () => void
  onNewConversation: () => void
  onConversationsCleared: () => void
  onSelectConversation: (conversationId: string) => void
}>) {
  const { t } = useLocale()
  const chat = useGroupConversation(group.id, initialConversationId, onCreated)
  const knownAgents = useListChatAgentsQuery().data
  const members = useMemo(
    () => new Map(group.members.map((member) => [member.agentId, member])),
    [group.members]
  )
  const orderedMembers = useMemo(
    () =>
      [...group.members].sort(
        (left, right) =>
          Number(right.isCoordinator) - Number(left.isCoordinator) ||
          left.sortOrder - right.sortOrder
      ),
    [group.members]
  )
  const coordinator = orderedMembers.find(
    (member) =>
      member.isCoordinator || member.agentId === group.coordinatorAgentId
  )
  const mentionCandidates = useMemo(
    () =>
      orderedMembers.map((member) => ({
        agentId: member.agentId,
        name: member.name,
        isCoordinator: member.agentId === group.coordinatorAgentId,
      })),
    [group.coordinatorAgentId, orderedMembers]
  )
  const archived =
    chat.conversation?.status === AgentGroupConversationStatus.Archived
  const runActive = isGroupRunActive(chat.run)
  const ready = chat.load === GroupConversationLoad.Ready
  const attachmentDownloads = useGroupAttachmentDownloads(group.id)

  const [actionError, setActionError] = useState("")
  const guarded =
    (
      action: () => Promise<void>,
      fallback: "groupChat.stopFailed" | "groupChat.retryFailed"
    ) =>
    () => {
      setActionError("")
      void action().catch((error: unknown) =>
        setActionError(getApiErrorMessage(error, t(fallback)))
      )
    }
  const onStop = guarded(chat.stop, "groupChat.stopFailed")
  const onRetry = guarded(chat.retry, "groupChat.retryFailed")

  return (
    <>
      <header className="shrink-0 space-y-1 border-b border-border bg-card px-2 py-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <WorkspaceBackLink compact />
          <GroupAvatarStack
            className="hidden shrink-0 sm:flex"
            max={maxHeaderAvatars}
            members={orderedMembers}
            testId="group-header-avatars"
          />
          <div className="min-w-0 flex-1">
            <h1
              className="truncate text-sm font-semibold"
              data-testid="group-chat-title"
            >
              {group.name}
            </h1>
            <p className="flex min-w-0 items-center gap-1 text-xs text-muted-foreground">
              <UsersRound aria-hidden="true" className="size-3 shrink-0" />
              <span
                className="shrink-0"
                data-testid="group-member-count"
                title={[
                  t("chat.role.user"),
                  ...orderedMembers.map((member) => member.name),
                ].join(", ")}
              >
                {fillMessage(t("workspace.memberCount"), {
                  count: groupParticipantCount(group),
                })}
              </span>
              {coordinator ? (
                <>
                  <span aria-hidden="true">·</span>
                  <Crown
                    aria-hidden="true"
                    className="size-3 shrink-0 text-warning"
                  />
                  <span
                    className="truncate"
                    data-testid="group-coordinator-label"
                  >
                    {fillMessage(t("workspace.coordinatorBadge"), {
                      name: coordinator.name,
                    })}
                  </span>
                </>
              ) : null}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-0.5">
            <Button
              aria-label={t("groupChat.settings")}
              data-testid="group-settings-button"
              onClick={onEdit}
              size="icon-sm"
              title={t("groupChat.settings")}
              variant="ghost"
            >
              <Settings aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-1">
          <div className="min-w-0 flex-1">
            <GroupConversationSwitcher
              currentId={chat.conversationId}
              currentTitle={chat.conversation?.title ?? null}
              groupId={group.id}
              onDeletedAll={onConversationsCleared}
              onSelect={onSelectConversation}
            />
          </div>
          {chat.conversation ? (
            <GroupConversationActions
              conversation={chat.conversation}
              groupId={group.id}
              onChanged={chat.setConversation}
              onDeleted={onNewConversation}
            />
          ) : null}
          <Button
            aria-label={t("groupChat.newConversation")}
            className="shrink-0"
            data-testid="group-new-conversation"
            disabled={!chat.conversationId}
            onClick={onNewConversation}
            size="sm"
            title={t("groupChat.newConversation")}
            variant="outline"
          >
            <Plus aria-hidden="true" className="size-3.5" />
            <span className="hidden sm:inline">
              {t("groupChat.newConversation")}
            </span>
          </Button>
        </div>
      </header>

      {chat.load === GroupConversationLoad.Loading ? (
        <div
          aria-label={t("groupChat.loadingMessages")}
          className="mx-auto w-full max-w-3xl flex-1 space-y-4 p-4"
          role="status"
        >
          <Skeleton className="h-16 w-2/3" />
          <Skeleton className="ml-auto h-12 w-1/2" />
          <Skeleton className="h-20 w-3/4" />
        </div>
      ) : chat.load === GroupConversationLoad.Failed ? (
        <div
          className="mx-auto w-full max-w-3xl flex-1 space-y-2 p-4 text-sm text-destructive"
          role="alert"
        >
          <p>
            {isNotFound(chat.loadError)
              ? t("groupChat.conversationNotFound")
              : getApiErrorMessage(
                  chat.loadError,
                  t("groupChat.messagesFailed")
                )}
          </p>
          <div className="flex gap-2">
            {!isNotFound(chat.loadError) ? (
              <Button onClick={chat.reload} size="sm" variant="outline">
                {t("chat.retry")}
              </Button>
            ) : null}
            <Button onClick={onNewConversation} size="sm" variant="ghost">
              {t("groupChat.newConversation")}
            </Button>
          </div>
        </div>
      ) : (
        <GroupMessageList
          canRetry={canRetryGroupRun(chat.run)}
          empty={<GroupEmptyState group={group} />}
          hasOlder={Boolean(chat.olderCursor)}
          knownAgents={knownAgents}
          members={members}
          messages={chat.messages}
          olderError={chat.olderError}
          olderLoading={chat.olderLoading}
          onLoadOlder={() => void chat.loadOlder()}
          onRetry={onRetry}
          retrying={chat.retrying}
          run={chat.run}
          attachmentDownloads={attachmentDownloads}
          conversation={
            chat.conversationId
              ? { groupId: group.id, conversationId: chat.conversationId }
              : undefined
          }
        />
      )}

      <div className="mx-auto w-full max-w-3xl space-y-2 px-3 sm:px-6">
        <GroupRunStatus
          onRetry={onRetry}
          pollFailing={chat.pollFailing}
          retrying={chat.retrying}
          run={chat.run}
        />
        {actionError ? (
          <p className="text-xs text-destructive" role="alert">
            {actionError}
          </p>
        ) : null}
        <ChatUsageNotice />
      </div>
      <GroupComposer
        archived={archived}
        conversationId={chat.conversationId}
        disabled={archived || !ready}
        groupId={group.id}
        members={mentionCandidates}
        onSend={chat.send}
        onStop={onStop}
        runActive={runActive}
        sending={chat.sending}
        stopping={chat.stopping || Boolean(chat.run?.stopRequested)}
      />
    </>
  )
}

function GroupEmptyState({ group }: Readonly<{ group: AgentGroup }>) {
  const { t } = useLocale()
  return (
    <div
      className="flex flex-col items-center py-12 text-center"
      data-testid="group-empty-state"
    >
      <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
        <UsersRound aria-hidden="true" className="size-6" />
      </span>
      <h2 className="text-lg font-semibold">
        {fillMessage(t("groupChat.emptyTitle"), { name: group.name })}
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {group.description || t("groupChat.emptyDescription")}
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        {t("groupChat.emptyHint")}
      </p>
    </div>
  )
}
