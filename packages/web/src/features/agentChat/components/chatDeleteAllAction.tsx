"use client"

import { useState } from "react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import { useDeleteAllChatSessionsMutation } from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** Confirms deleting every conversation with one agent; opened from the conversation switcher. */
export function ChatDeleteAllDialog({
  agentId,
  open,
  onOpenChange,
  onDeleted,
}: Readonly<{
  agentId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onDeleted: () => void
}>) {
  const { t } = useLocale()
  const [error, setError] = useState("")
  const [removeAll, removeState] = useDeleteAllChatSessionsMutation()

  async function confirm() {
    setError("")
    try {
      await removeAll(agentId).unwrap()
      onOpenChange(false)
      onDeleted()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("chat.manageFailed")))
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!removeState.isLoading) {
          setError("")
          onOpenChange(next)
        }
      }}
    >
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>{t("chat.deleteAll")}</DialogTitle>
          <DialogDescription>{t("chat.deleteAllConfirm")}</DialogDescription>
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
            data-testid="chat-delete-all-confirm"
            disabled={removeState.isLoading}
            onClick={() => void confirm()}
            size="sm"
            type="button"
            variant="destructive"
          >
            {t("chat.deleteAll")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
