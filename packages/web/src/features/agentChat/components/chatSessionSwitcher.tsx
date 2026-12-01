"use client"

import { useState } from "react"
import { ChevronDown, MessageSquareText, RotateCcw, Trash2 } from "lucide-react"
import { AgentChatSessionStatus } from "@trungpq15/lumora-ai-sdk"
import {
  Button,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useCleanupChatAttachmentsMutation,
  useListChatSessionsQuery,
} from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"
import { ChatDeleteAllDialog } from "@trungpq15/lumora-core-web/features/agentChat/components/chatDeleteAllAction"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/**
 * Conversation history with one agent, matching the group switcher: the list loads only while open, and the
 * footer holds the bulk actions (retry unused-file cleanup, delete every conversation).
 */
export function ChatSessionSwitcher({
  agentId,
  currentId,
  currentTitle,
  titleLoading = false,
  disabled,
  deleteAllDisabled,
  onSelect,
  onDeletedAll,
}: Readonly<{
  agentId: string
  currentId: string | null
  currentTitle: string | null
  /** An existing thread is open but its title has not loaded yet; avoids flashing the "new chat" label. */
  titleLoading?: boolean
  /** Streaming or uploading: switching or cleaning up would lose the in-flight work. */
  disabled: boolean
  deleteAllDisabled: boolean
  onSelect: (sessionId: string) => void
  onDeletedAll: () => void
}>) {
  const { t, locale } = useLocale()
  const [open, setOpen] = useState(false)
  const [confirmingDeleteAll, setConfirmingDeleteAll] = useState(false)
  const [cursor, setCursor] = useState<string>()
  const [cleanupError, setCleanupError] = useState("")
  const query = useListChatSessionsQuery(
    { agentId, cursor },
    { skip: !open, refetchOnMountOrArgChange: true }
  )
  const [cleanup, cleanupState] = useCleanupChatAttachmentsMutation()
  const page = query.currentData
  const label = titleLoading
    ? t("chat.loadingHistory")
    : currentTitle || t("chat.newChat")

  async function retryCleanup() {
    setCleanupError("")
    try {
      await cleanup(agentId).unwrap()
    } catch (error: unknown) {
      setCleanupError(getApiErrorMessage(error, t("chat.cleanupFailed")))
    }
  }

  return (
    <>
      <Popover
        onOpenChange={(next) => {
          setOpen(next)
          if (!next) setCleanupError("")
        }}
        open={open}
      >
        <PopoverTrigger
          render={
            <Button
              aria-label={`${t("chat.history")}: ${label}`}
              className="h-8 min-w-0 max-w-full justify-start gap-1.5 px-2 text-xs"
              data-testid="chat-session-switcher"
              variant="ghost"
            />
          }
        >
          <MessageSquareText aria-hidden="true" className="size-3.5 shrink-0" />
          {titleLoading ? (
            <span
              aria-hidden="true"
              className="h-3 w-28 animate-pulse rounded bg-muted"
              data-testid="chat-session-title-loading"
            />
          ) : (
            <span className="min-w-0 truncate" data-testid="chat-session-title">
              {label}
            </span>
          )}
          <ChevronDown aria-hidden="true" className="size-3.5 shrink-0" />
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-[min(20rem,calc(100vw-2rem))] gap-2 p-2"
        >
          <PopoverTitle className="px-1 pt-1 text-xs font-semibold">
            {t("chat.history")}
          </PopoverTitle>
          <nav
            aria-label={t("chat.history")}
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
                {t("chat.noHistory")}
              </p>
            ) : null}
            {page?.items.map((session) => (
              <Button
                aria-current={session.id === currentId ? "page" : undefined}
                className="h-auto w-full justify-start py-2 text-left"
                data-session-id={session.id}
                data-testid="chat-session-item"
                disabled={disabled}
                key={session.id}
                onClick={() => {
                  setOpen(false)
                  if (session.id !== currentId) onSelect(session.id)
                }}
                variant={session.id === currentId ? "secondary" : "ghost"}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium">
                    {session.title || t("chat.newChat")}
                  </span>
                  <span className="flex gap-1 text-[10px] font-normal text-muted-foreground">
                    <time dateTime={session.updatedAt}>
                      {new Date(session.updatedAt).toLocaleDateString(locale)}
                    </time>
                    {session.status === AgentChatSessionStatus.Archived ? (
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
          <div className="space-y-1 border-t border-border pt-2">
            {cleanupError ? (
              <p className="px-1 text-xs text-destructive" role="alert">
                {cleanupError}
              </p>
            ) : null}
            <Button
              className="w-full justify-start text-muted-foreground"
              data-testid="chat-cleanup-files"
              disabled={disabled || cleanupState.isLoading}
              onClick={() => void retryCleanup()}
              size="sm"
              variant="ghost"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              {t("chat.cleanup")}
            </Button>
            {page?.items.length ? (
              <Button
                className="w-full justify-start text-destructive hover:text-destructive"
                data-testid="chat-delete-all"
                disabled={disabled || deleteAllDisabled}
                onClick={() => {
                  setOpen(false)
                  setConfirmingDeleteAll(true)
                }}
                size="sm"
                variant="ghost"
              >
                <Trash2 aria-hidden="true" className="size-3.5" />
                {t("chat.deleteAll")}
              </Button>
            ) : null}
          </div>
        </PopoverContent>
      </Popover>
      <ChatDeleteAllDialog
        agentId={agentId}
        onDeleted={onDeletedAll}
        onOpenChange={setConfirmingDeleteAll}
        open={confirmingDeleteAll}
      />
    </>
  )
}
