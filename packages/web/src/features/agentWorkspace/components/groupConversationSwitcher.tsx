"use client"

import { useId, useState } from "react"
import {
  Archive,
  ArchiveRestore,
  ChevronDown,
  MessageSquareText,
  Pencil,
  Trash2,
} from "lucide-react"
import {
  AgentGroupConversationStatus,
  type AgentGroupConversation,
} from "@trungpq15/lumora-ai-sdk"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useDeleteAgentGroupConversationMutation,
  useDeleteAllAgentGroupConversationsMutation,
  useListAgentGroupConversationsQuery,
  useUpdateAgentGroupConversationMutation,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/api/agentWorkspaceApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const conversationPageSize = 20

/** History of one group's conversations; choosing one navigates to its deep link. */
export function GroupConversationSwitcher({
  groupId,
  currentId,
  currentTitle,
  onSelect,
  onDeletedAll,
}: Readonly<{
  groupId: string
  currentId: string | null
  currentTitle: string | null
  onSelect: (conversationId: string) => void
  onDeletedAll: () => void
}>) {
  const { t, locale } = useLocale()
  const [open, setOpen] = useState(false)
  const [confirmingDeleteAll, setConfirmingDeleteAll] = useState(false)
  const [cursor, setCursor] = useState<string | undefined>(undefined)
  const query = useListAgentGroupConversationsQuery(
    { groupId, cursor, pageSize: conversationPageSize },
    { skip: !open }
  )
  const page = query.currentData

  return (
    <>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          render={
            <Button
              aria-label={`${t("groupChat.history")}: ${currentTitle ?? t("groupChat.newConversation")}`}
              className="h-8 min-w-0 max-w-full justify-start gap-1.5 px-2 text-xs"
              data-testid="group-conversation-switcher"
              variant="ghost"
            />
          }
        >
          <MessageSquareText aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="min-w-0 truncate">
            {currentTitle ?? t("groupChat.newConversation")}
          </span>
          <ChevronDown aria-hidden="true" className="size-3.5 shrink-0" />
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-[min(20rem,calc(100vw-2rem))] gap-2 p-2"
        >
          <PopoverTitle className="px-1 pt-1 text-xs font-semibold">
            {t("groupChat.history")}
          </PopoverTitle>
          <nav
            aria-label={t("groupChat.history")}
            className="max-h-80 space-y-1 overflow-y-auto"
          >
            {query.isFetching ? (
              <p className="p-2 text-xs text-muted-foreground" role="status">
                {t("chat.loadingHistory")}
              </p>
            ) : null}
            {query.isError ? (
              <div className="p-2 text-xs text-destructive" role="alert">
                <p>
                  {getApiErrorMessage(query.error, t("chat.historyFailed"))}
                </p>
                <Button
                  onClick={() => void query.refetch()}
                  size="sm"
                  variant="ghost"
                >
                  {t("chat.retry")}
                </Button>
              </div>
            ) : null}
            {!query.isFetching && page?.items.length === 0 ? (
              <p className="p-2 text-xs text-muted-foreground">
                {t("groupChat.noConversations")}
              </p>
            ) : null}
            {page?.items.map((conversation) => (
              <Button
                aria-current={
                  conversation.id === currentId ? "page" : undefined
                }
                className="h-auto w-full justify-start py-2 text-left"
                data-conversation-id={conversation.id}
                data-testid="group-conversation-item"
                key={conversation.id}
                onClick={() => {
                  setOpen(false)
                  onSelect(conversation.id)
                }}
                variant={conversation.id === currentId ? "secondary" : "ghost"}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium">
                    {conversation.title || t("groupChat.newConversation")}
                  </span>
                  {conversation.lastMessagePreview ? (
                    <span className="block truncate text-[11px] font-normal text-muted-foreground">
                      {conversation.lastMessagePreview}
                    </span>
                  ) : null}
                  <span className="flex gap-1 text-[10px] font-normal text-muted-foreground">
                    <time dateTime={conversation.updatedAt}>
                      {new Date(conversation.updatedAt).toLocaleDateString(
                        locale
                      )}
                    </time>
                    {conversation.status ===
                    AgentGroupConversationStatus.Archived ? (
                      <span>· {t("chat.archived")}</span>
                    ) : null}
                  </span>
                </span>
              </Button>
            ))}
            {page?.nextCursor ? (
              <Button
                disabled={query.isFetching}
                onClick={() => setCursor(page.nextCursor ?? undefined)}
                size="sm"
                variant="ghost"
              >
                {t("chat.olderThreads")}
              </Button>
            ) : null}
            {cursor ? (
              <Button
                onClick={() => setCursor(undefined)}
                size="sm"
                variant="ghost"
              >
                {t("chat.recentThreads")}
              </Button>
            ) : null}
          </nav>
          {page?.items.length ? (
            <div className="border-t border-border pt-2">
              <Button
                className="w-full justify-start text-destructive hover:text-destructive"
                data-testid="group-delete-all"
                onClick={() => {
                  setOpen(false)
                  setConfirmingDeleteAll(true)
                }}
                size="sm"
                variant="ghost"
              >
                <Trash2 aria-hidden="true" className="size-3.5" />
                {t("groupChat.deleteAllConversations")}
              </Button>
            </div>
          ) : null}
        </PopoverContent>
      </Popover>
      <GroupDeleteAllDialog
        groupId={groupId}
        onDeleted={onDeletedAll}
        onOpenChange={setConfirmingDeleteAll}
        open={confirmingDeleteAll}
      />
    </>
  )
}

function GroupDeleteAllDialog({
  groupId,
  open,
  onOpenChange,
  onDeleted,
}: Readonly<{
  groupId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onDeleted: () => void
}>) {
  const { t } = useLocale()
  const [error, setError] = useState("")
  const [removeAll, removeState] = useDeleteAllAgentGroupConversationsMutation()

  async function confirm() {
    setError("")
    try {
      await removeAll(groupId).unwrap()
      onOpenChange(false)
      onDeleted()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("chat.manageFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(next) => {
        if (!removeState.isLoading) {
          setError("")
          onOpenChange(next)
        }
      }}
      open={open}
    >
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>{t("groupChat.deleteAllConversations")}</DialogTitle>
          <DialogDescription>
            {t("groupChat.deleteAllConversationsConfirm")}
          </DialogDescription>
        </DialogHeader>
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={removeState.isLoading}
            onClick={() => onOpenChange(false)}
            size="sm"
            type="button"
            variant="ghost"
          >
            {t("chat.cancel")}
          </Button>
          <Button
            data-testid="group-delete-all-confirm"
            disabled={removeState.isLoading}
            onClick={() => void confirm()}
            size="sm"
            type="button"
            variant="destructive"
          >
            {t("groupChat.deleteAllConversations")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** Rename / archive / delete for the open group conversation, mirroring the direct chat thread actions. */
export function GroupConversationActions({
  groupId,
  conversation,
  onChanged,
  onDeleted,
}: Readonly<{
  groupId: string
  conversation: AgentGroupConversation
  onChanged: (conversation: AgentGroupConversation) => void
  onDeleted: () => void
}>) {
  const { t } = useLocale()
  const titleId = useId()
  const [mode, setMode] = useState<"rename" | "delete" | null>(null)
  const [title, setTitle] = useState("")
  const [error, setError] = useState("")
  const [update, updateState] = useUpdateAgentGroupConversationMutation()
  const [remove, removeState] = useDeleteAgentGroupConversationMutation()
  const busy = updateState.isLoading || removeState.isLoading
  const archived = conversation.status === AgentGroupConversationStatus.Archived

  async function save(
    status: AgentGroupConversationStatus = conversation.status
  ) {
    setError("")
    try {
      if (mode === "delete") {
        await remove({ groupId, conversationId: conversation.id }).unwrap()
        setMode(null)
        onDeleted()
        return
      }
      const updated = await update({
        groupId,
        conversationId: conversation.id,
        body: {
          title: mode === "rename" ? title.trim() : conversation.title,
          status,
        },
      }).unwrap()
      onChanged(updated)
      setMode(null)
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("chat.manageFailed")))
    }
  }

  return (
    <div className="flex shrink-0 items-center gap-0.5">
      <Button
        aria-label={t("chat.rename")}
        data-testid="group-conversation-rename"
        disabled={busy}
        onClick={() => {
          setTitle(conversation.title)
          setError("")
          setMode("rename")
        }}
        size="icon-sm"
        title={t("chat.rename")}
        variant="ghost"
      >
        <Pencil aria-hidden="true" className="size-3.5" />
      </Button>
      <Button
        aria-label={t(archived ? "chat.restore" : "chat.archive")}
        data-testid="group-conversation-archive"
        disabled={busy}
        onClick={() =>
          void save(
            archived
              ? AgentGroupConversationStatus.Active
              : AgentGroupConversationStatus.Archived
          )
        }
        size="icon-sm"
        title={t(archived ? "chat.restore" : "chat.archive")}
        variant="ghost"
      >
        {archived ? (
          <ArchiveRestore aria-hidden="true" className="size-3.5" />
        ) : (
          <Archive aria-hidden="true" className="size-3.5" />
        )}
      </Button>
      <Button
        aria-label={t("chat.delete")}
        data-testid="group-conversation-delete"
        disabled={busy}
        onClick={() => {
          setError("")
          setMode("delete")
        }}
        size="icon-sm"
        title={t("chat.delete")}
        variant="ghost"
      >
        <Trash2 aria-hidden="true" className="size-3.5" />
      </Button>
      {error && !mode ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <Dialog
        onOpenChange={(open) => {
          if (!open && !busy) setMode(null)
        }}
        open={mode !== null}
      >
        <DialogContent size="sm">
          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault()
              if (!busy && (mode !== "rename" || title.trim())) void save()
            }}
          >
            <DialogHeader>
              <DialogTitle>
                {t(mode === "delete" ? "chat.delete" : "chat.rename")}
              </DialogTitle>
              <DialogDescription>
                {t(
                  mode === "delete"
                    ? "groupChat.deleteConversationConfirm"
                    : "chat.renameDescription"
                )}
              </DialogDescription>
            </DialogHeader>
            {mode === "rename" ? (
              <div className="space-y-2">
                <Label htmlFor={titleId}>{t("chat.threadTitle")}</Label>
                <Input
                  id={titleId}
                  maxLength={200}
                  onChange={(event) => setTitle(event.target.value)}
                  value={title}
                />
              </div>
            ) : null}
            {error ? (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            ) : null}
            <DialogFooter>
              <Button
                disabled={busy}
                onClick={() => setMode(null)}
                size="sm"
                type="button"
                variant="ghost"
              >
                {t("chat.cancel")}
              </Button>
              <Button
                data-testid="group-conversation-confirm"
                disabled={busy || (mode === "rename" && !title.trim())}
                size="sm"
                type="submit"
                variant={mode === "delete" ? "destructive" : "default"}
              >
                {t(mode === "delete" ? "chat.delete" : "chat.save")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
