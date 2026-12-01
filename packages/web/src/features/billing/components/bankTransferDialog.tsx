"use client"

import { useEffect, useState } from "react"
import { Check, CheckCircle2, Copy, RefreshCw, TimerOff } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Spinner,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  PaymentStatus,
  type BankTransferResponse,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** Seconds left until <paramref name="expiresAt"/>, refreshed every second while the dialog is open. */
function useSecondsLeft(expiresAt: string | undefined) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!expiresAt) return
    const timer = window.setInterval(() => setNow(Date.now()), 1_000)
    return () => window.clearInterval(timer)
  }, [expiresAt])
  return expiresAt
    ? Math.max(0, Math.floor((new Date(expiresAt).getTime() - now) / 1_000))
    : 0
}

function CopyValue({
  label,
  value,
  display,
  emphasis = false,
}: Readonly<{
  label: string
  value: string
  display?: string
  emphasis?: boolean
}>) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1_600)
    return () => window.clearTimeout(timer)
  }, [copied])
  return (
    <div
      className={`flex items-center justify-between gap-3 py-2.5 ${emphasis ? "-mx-3 rounded-md bg-primary/8 px-3" : ""}`}
    >
      <div className="min-w-0">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd
          className={`mt-0.5 break-all tabular-nums ${emphasis ? "font-mono text-base font-semibold tracking-wide text-foreground" : "text-sm font-medium text-foreground"}`}
        >
          {display ?? value}
        </dd>
      </div>
      <Button
        aria-label={`${t(copied ? "billing.transfer.copied" : "billing.transfer.copy")}: ${label}`}
        className="shrink-0 text-muted-foreground hover:text-foreground"
        onClick={() => {
          void navigator.clipboard?.writeText(value).then(() => setCopied(true))
        }}
        size="icon-sm"
        title={t(copied ? "billing.transfer.copied" : "billing.transfer.copy")}
        type="button"
        variant="ghost"
      >
        {copied ? (
          <Check aria-hidden="true" className="text-success" />
        ) : (
          <Copy aria-hidden="true" />
        )}
      </Button>
    </div>
  )
}

/**
 * The open bank transfer: scan the VietQR, or copy account, amount and memo by hand. The parent polls the
 * transfer; this view switches to success when the bank-feed webhook marks it paid.
 */
export function BankTransferDialog({
  transfer,
  planLabel,
  busy,
  error,
  onCancel,
  onClose,
  onRestart,
}: Readonly<{
  transfer: BankTransferResponse | null
  planLabel: string
  busy: boolean
  error: string | null
  onCancel: () => void
  onClose: () => void
  onRestart: () => void
}>) {
  const { locale, t } = useLocale()
  const secondsLeft = useSecondsLeft(transfer?.expiresAt)
  const paid = transfer?.status === PaymentStatus.Succeeded
  const closed = transfer?.status === PaymentStatus.Failed
  const expired = !paid && !closed && secondsLeft === 0
  const amount = transfer
    ? new Intl.NumberFormat(locale, {
        style: "currency",
        currency: transfer.currency,
        maximumFractionDigits: 0,
      }).format(transfer.amount)
    : ""
  const clock = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open={transfer !== null}
    >
      <DialogContent className="gap-5 sm:max-w-3xl">
        {paid ? (
          <div
            className="flex flex-col items-center gap-3 py-6 text-center"
            role="status"
          >
            <CheckCircle2 aria-hidden="true" className="size-12 text-success" />
            <DialogHeader className="items-center">
              <DialogTitle className="text-lg">
                {t("billing.transfer.paid")}
              </DialogTitle>
              <DialogDescription>
                {t("billing.transfer.paidDescription").replace(
                  "{plan}",
                  planLabel
                )}
              </DialogDescription>
            </DialogHeader>
            <Button className="mt-2" onClick={onClose} type="button">
              {t("billing.transfer.done")}
            </Button>
          </div>
        ) : transfer ? (
          <>
            <DialogHeader>
              <DialogTitle>{t("billing.transfer.dialogTitle")}</DialogTitle>
              <DialogDescription>
                {t("billing.transfer.dialogDescription")}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:items-start">
              <div className="flex flex-col items-center gap-3">
                <div
                  className={`relative overflow-hidden rounded-lg border border-border bg-white p-2 ${expired || closed ? "opacity-40" : ""}`}
                >
                  {/* The QR comes from VietQR (validated host); it encodes the same account, amount and memo as below. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={t("billing.transfer.qrAlt").replace(
                      "{amount}",
                      amount
                    )}
                    className="size-56 object-contain"
                    height={224}
                    src={transfer.qrImageUrl}
                    width={224}
                  />
                </div>
                {closed ? (
                  <p
                    className="text-center text-sm text-muted-foreground"
                    role="status"
                  >
                    {t("billing.transfer.cancelled")}
                  </p>
                ) : expired ? (
                  <p
                    className="flex items-center gap-1.5 text-center text-sm text-warning-foreground"
                    role="status"
                  >
                    <TimerOff aria-hidden="true" className="size-4" />
                    {t("billing.transfer.expired")}
                  </p>
                ) : (
                  <p
                    aria-live="polite"
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                    role="status"
                  >
                    <Spinner aria-hidden="true" className="size-3.5" />
                    {t("billing.transfer.waiting")}
                    <span className="font-medium tabular-nums text-foreground">
                      {clock}
                    </span>
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <dl className="divide-y divide-border/70">
                  <div className="py-2.5">
                    <dt className="text-xs text-muted-foreground">
                      {t("billing.transfer.bank")}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium">
                      {transfer.bankName}
                    </dd>
                  </div>
                  <CopyValue
                    label={t("billing.transfer.account")}
                    value={transfer.accountNumber}
                  />
                  <div className="py-2.5">
                    <dt className="text-xs text-muted-foreground">
                      {t("billing.transfer.holder")}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium">
                      {transfer.accountHolder}
                    </dd>
                  </div>
                  <CopyValue
                    display={amount}
                    label={t("billing.transfer.amount")}
                    value={String(transfer.amount)}
                  />
                  <CopyValue
                    emphasis
                    label={t("billing.transfer.memo")}
                    value={transfer.paymentCode}
                  />
                </dl>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  {t("billing.transfer.memoHint")}
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {t("billing.transfer.oneTimeNotice").replace(
                    "{plan}",
                    planLabel
                  )}
                </p>
              </div>
            </div>

            {error ? (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            ) : null}

            <DialogFooter>
              {expired || closed ? (
                <Button disabled={busy} onClick={onRestart} type="button">
                  <RefreshCw aria-hidden="true" />
                  {t("billing.transfer.newQr")}
                </Button>
              ) : (
                <Button
                  disabled={busy}
                  onClick={onCancel}
                  type="button"
                  variant="outline"
                >
                  {t("billing.transfer.cancel")}
                </Button>
              )}
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
