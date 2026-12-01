import type { BillingPlanFeature } from "@trungpq15/lumora-core-web/features/product/lumoraProduct"
import {
  SubscriptionPlan,
  type SubscriptionPlanResponse,
} from "./billingContracts"

/** What every Lumora product offers on both plans. Products add their own lines through `billingFeatures`. */
export const coreBillingFeatures: readonly BillingPlanFeature[] = [
  {
    id: "agentChat",
    label: "billing.feature.agentChat",
    free: true,
    premium: true,
  },
  {
    id: "helpCenter",
    label: "billing.feature.helpCenter",
    free: true,
    premium: true,
  },
]

/** Lines where Premium gives more come first, so the cards lead with the reasons to upgrade. */
export function comparePlanFeatures(
  product: readonly BillingPlanFeature[] = []
): BillingPlanFeature[] {
  const all = [...product, ...coreBillingFeatures]
  const upgrades = all.filter((feature) => feature.premium !== feature.free)
  return [
    ...upgrades,
    ...all.filter((feature) => feature.premium === feature.free),
  ]
}

/** The lines Premium adds or improves over Free. */
export function premiumUpgrades(
  features: readonly BillingPlanFeature[]
): BillingPlanFeature[] {
  return features.filter(
    (feature) => feature.premium !== feature.free && feature.premium !== false
  )
}

export type PlanPrice = Readonly<{
  /** What the first period costs (a campaign price when one runs). */
  total: number
  /** The regular price of every later period. */
  regularTotal: number
  perMonth: number
  /** Saving of the regular price against paying monthly, in whole percent; 0 for the monthly plan. */
  savingsPercent: number
  currency: string
  durationMonths: number
}>

export function planPrice(
  option: SubscriptionPlanResponse,
  plans: readonly SubscriptionPlanResponse[]
): PlanPrice {
  const total = option.discountedAmount ?? option.amount
  const monthly = plans.find(
    (item) =>
      item.plan === SubscriptionPlan.OneMonth &&
      item.currency === option.currency
  )
  const regularPerMonth = option.amount / option.durationMonths
  const savingsPercent =
    monthly && option.durationMonths > 1
      ? Math.max(0, Math.round((1 - regularPerMonth / monthly.amount) * 100))
      : 0
  return {
    total,
    regularTotal: option.amount,
    perMonth: total / option.durationMonths,
    savingsPercent,
    currency: option.currency,
    durationMonths: option.durationMonths,
  }
}
