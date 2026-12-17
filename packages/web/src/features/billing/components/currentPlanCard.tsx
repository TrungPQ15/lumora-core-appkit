"use client"

import { ExternalLink, RefreshCw } from "lucide-react"
import {
  Badge,
  Button,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  SubscriptionTier,
  type BillingSubscriptionResponse,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import {
  describeAccessDate,
  describeBillingStatus,
} from "@trungpq15/lumora-core-web/features/billing/model/billingPresentation"
import {
  periodLabels,
  tierTaglines,
} from "@trungpq15/lumora-core-web/features/billing/model/tierPresentation"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const accessMethodLabels: Record<string, MessageKey> = {
  Stripe: "billing.billedByStripe",
  BankTransfer: "billing.paidByTransfer",
  Manual: "billing.paidManually",
  Simulated: "billing.paidByTransfer",
}

type CurrentPlanCardProps = Readonly<{
  subscription: BillingSubscriptionResponse | undefined
  isLoading: boolean
  error: string | null
  isRetrying: boolean
  onRetry: () => void
  /** Opens the Stripe portal; null when the account has no Stripe subscription or may not manage it. */
  onManage: (() => void) | null
  isRedirectingToPortal: boolean
  /** Buys another period of the current plan by bank transfer; null when not offered (yet). */
  onExtend: (() => void) | null
  /** When a plan paid by transfer can be renewed, if that is still ahead; null otherwise. */
  renewalOpensOn?: string | null
}>

/** The plan in force: its name, period, status, the next date, how it is paid, and what to do with it. */
export function CurrentPlanCard({
  subscription,
  isLoading,
  error,
  isRetrying,
  onRetry,
  onManage,
  isRedirectingToPortal,
  onExtend,
  renewalOpensOn = null,
}: CurrentPlanCardProps) {
  const { locale, t } = useLocale()
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
      new Date(value)
    )
  const tier = subscription?.tier ?? SubscriptionTier.Free
  const paid = !!subscription?.isActive && tier !== SubscriptionTier.Free
  const status =
    subscription && paid ? describeBillingStatus(subscription) : null

  return (
    <section
      aria-labelledby="billing-current-plan"
      className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5"
    >
      <h2
        className="text-xs font-medium text-muted-foreground"
        id="billing-current-plan"
      >
        {t("billing.currentPlan")}
      </h2>
      {isLoading ? <Skeleton className="h-16 w-2/3" /> : null}
      {error ? (
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
          <Button
            disabled={isRetrying}
            onClick={onRetry}
            size="sm"
            variant="outline"
          >
            <RefreshCw aria-hidden="true" />
            {t("tenants.retry")}
          </Button>
        </div>
      ) : null}
      {subscription && !error ? (
        <>
          <div>
            <p className="flex flex-wrap items-center gap-2">
              <span
                className="text-3xl font-semibold tracking-tight text-foreground"
                data-testid="billing-current-tier"
              >
                {t(tierNames[tier])}
              </span>
              {paid && subscription.plan ? (
                <Badge variant="outline">
                  {t(periodLabels[subscription.plan])}
                </Badge>
              ) : null}
              {status ? (
                <Badge variant={status.variant}>{t(status.label)}</Badge>
              ) : null}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {t(tierTaglines[tier])}
            </p>
          </div>

          {paid ? (
            <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">
                  {t(describeAccessDate(subscription))}
                </dt>
                <dd className="font-medium tabular-nums">
                  {subscription.expiresAt ? date(subscription.expiresAt) : "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  {t("billing.paymentMethod")}
                </dt>
                <dd className="font-medium">
                  {t(
                    accessMethodLabels[subscription.accessMethod ?? ""] ??
                      "billing.paidByTransfer"
                  )}
                </dd>
              </div>
            </dl>
          ) : null}

          {paid &&
          subscription.scheduledTier &&
          subscription.scheduledTierAt ? (
            <p
              className="rounded-lg bg-muted/50 px-3 py-2 text-sm text-foreground"
              role="status"
            >
              {t("billing.scheduledChange")
                .replace("{plan}", t(tierNames[subscription.scheduledTier]))
                .replace("{date}", date(subscription.scheduledTierAt))}
            </p>
          ) : null}
          {subscription.cancelAtPeriodEnd && paid ? (
            <p className="text-sm text-muted-foreground">
              {t("billing.cancelScheduled")}
            </p>
          ) : null}
          {subscription.billingStatus === "past_due" ||
          subscription.billingStatus === "unpaid" ? (
            <p className="text-sm text-destructive" role="alert">
              {t("billing.paymentIssue")}
            </p>
          ) : null}

          {onManage || onExtend ? (
            <div className="mt-auto flex flex-wrap gap-2 pt-1">
              {onExtend ? (
                <Button onClick={onExtend} size="sm">
                  {t("billing.extendPlan")}
                </Button>
              ) : null}
              {onManage ? (
                <Button
                  disabled={isRedirectingToPortal}
                  onClick={onManage}
                  size="sm"
                  variant="outline"
                >
                  {isRedirectingToPortal
                    ? t("billing.redirecting")
                    : t("billing.manageBilling")}
                  <ExternalLink aria-hidden="true" />
                </Button>
              ) : null}
            </div>
          ) : null}
          {onManage ? (
            <p className="text-xs leading-5 text-muted-foreground">
              {t("billing.manageHint")}
            </p>
          ) : null}
          {onExtend && subscription.expiresAt ? (
            <p className="text-xs leading-5 text-muted-foreground">
              {t("billing.extendHint").replace(
                "{date}",
                date(subscription.expiresAt)
              )}
            </p>
          ) : null}
          {!onExtend && renewalOpensOn ? (
            <p className="text-xs leading-5 text-muted-foreground">
              {t("billing.renewLaterHint").replace(
                "{date}",
                date(renewalOpensOn)
              )}
            </p>
          ) : null}
        </>
      ) : null}
    </section>
  )
}
