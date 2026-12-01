"use client"

import {
  Alert,
  AlertDescription,
} from "@trungpq15/lumora-core-web/components/controls"
import type { Subscriber } from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"
import {
  expiryOf,
  grantWarnings,
  type GrantForm,
} from "@trungpq15/lumora-core-web/features/billing/model/grantForm"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

/** The running plan next to what saving the form gives, with a warning for each thing the account loses. */
export function GrantComparison({
  current,
  form,
}: Readonly<{ current: Subscriber; form: GrantForm }>) {
  const { locale, t } = useLocale()
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
      new Date(value)
    )
  const access = (
    tier: GrantForm["tier"] | Subscriber["tier"],
    until: string
  ) =>
    fillMessage(t("billingAdmin.planUntil"), {
      plan: t(tierNames[tier]),
      date: date(until),
    })
  const warnings = grantWarnings(form, current)
  const messages = [
    warnings.downgrade
      ? fillMessage(t("billingAdmin.grantDowngradeWarning"), {
          from: t(tierNames[current.tier]),
          to: t(tierNames[form.tier]),
        })
      : null,
    warnings.shortened
      ? fillMessage(t("billingAdmin.grantShortenWarning"), {
          date: date(current.expiresAt),
        })
      : null,
    warnings.dropsScheduledChange
      ? t("billingAdmin.grantScheduledWarning")
      : null,
  ].filter((message): message is string => message !== null)

  return (
    <div className="space-y-2" data-testid="grant-comparison">
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-md bg-muted/50 px-3 py-2 text-sm">
        <dt className="text-muted-foreground">
          {t("billingAdmin.grantCurrent")}
        </dt>
        <dd className="tabular-nums">
          {access(current.tier, current.expiresAt)}
        </dd>
        <dt className="text-muted-foreground">
          {t("billingAdmin.grantAfter")}
        </dt>
        <dd className="font-medium tabular-nums">
          {form.until ? access(form.tier, expiryOf(form.until, current)) : "—"}
        </dd>
      </dl>
      {messages.length ? (
        <Alert role="alert" variant="destructive">
          <AlertDescription>
            {messages.map((message) => (
              <p key={message}>{message}</p>
            ))}
          </AlertDescription>
        </Alert>
      ) : null}
    </div>
  )
}
