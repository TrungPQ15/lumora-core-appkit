"use client"

import { useState } from "react"
import {
  Alert,
  AlertDescription,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import { useGrantSubscriptionMutation } from "@trungpq15/lumora-core-web/features/billing/api/billingAdminApi"
import type { Subscriber } from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"
import { SubscriptionTier } from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type RevokeSubscriptionDialogProps = Readonly<{
  /** The account whose paid access ends; closed when null. */
  subscriber: Subscriber | null
  onClose: () => void
}>

/** Ends an account's paid access now. Only the reason is asked; it is kept with the history and the audit log. */
export function RevokeSubscriptionDialog({
  subscriber,
  onClose,
}: RevokeSubscriptionDialogProps) {
  const { locale, t } = useLocale()
  const [revoke, revokeState] = useGrantSubscriptionMutation()
  const [openedFor, setOpenedFor] = useState<Subscriber | null>(null)
  // The account stays shown while the dialog closes.
  const [shown, setShown] = useState<Subscriber | null>(null)
  const [reason, setReason] = useState("")
  const [error, setError] = useState<string | null>(null)
  if (subscriber !== openedFor) {
    setOpenedFor(subscriber)
    if (subscriber) {
      setShown(subscriber)
      setReason("")
      setError(null)
    }
  }
  const valid = reason.trim().length >= 3

  async function submit() {
    if (!subscriber) return
    setError(null)
    try {
      await revoke({
        userId: subscriber.userId,
        tier: SubscriptionTier.Free,
        reason: reason.trim(),
      }).unwrap()
      notify.success(t("billingAdmin.grantEnded"))
      onClose()
    } catch (reasonError: unknown) {
      setError(getApiErrorMessage(reasonError, t("billingAdmin.revokeFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(next) => {
        if (!next && !revokeState.isLoading) onClose()
      }}
      open={subscriber !== null}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("billingAdmin.revokeTitle")}</DialogTitle>
          <DialogDescription>{shown?.email}</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          id="revoke-subscription"
          onSubmit={(event) => {
            event.preventDefault()
            if (valid) void submit()
          }}
        >
          {shown ? (
            <div className="space-y-1 rounded-md bg-muted/50 px-3 py-2 text-sm">
              <p className="font-medium tabular-nums">
                {fillMessage(t("billingAdmin.planUntil"), {
                  plan: t(tierNames[shown.tier]),
                  date: new Intl.DateTimeFormat(locale, {
                    dateStyle: "medium",
                  }).format(new Date(shown.expiresAt)),
                })}
              </p>
              <p className="text-muted-foreground">
                {t("billingAdmin.revokeHint")}
              </p>
            </div>
          ) : null}
          <div className="space-y-1.5">
            <Label htmlFor="revoke-reason">
              {t("billingAdmin.grantReason")}
            </Label>
            <Textarea
              id="revoke-reason"
              maxLength={500}
              onChange={(event) => setReason(event.target.value)}
              placeholder={t("billingAdmin.revokeReasonPlaceholder")}
              rows={3}
              value={reason}
            />
            <p className="text-xs leading-5 text-muted-foreground">
              {t("billingAdmin.revokeReasonHint")}
            </p>
          </div>
          {error ? (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
        </form>
        <DialogFooter>
          <Button
            disabled={revokeState.isLoading}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={!valid || revokeState.isLoading}
            form="revoke-subscription"
            type="submit"
            variant="destructive"
          >
            {revokeState.isLoading
              ? t("billing.change.working")
              : t("billingAdmin.revokeSubmit")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
