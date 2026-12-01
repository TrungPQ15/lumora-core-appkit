import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import {
  SubscriptionPlan,
  SubscriptionTier,
  type SubscriptionOffersResponse,
  type TierAllowance,
} from "./billingContracts"

export const tierTaglines: Record<SubscriptionTier, MessageKey> = {
  [SubscriptionTier.Free]: "billing.tier.freeTagline",
  [SubscriptionTier.Pro]: "billing.tier.proTagline",
  [SubscriptionTier.Max]: "billing.tier.maxTagline",
  [SubscriptionTier.Ultra]: "billing.tier.ultraTagline",
}

export const periodLabels: Record<SubscriptionPlan, MessageKey> = {
  [SubscriptionPlan.OneMonth]: "billing.period.month",
  [SubscriptionPlan.SixMonths]: "billing.period.sixMonths",
  [SubscriptionPlan.OneYear]: "billing.period.year",
}

export const billedLabels: Record<number, MessageKey> = {
  1: "billing.billedAmountMonthly",
  6: "billing.billedAmountSixMonths",
  12: "billing.billedAmountYearly",
}

/** A tier's allowance from the offers; Pro is the base (1×) when the API leaves it out. */
export function allowanceOf(
  offers: Pick<SubscriptionOffersResponse, "allowances">,
  tier: SubscriptionTier
): TierAllowance {
  return (
    offers.allowances.find((value) => value.tier === tier) ?? {
      tier,
      sessionMultiplier: 1,
      weeklyMultiplier: 1,
    }
  )
}

/** A multiple of Pro as people say it: below 1 as a share ("10%"), otherwise as times ("5×"). */
export function formatMultiple(value: number, locale: string) {
  return value < 1
    ? new Intl.NumberFormat(locale, {
        style: "percent",
        maximumFractionDigits: 1,
      }).format(value)
    : `${value.toLocaleString(locale, { maximumFractionDigits: 2 })}×`
}

/**
 * One line on how much chat a tier allows, in Claude's terms. Every tier has a session and a weekly allowance; each is
 * a multiple of Pro's ("10% of Pro usage…", "5× Pro usage every 5 hours and every week").
 */
export function tierUsageLine(
  allowance: TierAllowance,
  sessionHours: number,
  t: (key: MessageKey) => string,
  locale: string
) {
  const hours = String(sessionHours)
  const { sessionMultiplier: session, weeklyMultiplier: week } = allowance
  if (session === 1 && week === 1)
    return t("billing.tier.proUsage").replace("{hours}", hours)
  if (session !== week)
    return t("billing.tier.splitUsage")
      .replace("{session}", formatMultiple(session, locale))
      .replace("{week}", formatMultiple(week, locale))
      .replace("{hours}", hours)
  // The messages place the unit themselves: "10% of Pro…", "5× Pro…", "Gấp 5 lần Pro…".
  return week < 1
    ? t("billing.tier.shareUsage")
        .replace("{times}", formatMultiple(week, locale))
        .replace("{hours}", hours)
    : t("billing.tier.multipleUsage")
        .replace(
          "{times}",
          week.toLocaleString(locale, { maximumFractionDigits: 2 })
        )
        .replace("{hours}", hours)
}

export function formatMoney(amount: number, currency: string, locale: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount)
}
