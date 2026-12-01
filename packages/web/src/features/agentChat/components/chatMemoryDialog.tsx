"use client"

import { useState } from "react"
import { Brain, Trash2 } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useForgetAgentMemoriesMutation,
  useListAgentMemoriesQuery,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/**
 * Phase 18: what the agent remembers about the signed-in person, with Forget per item and Forget everything. Only the
 * person sees their own memories; the list loads when the dialog opens.
 */
export function ChatMemoryButton({
  agentId,
  agentName,
  disabled = false,
}: Readonly<{ agentId: string; agentName: string; disabled?: boolean }>) {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button
        aria-label={t("chat.memory.button")}
        className="shrink-0"
        disabled={disabled}
        onClick={() => setOpen(true)}
        size="sm"
        title={t("chat.memory.button")}
        type="button"
        variant="outline"
      >
        <Brain aria-hidden="true" className="size-3.5" />
        <span className="hidden sm:inline">{t("chat.memory.button")}</span>
      </Button>
      {open ? (
        <ChatMemoryDialog
          agentId={agentId}
          agentName={agentName}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </>
  )
}

function ChatMemoryDialog({
  agentId,
  agentName,
  onClose,
}: Readonly<{ agentId: string; agentName: string; onClose: () => void }>) {
  const { t } = useLocale()
  const memories = useListAgentMemoriesQuery(agentId)
  const [forget, forgetState] = useForgetAgentMemoriesMutation()
  const items = memories.data ?? []

  async function forgetOne(memoryId?: string) {
    try {
      await forget({ agentId, memoryId }).unwrap()
      notify.success(t("chat.memory.forgotten"))
    } catch (error) {
      notify.error(getApiErrorMessage(error, t("chat.memory.forgetFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
      open
    >
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {fillMessage(t("chat.memory.title"), { agent: agentName })}
          </DialogTitle>
          <DialogDescription>{t("chat.memory.description")}</DialogDescription>
        </DialogHeader>
        {memories.isLoading ? (
          <div aria-busy="true" className="space-y-2" role="status">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-full" />
          </div>
        ) : memories.isError ? (
          <div
            className="flex flex-wrap items-center gap-3 text-sm text-destructive"
            role="alert"
          >
            {getApiErrorMessage(memories.error, t("chat.memory.loadFailed"))}
            <Button
              onClick={() => void memories.refetch()}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("agents.retry")}
            </Button>
          </div>
        ) : items.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t("chat.memory.empty")}
          </p>
        ) : (
          <ul
            aria-label={t("chat.memory.button")}
            className="divide-y divide-border rounded-md border border-border"
          >
            {items.map((memory) => (
              <li
                className="flex items-start justify-between gap-3 px-3 py-2"
                key={memory.id}
              >
                <span className="min-w-0 break-words text-sm leading-6">
                  {memory.content}
                </span>
                <Button
                  aria-label={`${t("chat.memory.forget")}: ${memory.content}`}
                  className="shrink-0 text-muted-foreground hover:text-destructive"
                  disabled={forgetState.isLoading}
                  onClick={() => void forgetOne(memory.id)}
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        )}
        <DialogFooter>
          {items.length > 0 ? (
            <Button
              disabled={forgetState.isLoading}
              onClick={() => void forgetOne()}
              type="button"
              variant="outline"
            >
              {t("chat.memory.forgetAll")}
            </Button>
          ) : null}
          <Button onClick={onClose} type="button">
            {t("common.close")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
