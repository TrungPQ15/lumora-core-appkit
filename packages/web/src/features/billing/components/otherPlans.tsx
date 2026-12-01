"use client"

import { Badge, Button } from "@trungpq15/lumora-core-web/components/controls"
import {
  SubscriptionPlan,
  tierRank,
  type BillingSubscriptionResponse,
  type PaidTier,
  type SubscriptionOffersResponse,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import {
  allowanceOf,
  formatMoney,
  tierTaglines,
  tierUsageLine,
} from "@trungpq15/lumora-core-web/features/billing/model/tierPresentation"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export type TierChoice = Readonly<{
  tier: PaidTier
  kind: "upgrade" | "downgrade" | "renew"
}>

type OtherPlansProps = Readonly<{
  subscription: BillingSubscriptionResponse
  offers: SubscriptionOffersResponse
  /** Card subscriptions can book a lower plan for the renewal; others renew into it by transfer. */
  canScheduleDowngrade: boolean
  /** Plans paid by transfer can renew into a lower plan when transfers are offered. */
  canRenewByTransfer: boolean
  onChoose: ((choice: TierChoice) => void) | null
}>

/**
 * The other paid plans for someone who already pays: higher ones first, each with what it adds and the one action
 * that fits (upgrade now, switch at renewal, or renew into it).
 */
export function OtherPlans({
  subscription,
  offers,
  canScheduleDowngrade,
  canRenewByTransfer,
  onChoose,
}: OtherPlansProps) {
  const { locale, t } = useLocale()
  const current = subscription.tier
  const period = subscription.plan ?? SubscriptionPlan.OneMonth
  const others = offers.tiers
    .filter((offer) => offer.tier !== current)
    .sort((left, right) => tierRank(right.tier) - tierRank(left.tier))
  if (!others.length) return null

  return (
    <section
      aria-labelledby="billing-other-plans"
      className="rounded-xl border border-border bg-card"
    >
      <div className="px-5 pt-5 pb-3">
        <h2
          className="text-base font-semibold text-foreground"
          id="billing-other-plans"
        >
          {t("billing.otherPlansTitle")}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("billing.otherPlansHint")}
        </p>
      </div>
      <ul className="divide-y divide-border">
        {others.map((offer) => {
          const tier = offer.tier as PaidTier
          const higher = tierRank(tier) > tierRank(current)
          const option =
            offer.plans.find((plan) => plan.plan === period) ?? offer.plans[0]
          const scheduled = subscription.scheduledTier === tier
          const kind = higher
            ? "upgrade"
            : canScheduleDowngrade
              ? "downgrade"
              : canRenewByTransfer
                ? "renew"
                : null
          const name = t(tierNames[tier])
          return (
            <li
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              data-testid={`other-plan-${tier}`}
              key={tier}
            >
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 font-medium text-foreground">
                  {name}
                  {scheduled && subscription.scheduledTierAt ? (
                    <Badge variant="outline">
                      {t("billing.startsOn").replace(
                        "{date}",
                        new Intl.DateTimeFormat(locale, {
                          dateStyle: "medium",
                        }).format(new Date(subscription.scheduledTierAt))
                      )}
                    </Badge>
                  ) : null}
                </p>
                <p className="text-sm text-muted-foreground">
                  {tierUsageLine(
                    allowanceOf(offers, tier),
                    offers.sessionWindowHours,
                    t,
                    locale
                  )}{" "}
                  · {t(tierTaglines[tier])}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {option ? (
                  <span className="text-sm tabular-nums text-muted-foreground">
                    {formatMoney(
                      option.amount / option.durationMonths,
                      option.currency,
                      locale
                    )}{" "}
                    {t("billing.perMonthTax")}
                  </span>
                ) : null}
                {kind && !scheduled ? (
                  <Button
                    disabled={!onChoose}
                    onClick={() => onChoose?.({ tier, kind })}
                    size="sm"
                    variant={higher ? "default" : "outline"}
                  >
                    {t(
                      kind === "upgrade"
                        ? "billing.upgradeTo"
                        : kind === "downgrade"
                          ? "billing.switchAtRenewal"
                          : "billing.renewAs"
                    ).replace("{plan}", name)}
                  </Button>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
