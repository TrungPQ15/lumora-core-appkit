"use client"

import { skipToken } from "@reduxjs/toolkit/query"
import {
  Badge,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import { useSubscriberPaymentsQuery } from "@trungpq15/lumora-core-web/features/billing/api/billingAdminApi"
import type { Subscriber } from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"
import { PaymentStatus } from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import {
  formatMoney,
  periodLabels,
} from "@trungpq15/lumora-core-web/features/billing/model/tierPresentation"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export const accessMethodNames: Record<string, MessageKey> = {
  Stripe: "billingAdmin.method.Stripe",
  BankTransfer: "billingAdmin.method.BankTransfer",
  Manual: "billingAdmin.method.Manual",
  Simulated: "billingAdmin.method.Simulated",
}

/** One account's payments and manual grants, newest first, with who recorded each grant and why. */
export function SubscriberHistorySheet({
  subscriber,
  onClose,
}: Readonly<{ subscriber: Subscriber | null; onClose: () => void }>) {
  const { locale, t } = useLocale()
  const history = useSubscriberPaymentsQuery(subscriber?.userId ?? skipToken)
  const time = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))
  return (
    <Sheet
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open={subscriber !== null}
    >
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        {subscriber ? (
          <>
            <SheetHeader>
              <SheetTitle>{subscriber.fullName ?? subscriber.email}</SheetTitle>
              <SheetDescription>
                {t("billingAdmin.historyDescription")}
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-3 px-4 pb-6">
              {history.isLoading ? <Skeleton className="h-24 w-full" /> : null}
              {history.isError ? (
                <p className="text-sm text-destructive" role="alert">
                  {getApiErrorMessage(
                    history.error,
                    t("billingAdmin.loadFailed")
                  )}
                </p>
              ) : null}
              {history.currentData?.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  {t("billingAdmin.historyEmpty")}
                </p>
              ) : null}
              <ol className="space-y-3">
                {history.currentData?.map((payment) => (
                  <li
                    className="rounded-lg border border-border p-3 text-sm"
                    key={payment.paymentId}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium">
                        {payment.isUpgrade
                          ? t("billing.upgradeTo").replace(
                              "{plan}",
                              t(tierNames[payment.tier])
                            )
                          : `${t(tierNames[payment.tier])} · ${t(periodLabels[payment.plan])}`}
                      </span>
                      <Badge
                        variant={
                          payment.status === PaymentStatus.Succeeded
                            ? "success"
                            : payment.status === PaymentStatus.Failed
                              ? "muted"
                              : "warning"
                        }
                      >
                        {t(
                          accessMethodNames[payment.method] ??
                            "billingAdmin.method.Simulated"
                        )}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs tabular-nums text-muted-foreground">
                      {time(payment.createdAt)} ·{" "}
                      {formatMoney(payment.amount, payment.currency, locale)}
                    </p>
                    {payment.note ? (
                      <p className="mt-2 rounded-md bg-muted/50 px-2 py-1.5 text-xs leading-5">
                        {payment.note}
                      </p>
                    ) : null}
                    {payment.recordedBy ? (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {t("billingAdmin.recordedBy").replace(
                          "{email}",
                          payment.recordedBy
                        )}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
