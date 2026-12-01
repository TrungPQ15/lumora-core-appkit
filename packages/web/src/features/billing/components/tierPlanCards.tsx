"use client"

import type { ReactNode } from "react"
import { Check, ChevronDown, Minus } from "lucide-react"
import {
  Badge,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ToggleGroup,
  ToggleGroupItem,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  SubscriptionPlan,
  SubscriptionTier,
  type PaidTier,
  type SubscriptionOffersResponse,
  type SubscriptionTierOffer,
  type TierAllowance,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import {
  planPrice,
  premiumUpgrades,
} from "@trungpq15/lumora-core-web/features/billing/model/billingPlans"
import {
  allowanceOf,
  billedLabels,
  formatMoney,
  periodLabels,
  tierTaglines,
  tierUsageLine,
} from "@trungpq15/lumora-core-web/features/billing/model/tierPresentation"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import type { BillingPlanFeature } from "@trungpq15/lumora-core-web/features/product/lumoraProduct"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type TierPlanCardsProps = Readonly<{
  offers: SubscriptionOffersResponse | undefined
  isLoading: boolean
  loadError: string | null
  period: SubscriptionPlan
  onPeriodChange: (period: SubscriptionPlan) => void
  features: readonly BillingPlanFeature[]
  /** Null when the viewer may not buy; the reason is shown under the buttons. */
  onChoose: ((tier: PaidTier) => void) | null
  unavailableReason: string | null
}>

/** The paid tiers for someone on Free: one period switch, a card per tier, and a full comparison below. */
export function TierPlanCards({
  offers,
  isLoading,
  loadError,
  period,
  onPeriodChange,
  features,
  onChoose,
  unavailableReason,
}: TierPlanCardsProps) {
  const { t } = useLocale()
  const periods = offers?.tiers[0]?.plans.map((plan) => plan.plan) ?? []
  const discounts = new Map(
    offers?.tiers[0]?.plans.map((plan) => [
      plan.plan,
      plan.periodDiscountPercent ?? 0,
    ])
  )

  return (
    <section aria-labelledby="billing-plans-title" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            className="text-lg font-semibold text-foreground"
            id="billing-plans-title"
          >
            {t("billing.plansTitle")}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("billing.plansSubtitle")}
          </p>
        </div>
        {periods.length > 1 ? (
          <ToggleGroup
            aria-label={t("billing.period.label")}
            className="rounded-lg border border-border bg-muted/50 p-1"
            onValueChange={(values: unknown[]) => {
              const next = periods.find((value) => values.includes(value))
              if (next) onPeriodChange(next)
            }}
            value={[period]}
          >
            {periods.map((value) => (
              <ToggleGroupItem
                className="h-8 gap-1.5 rounded-md px-3 text-sm data-[pressed]:bg-background data-[pressed]:shadow-sm"
                key={value}
                value={value}
              >
                {t(periodLabels[value])}
                {discounts.get(value) ? (
                  <span className="rounded bg-success/15 px-1 text-[11px] font-semibold text-success">
                    -{discounts.get(value)}%
                  </span>
                ) : null}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        ) : null}
      </div>

      {loadError ? (
        <p className="text-sm text-destructive" role="alert">
          {loadError}
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        {isLoading || !offers
          ? [0, 1, 2].map((index) => (
              <Skeleton className="h-96 rounded-xl" key={index} />
            ))
          : offers.tiers.map((offer) => (
              <TierCard
                features={features}
                key={offer.tier}
                offer={offer}
                onChoose={onChoose}
                period={period}
                allowance={allowanceOf(offers, offer.tier)}
                recommended={offer.tier === SubscriptionTier.Pro}
                sessionHours={offers.sessionWindowHours}
              />
            ))}
      </div>
      {unavailableReason ? (
        <p className="text-center text-xs text-muted-foreground">
          {unavailableReason}
        </p>
      ) : null}

      {offers ? <PlanComparison features={features} offers={offers} /> : null}
    </section>
  )
}

function TierCard({
  offer,
  allowance,
  period,
  sessionHours,
  features,
  onChoose,
  recommended,
}: Readonly<{
  offer: SubscriptionTierOffer
  allowance: TierAllowance
  period: SubscriptionPlan
  sessionHours: number
  features: readonly BillingPlanFeature[]
  onChoose: ((tier: PaidTier) => void) | null
  recommended: boolean
}>) {
  const { locale, t } = useLocale()
  const option =
    offer.plans.find((plan) => plan.plan === period) ?? offer.plans[0]
  const price = option ? planPrice(option, offer.plans) : null
  const tier = offer.tier as PaidTier
  const name = t(tierNames[tier])

  return (
    <article
      className={`flex flex-col rounded-xl border bg-card ${recommended ? "border-primary/40 ring-1 ring-primary/20" : "border-border"}`}
      data-testid={`tier-card-${tier}`}
    >
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{name}</h3>
            <p className="text-sm text-muted-foreground">
              {t(tierTaglines[tier])}
            </p>
          </div>
          {recommended ? <Badge>{t("billing.recommended")}</Badge> : null}
        </div>
        {price && option ? (
          <div className="min-h-16">
            <p className="flex items-baseline gap-1.5">
              <span className="text-3xl font-semibold tracking-tight tabular-nums text-foreground">
                {formatMoney(price.perMonth, price.currency, locale)}
              </span>
              <span className="text-sm text-muted-foreground">
                {t("billing.perMonthTax")}
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {price.total < price.regularTotal
                ? t("billing.firstPeriodThenRegular")
                    .replace(
                      "{amount}",
                      formatMoney(price.total, price.currency, locale)
                    )
                    .replace(
                      "{regular}",
                      formatMoney(price.regularTotal, price.currency, locale)
                    )
                : t(
                    billedLabels[price.durationMonths] ??
                      "billing.billedAmountMonthly"
                  ).replace(
                    "{amount}",
                    formatMoney(price.total, price.currency, locale)
                  )}
            </p>
            {option.promotionName || option.trialDays ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {option.promotionName ? (
                  <Badge variant="outline">{option.promotionName}</Badge>
                ) : null}
                {option.trialDays ? (
                  <Badge variant="outline">
                    {t("billing.trialBadge").replace(
                      "{days}",
                      String(option.trialDays)
                    )}
                  </Badge>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
        <Button
          className="w-full"
          disabled={!onChoose}
          onClick={() => onChoose?.(tier)}
          variant={recommended ? "default" : "outline"}
        >
          {option?.trialDays
            ? t("billing.startTrialDays").replace(
                "{days}",
                String(option.trialDays)
              )
            : t("billing.upgradeTo").replace("{plan}", name)}
        </Button>
      </div>
      <ul className="flex-1 space-y-2.5 border-t border-border/70 p-5 text-sm">
        <FeatureLine>
          {tierUsageLine(allowance, sessionHours, t, locale)}
        </FeatureLine>
        {premiumUpgrades(features).map((feature) => (
          <FeatureLine
            detail={
              typeof feature.premium === "string" ? t(feature.premium) : null
            }
            key={feature.id}
          >
            {t(feature.label)}
          </FeatureLine>
        ))}
        <FeatureLine>
          {t(
            tier === SubscriptionTier.Pro
              ? "billing.everythingInFree"
              : "billing.tier.everythingInPro"
          )}
        </FeatureLine>
      </ul>
    </article>
  )
}

function FeatureLine({
  children,
  detail = null,
}: Readonly<{ children: ReactNode; detail?: string | null }>) {
  return (
    <li className="flex items-start gap-2 text-foreground">
      <Check
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0 text-success"
      />
      <span>
        {children}
        {detail ? (
          <span className="block text-xs text-muted-foreground">{detail}</span>
        ) : null}
      </span>
    </li>
  )
}

/** Every line side by side for Free and each paid tier, folded away until asked for. */
function PlanComparison({
  offers,
  features,
}: Readonly<{
  offers: SubscriptionOffersResponse
  features: readonly BillingPlanFeature[]
}>) {
  const { locale, t } = useLocale()
  const columns = [
    SubscriptionTier.Free,
    ...offers.tiers.map((offer) => offer.tier),
  ]
  const chat = (tier: SubscriptionTier) =>
    tierUsageLine(
      allowanceOf(offers, tier),
      offers.sessionWindowHours,
      t,
      locale
    )
  const cell = (value: boolean | string) =>
    value === false ? (
      <>
        <Minus
          aria-hidden="true"
          className="mx-auto size-4 text-muted-foreground"
        />
        <span className="sr-only">{t("billing.notIncluded")}</span>
      </>
    ) : value === true ? (
      <>
        <Check aria-hidden="true" className="mx-auto size-4 text-success" />
        <span className="sr-only">{t("billing.included")}</span>
      </>
    ) : (
      <span className="text-xs text-muted-foreground">{value}</span>
    )

  return (
    <Collapsible className="rounded-xl border border-border bg-card">
      <CollapsibleTrigger
        className="group flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-5 py-3 text-left text-sm font-medium text-foreground outline-none hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring"
        type="button"
      >
        {t("billing.comparePlans")}
        <ChevronDown
          aria-hidden="true"
          className="size-4 text-muted-foreground transition-transform group-aria-expanded:rotate-180"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-x-auto border-t border-border px-2 pb-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-48">
                {t("billing.compareFeature")}
              </TableHead>
              {columns.map((tier) => (
                <TableHead className="text-center" key={tier}>
                  {t(tierNames[tier])}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>{t("billing.feature.agentChat")}</TableCell>
              {columns.map((tier) => (
                <TableCell
                  className="whitespace-normal text-center text-xs text-muted-foreground"
                  key={tier}
                >
                  {chat(tier)}
                </TableCell>
              ))}
            </TableRow>
            {features
              .filter((feature) => feature.id !== "agentChat")
              .map((feature) => (
                <TableRow key={feature.id}>
                  <TableCell className="whitespace-normal">
                    {t(feature.label)}
                  </TableCell>
                  {columns.map((tier) => {
                    const value =
                      tier === SubscriptionTier.Free
                        ? feature.free
                        : feature.premium
                    return (
                      <TableCell
                        className="whitespace-normal text-center"
                        key={tier}
                      >
                        {cell(typeof value === "string" ? t(value) : value)}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </CollapsibleContent>
    </Collapsible>
  )
}
