"use client"

import { useId, useState } from "react"
import { Archive, History, Pencil, Trash2, ArchiveRestore } from "lucide-react"
import {
  AgentChatSessionStatus,
  type AgentChatSession,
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
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useDeleteChatSessionMutation,
  useUpdateChatSessionMutation,
} from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"
import { ChatSessionTimelineDialog } from "@trungpq15/lumora-core-web/features/agentChat/components/chatSessionTimeline"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function ChatThreadActions({
  agentId,
  session,
  disabled,
  onDeleted,
}: {
  agentId: string
  session: AgentChatSession
  disabled: boolean
  onDeleted: () => void
}) {
  const { t } = useLocale()
  const titleId = useId()
  const [mode, setMode] = useState<"rename" | "delete" | null>(null)
  const [timelineOpen, setTimelineOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [error, setError] = useState("")
  const [update, updateState] = useUpdateChatSessionMutation()
  const [remove, removeState] = useDeleteChatSessionMutation()
  const busy = disabled || updateState.isLoading || removeState.isLoading

  async function save(status: AgentChatSessionStatus = session.status) {
    setError("")
    try {
      if (mode === "delete") {
        await remove({ agentId, sessionId: session.id }).unwrap()
        onDeleted()
      } else {
        await update({
          agentId,
          sessionId: session.id,
          body: {
            title: mode === "rename" ? title.trim() : session.title,
            status,
          },
        }).unwrap()
      }
      setMode(null)
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("chat.manageFailed")))
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-1">
      {/* Phase 16: the conversation's event log (questions, answers, decisions, results, version changes). */}
      <Button
        aria-label={t("chat.session.timeline")}
        title={t("chat.session.timeline")}
        onClick={() => setTimelineOpen(true)}
        size="icon-sm"
        variant="ghost"
      >
        <History className="size-3.5" />
      </Button>
      <ChatSessionTimelineDialog
        agentId={agentId}
        onOpenChange={setTimelineOpen}
        open={timelineOpen}
        sessionId={session.id}
      />
      <Button
        aria-label={t("chat.rename")}
        title={t("chat.rename")}
        disabled={busy}
        onClick={() => {
          setTitle(session.title)
          setError("")
          setMode("rename")
        }}
        size="icon-sm"
        variant="ghost"
      >
        <Pencil className="size-3.5" />
      </Button>
      <Button
        aria-label={t(
          session.status === AgentChatSessionStatus.Archived
            ? "chat.restore"
            : "chat.archive"
        )}
        title={t(
          session.status === AgentChatSessionStatus.Archived
            ? "chat.restore"
            : "chat.archive"
        )}
        disabled={busy}
        onClick={() =>
          void save(
            session.status === AgentChatSessionStatus.Archived
              ? AgentChatSessionStatus.Active
              : AgentChatSessionStatus.Archived
          )
        }
        size="icon-sm"
        variant="ghost"
      >
        {session.status === AgentChatSessionStatus.Archived ? (
          <ArchiveRestore className="size-3.5" />
        ) : (
          <Archive className="size-3.5" />
        )}
      </Button>
      <Button
        aria-label={t("chat.delete")}
        title={t("chat.delete")}
        disabled={busy}
        onClick={() => {
          setError("")
          setMode("delete")
        }}
        size="icon-sm"
        variant="ghost"
      >
        <Trash2 className="size-3.5" />
      </Button>
      {error && !mode ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <Dialog
        open={mode !== null}
        onOpenChange={(open) => {
          if (!open && !busy) setMode(null)
        }}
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
                    ? "chat.deleteConfirm"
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
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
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
