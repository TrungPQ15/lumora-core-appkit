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
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { useRestoreAgentMutation } from "../api/agentManagementApi"
import type { AgentListItemResponse } from "../model/agentContracts"

/** Confirms restoring an archived agent; the row menu opens it. */
export function AgentRestoreDialog({
  agent,
  onClose,
}: Readonly<{ agent: AgentListItemResponse; onClose: () => void }>) {
  const { t } = useLocale()
  const [error, setError] = useState("")
  const [restore, state] = useRestoreAgentMutation()
  async function confirm() {
    setError("")
    try {
      await restore(agent.id).unwrap()
      onClose()
    } catch (reason: unknown) {
      setError(getApiErrorMessage(reason, t("lifecycle.failed")))
    }
  }
  return (
    <Dialog
      onOpenChange={(value) => {
        if (!value && !state.isLoading) onClose()
      }}
      open
    >
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>
            {t("lifecycle.restore")}: {agent.name}
          </DialogTitle>
          <DialogDescription>
            {t("lifecycle.agentRestoreHelp")}
          </DialogDescription>
        </DialogHeader>
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={state.isLoading}
            onClick={onClose}
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={state.isLoading}
            onClick={() => {
              void confirm()
            }}
          >
            {t("lifecycle.restore")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
