"use client"

import { useState } from "react"
import { AlertTriangle, Trash2 } from "lucide-react"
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
  Spinner,
} from "@trungpq15/lumora-core-web/components/controls"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import {
  useDeletionPreviewQuery,
  useMoveToTrashMutation,
  usePurgeFromTrashMutation,
  useRetentionQuery,
} from "../api/dataLifecycleApi"
import type {
  DeletableTarget,
  DeletionPreview,
} from "../model/dataLifecycleContracts"
import { useDataLifecycleLabels } from "../model/useDataLifecycleLabels"

function Impacts({ preview }: Readonly<{ preview: DeletionPreview }>) {
  const { t } = useLocale()
  const labels = useDataLifecycleLabels()
  const impacts = preview.impacts.filter((impact) => impact.count > 0)
  if (impacts.length === 0)
    return (
      <p className="text-sm text-muted-foreground">
        {t("retention.delete.nothingElse")}
      </p>
    )
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium">
        {t("retention.delete.impactsTitle")}
      </p>
      <ul className="list-disc space-y-0.5 pl-5 text-sm text-foreground/90">
        {impacts.map((impact) => (
          <li key={impact.key}>{labels.impact(impact)}</li>
        ))}
      </ul>
    </div>
  )
}

function Blocker({ blocker }: Readonly<{ blocker: string }>) {
  const labels = useDataLifecycleLabels()
  return (
    <p
      className="flex items-start gap-2 rounded-md border border-warning/30 bg-warning/10 p-3 text-sm text-foreground"
      role="alert"
    >
      <AlertTriangle
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0 text-warning"
      />
      {labels.blocker(blocker)}
    </p>
  )
}

/**
 * "Delete" on a list (users, tenants, AI models, learning content): moves the object to the trash. It disappears at
 * once and can be restored from Settings → Retention until its retention period deletes it, with what the preview lists.
 */
export function MoveToTrashDialog({
  target,
  onClose,
  onDone,
}: Readonly<{
  target: DeletableTarget
  onClose: () => void
  onDone?: () => void
}>) {
  const { t } = useLocale()
  const preview = useDeletionPreviewQuery({ kind: target.kind, id: target.id })
  const retention = useRetentionQuery()
  const [moveToTrash, state] = useMoveToTrashMutation()
  const [error, setError] = useState("")
  const days = retention.data?.kinds.find(
    (kind) => kind.kind === target.kind
  )?.days
  const blocker = preview.data?.blocker ?? null

  async function confirm() {
    setError("")
    try {
      await moveToTrash(target).unwrap()
      notify.success(
        fillMessage(t("retention.trashDialog.done"), { name: target.name })
      )
      onDone?.()
      onClose()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("retention.trashDialog.failed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !state.isLoading) onClose()
      }}
      open
    >
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>
            {fillMessage(t("retention.trashDialog.title"), {
              name: target.name,
            })}
          </DialogTitle>
          <DialogDescription>
            {days === undefined
              ? t("retention.trashDialog.description")
              : days === 0
                ? t("retention.trashDialog.descriptionKeep")
                : fillMessage(t("retention.trashDialog.descriptionDays"), {
                    days,
                  })}
          </DialogDescription>
        </DialogHeader>
        {preview.isLoading ? (
          <p
            className="flex items-center gap-2 text-xs text-muted-foreground"
            role="status"
          >
            <Spinner className="size-4" />
            {t("common.loading")}
          </p>
        ) : null}
        {preview.isError ? (
          <p className="text-sm text-destructive" role="alert">
            {getApiErrorMessage(
              preview.error,
              t("retention.delete.loadFailed")
            )}
          </p>
        ) : null}
        {preview.data ? (
          blocker ? (
            <Blocker blocker={blocker} />
          ) : (
            <Impacts preview={preview.data} />
          )
        ) : null}
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={state.isLoading}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={!preview.data || Boolean(blocker) || state.isLoading}
            loading={state.isLoading}
            onClick={() => void confirm()}
            type="button"
            variant="destructive"
          >
            <Trash2 aria-hidden="true" />
            {t("retention.trashDialog.confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** "Delete permanently" in the trash: lists what goes with it and, for important kinds, asks to type the name. */
export function DeletePermanentlyDialog({
  target,
  onClose,
}: Readonly<{ target: DeletableTarget; onClose: () => void }>) {
  const { t } = useLocale()
  const preview = useDeletionPreviewQuery({ kind: target.kind, id: target.id })
  const [purge, state] = usePurgeFromTrashMutation()
  const [typed, setTyped] = useState("")
  const [error, setError] = useState("")
  const data = preview.data
  const needsName = data?.confirmByName ?? true
  const confirmed = !needsName || typed.trim() === data?.name.trim()

  async function confirm() {
    setError("")
    try {
      await purge({
        ...target,
        confirmName: needsName ? typed.trim() : null,
      }).unwrap()
      notify.success(
        fillMessage(t("retention.delete.queued"), { name: target.name })
      )
      onClose()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("retention.delete.failed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !state.isLoading) onClose()
      }}
      open
    >
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>
            {fillMessage(t("retention.delete.title"), { name: target.name })}
          </DialogTitle>
          <DialogDescription>
            {t("retention.delete.description")}
          </DialogDescription>
        </DialogHeader>
        {preview.isLoading ? (
          <p
            className="flex items-center gap-2 text-xs text-muted-foreground"
            role="status"
          >
            <Spinner className="size-4" />
            {t("common.loading")}
          </p>
        ) : null}
        {preview.isError ? (
          <p className="text-sm text-destructive" role="alert">
            {getApiErrorMessage(
              preview.error,
              t("retention.delete.loadFailed")
            )}
          </p>
        ) : null}
        {data ? (
          <div className="space-y-4">
            {data.blocker ? (
              <Blocker blocker={data.blocker} />
            ) : (
              <Impacts preview={data} />
            )}
            {!data.blocker && needsName ? (
              <div className="space-y-1.5">
                <Label htmlFor="retention-confirm-name">
                  {fillMessage(t("retention.delete.typeName"), {
                    name: data.name,
                  })}
                </Label>
                <Input
                  autoComplete="off"
                  id="retention-confirm-name"
                  onChange={(event) => setTyped(event.target.value)}
                  value={typed}
                />
              </div>
            ) : null}
          </div>
        ) : null}
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={state.isLoading}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={
              !data || Boolean(data.blocker) || !confirmed || state.isLoading
            }
            loading={state.isLoading}
            onClick={() => void confirm()}
            type="button"
            variant="destructive"
          >
            <Trash2 aria-hidden="true" />
            {t("retention.delete.confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
