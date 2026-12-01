"use client"

import { useEffect, useRef, useState } from "react"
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
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useChangeSubscriptionMutation,
  usePreviewSubscriptionChangeMutation,
} from "@trungpq15/lumora-core-web/features/billing/api/billingApi"
import {
  SubscriptionChangeKind,
  type PaidTier,
  type SubscriptionChangePreview,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { formatMoney } from "@trungpq15/lumora-core-web/features/billing/model/tierPresentation"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type TierChangeDialogProps = Readonly<{
  /** The plan to move to; null closes the dialog. */
  tier: PaidTier | null
  onClose: () => void
  /** A plan paid by transfer upgrades with a transfer of the prorated amount instead of a card charge. */
  onPayByTransfer: (tier: PaidTier) => void
  isStartingTransfer: boolean
  onChanged: (message: string) => void
}>

/**
 * Shows what a plan change does before it is made, the way Claude does: an upgrade applies now and charges the
 * difference for the rest of the period; a downgrade waits for the renewal and charges nothing now.
 */
export function TierChangeDialog({
  tier,
  onClose,
  onPayByTransfer,
  isStartingTransfer,
  onChanged,
}: TierChangeDialogProps) {
  const { locale, t } = useLocale()
  const [requestPreview] = usePreviewSubscriptionChangeMutation()
  const [change, changeState] = useChangeSubscriptionMutation()
  // Results are kept with the plan they belong to, so opening another plan never shows a stale preview. The
  // effect depends only on the plan; messages are translated when rendering.
  const [result, setResult] = useState<{
    tier: PaidTier
    preview?: SubscriptionChangePreview
    failure?: unknown
  } | null>(null)
  const [confirmError, setConfirmError] = useState<string | null>(null)
  const preview = result?.tier === tier ? (result.preview ?? null) : null
  const previewFailed = result?.tier === tier && result.failure !== undefined
  const error =
    confirmError ??
    (previewFailed
      ? getApiErrorMessage(result?.failure, t("billing.change.previewFailed"))
      : null)
  const requestKey = useRef<string | null>(null)

  useEffect(() => {
    if (!tier) return
    let current = true
    requestKey.current = crypto.randomUUID()
    requestPreview({ tier })
      .unwrap()
      .then((value) => {
        if (current) setResult({ tier, preview: value })
      })
      .catch((failure: unknown) => {
        if (current)
          setResult({ tier, failure: failure ?? new Error("preview failed") })
      })
    return () => {
      current = false
    }
  }, [requestPreview, tier])

  // Keeps the plan name while the dialog animates closed.
  const [shownTier, setShownTier] = useState<PaidTier | null>(tier)
  if (tier && tier !== shownTier) setShownTier(tier)
  const name = shownTier ? t(tierNames[shownTier]) : ""
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
      new Date(value)
    )
  const upgrade = preview?.kind === SubscriptionChangeKind.Upgrade
  const byTransfer = preview?.method === "BankTransfer"
  const busy = changeState.isLoading || isStartingTransfer

  async function confirm() {
    if (!tier || !preview) return
    if (byTransfer) {
      onPayByTransfer(tier)
      return
    }
    setConfirmError(null)
    try {
      await change({
        tier,
        idempotencyKey: requestKey.current ?? crypto.randomUUID(),
      }).unwrap()
      onChanged(
        t(upgrade ? "billing.change.upgraded" : "billing.change.scheduled")
          .replace("{plan}", name)
          .replace("{date}", date(preview.effectiveAt))
      )
    } catch (reason: unknown) {
      setConfirmError(getApiErrorMessage(reason, t("billing.change.failed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !busy) {
          setConfirmError(null)
          onClose()
        }
      }}
      open={tier !== null}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {t(
              preview && !upgrade
                ? "billing.change.downgradeTitle"
                : "billing.upgradeTo"
            ).replace("{plan}", name)}
          </DialogTitle>
          <DialogDescription>
            {t(
              preview && !upgrade
                ? "billing.change.downgradeDescription"
                : "billing.change.upgradeDescription"
            )}
          </DialogDescription>
        </DialogHeader>

        {!preview && !previewFailed ? (
          <Skeleton className="h-20 w-full" />
        ) : null}
        {preview ? (
          <dl
            className="space-y-2 rounded-lg border border-border p-4 text-sm"
            data-testid="tier-change-preview"
          >
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">
                {t("billing.change.dueNow")}
              </dt>
              <dd className="font-semibold tabular-nums">
                {byTransfer && preview.amountDueNowVnd
                  ? formatMoney(preview.amountDueNowVnd, "VND", locale)
                  : formatMoney(preview.amountDueNow, preview.currency, locale)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">
                {t("billing.change.startsOn")}
              </dt>
              <dd className="font-medium">
                {upgrade ? t("billing.change.now") : date(preview.effectiveAt)}
              </dd>
            </div>
            <p className="pt-1 text-xs leading-5 text-muted-foreground">
              {upgrade
                ? t(
                    byTransfer
                      ? "billing.change.transferNote"
                      : "billing.change.prorationNote"
                  )
                : t("billing.change.downgradeNote").replace(
                    "{date}",
                    date(preview.effectiveAt)
                  )}
            </p>
          </dl>
        ) : null}
        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}

        <DialogFooter>
          <Button
            disabled={busy}
            onClick={() => {
              setConfirmError(null)
              onClose()
            }}
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button disabled={!preview || busy} onClick={() => void confirm()}>
            {busy
              ? t("billing.change.working")
              : byTransfer
                ? t("billing.change.payByTransfer")
                : preview && !upgrade
                  ? t("billing.change.confirmDowngrade")
                  : t("billing.change.confirmUpgrade")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
