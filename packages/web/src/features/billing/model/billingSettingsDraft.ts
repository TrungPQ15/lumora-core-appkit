import {
  MULTIPLIER_MAX,
  MULTIPLIER_MIN,
  type BillingSettings,
  type UpdateBillingSettings,
} from "./billingAdminContracts"
import {
  SubscriptionPlan,
  SubscriptionTier,
  paidTiers,
  type PaidTier,
} from "./billingContracts"

/** Tiers whose allowance is a multiple of Pro's; Pro itself is the base (1×). */
export const scaledTiers = [
  SubscriptionTier.Free,
  SubscriptionTier.Max,
  SubscriptionTier.Ultra,
] as const
export type ScaledTier = (typeof scaledTiers)[number]

/** Inputs keep the typed text; numbers are read only to validate, preview and save. */
export type SettingsDraft = {
  tiers: Record<PaidTier, { monthlyPrice: string; isEnabled: boolean }>
  periods: Record<SubscriptionPlan, boolean>
  sixMonthsDiscountPercent: string
  oneYearDiscountPercent: string
  sessionWindowHours: string
  proSessionBudgetUsd: string
  proWeeklyBudgetUsd: string
  /** Each tier's allowance as a multiple of Pro's, per session and per week. */
  allowances: Record<ScaledTier, { session: string; weekly: string }>
  stripeTaxEnabled: boolean
  transferVatEnabled: boolean
  transferVatPercent: string
  trialEnabled: boolean
  trialDays: string
  bankTransferEnabled: boolean
  cardPaymentsEnabled: boolean
  vndPerUsd: string
}

/** Above this share of revenue, a tier's highest model cost is flagged. */
export const MARGIN_WARNING_SHARE = 0.7
const WEEKS_PER_MONTH = 52 / 12
const months: Record<SubscriptionPlan, number> = {
  [SubscriptionPlan.OneMonth]: 1,
  [SubscriptionPlan.SixMonths]: 6,
  [SubscriptionPlan.OneYear]: 12,
}

export function toSettingsDraft(settings: BillingSettings): SettingsDraft {
  const tier = (value: PaidTier) =>
    settings.tiers.find((item) => item.tier === value)
  const limits = settings.limits
  return {
    tiers: Object.fromEntries(
      paidTiers.map((value) => [
        value,
        {
          monthlyPrice: String(tier(value)?.monthlyPrice ?? ""),
          isEnabled: tier(value)?.isEnabled ?? false,
        },
      ])
    ) as SettingsDraft["tiers"],
    periods: Object.fromEntries(
      settings.plans.map((plan) => [plan.plan, plan.isEnabled])
    ) as SettingsDraft["periods"],
    sixMonthsDiscountPercent: String(settings.sixMonthsDiscountPercent),
    oneYearDiscountPercent: String(settings.oneYearDiscountPercent),
    sessionWindowHours: String(limits.sessionWindowHours),
    proSessionBudgetUsd: String(limits.proSessionBudgetUsd),
    proWeeklyBudgetUsd: String(limits.proWeeklyBudgetUsd),
    allowances: Object.fromEntries(
      scaledTiers.map((value) => {
        const allowance = limits.allowances.find((item) => item.tier === value)
        return [
          value,
          {
            session: String(allowance?.sessionMultiplier ?? ""),
            weekly: String(allowance?.weeklyMultiplier ?? ""),
          },
        ]
      })
    ) as SettingsDraft["allowances"],
    stripeTaxEnabled: settings.tax.stripeTaxEnabled,
    transferVatEnabled: settings.tax.transferVatEnabled,
    transferVatPercent: String(settings.tax.transferVatPercent),
    trialEnabled: settings.trialEnabled,
    trialDays: String(settings.trialDays),
    bankTransferEnabled: settings.bankTransferEnabled,
    cardPaymentsEnabled: settings.cardPaymentsEnabled,
    vndPerUsd: String(settings.vndPerUsd || 26_000),
  }
}

export function discountOf(draft: SettingsDraft, plan: SubscriptionPlan) {
  return plan === SubscriptionPlan.SixMonths
    ? Number(draft.sixMonthsDiscountPercent)
    : plan === SubscriptionPlan.OneYear
      ? Number(draft.oneYearDiscountPercent)
      : 0
}

/** Monthly price × months, less the period discount, rounded to cents (as the API prices it). */
export function draftPeriodPrice(
  draft: SettingsDraft,
  tier: PaidTier,
  plan: SubscriptionPlan
) {
  const monthly = Number(draft.tiers[tier].monthlyPrice)
  return (
    Math.round(monthly * months[plan] * (100 - discountOf(draft, plan))) / 100
  )
}

/** How many times Pro's allowance a tier gets; Pro is 1. */
export function draftMultiplier(
  draft: SettingsDraft,
  tier: SubscriptionTier,
  weekly: boolean
) {
  if (tier === SubscriptionTier.Pro) return 1
  const allowance = draft.allowances[tier]
  return Number(weekly ? allowance.weekly : allowance.session)
}

/** A tier's model-cost allowance (USD) per session or per week: Pro's times the tier's multiplier. */
export function draftBudget(
  draft: SettingsDraft,
  tier: SubscriptionTier,
  weekly: boolean
) {
  return (
    Number(weekly ? draft.proWeeklyBudgetUsd : draft.proSessionBudgetUsd) *
    draftMultiplier(draft, tier, weekly)
  )
}

/** The model cost of one account per month if it uses every weekly allowance. */
export function draftMonthlyCost(draft: SettingsDraft, tier: SubscriptionTier) {
  return draftBudget(draft, tier, true) * WEEKS_PER_MONTH
}

export type MarginRow = Readonly<{
  tier: PaidTier
  plan: SubscriptionPlan
  revenuePerMonth: number
  maxModelCostPerMonth: number
  share: number
  warning: boolean
}>

/** For each tier and period: the revenue per month next to the model cost if every weekly allowance is used. */
export function marginRows(draft: SettingsDraft): MarginRow[] {
  return paidTiers.flatMap((tier) =>
    [
      SubscriptionPlan.OneMonth,
      SubscriptionPlan.SixMonths,
      SubscriptionPlan.OneYear,
    ].map((plan) => {
      const revenuePerMonth = draftPeriodPrice(draft, tier, plan) / months[plan]
      const maxModelCostPerMonth = draftMonthlyCost(draft, tier)
      const share =
        revenuePerMonth > 0
          ? maxModelCostPerMonth / revenuePerMonth
          : Number.POSITIVE_INFINITY
      return {
        tier,
        plan,
        revenuePerMonth,
        maxModelCostPerMonth,
        share,
        warning: share > MARGIN_WARNING_SHARE,
      }
    })
  )
}

const between = (value: string, min: number, max: number, integer = false) => {
  const number = Number(value)
  return (
    value.trim() !== "" &&
    Number.isFinite(number) &&
    number >= min &&
    number <= max &&
    (!integer || Number.isInteger(number))
  )
}

const hasAtMostTwoDecimals = (value: string) =>
  Math.abs(Math.round(Number(value) * 100) - Number(value) * 100) < 1e-6

/** The request the API accepts, or null while any input is out of range. */
export function toSettingsRequest(
  draft: SettingsDraft,
  version: number
): UpdateBillingSettings | null {
  const valid =
    paidTiers.every((tier) =>
      between(draft.tiers[tier].monthlyPrice, 5, 10_000)
    ) &&
    paidTiers.some((tier) => draft.tiers[tier].isEnabled) &&
    Object.values(draft.periods).some(Boolean) &&
    between(draft.sixMonthsDiscountPercent, 0, 50, true) &&
    between(draft.oneYearDiscountPercent, 0, 50, true) &&
    paidTiers.every((tier) =>
      [SubscriptionPlan.SixMonths, SubscriptionPlan.OneYear].every(
        (plan) => draftPeriodPrice(draft, tier, plan) <= 10_000
      )
    ) &&
    between(draft.sessionWindowHours, 1, 24, true) &&
    between(draft.proSessionBudgetUsd, 0.01, 10_000) &&
    between(draft.proWeeklyBudgetUsd, 0.01, 10_000) &&
    Number(draft.proWeeklyBudgetUsd) >= Number(draft.proSessionBudgetUsd) &&
    scaledTiers.every((tier) =>
      [draft.allowances[tier].session, draft.allowances[tier].weekly].every(
        (value) =>
          between(value, MULTIPLIER_MIN, MULTIPLIER_MAX) &&
          hasAtMostTwoDecimals(value)
      )
    ) &&
    between(draft.transferVatPercent, 0, 30) &&
    between(draft.trialDays, 1, 90, true) &&
    between(draft.vndPerUsd, 1_000, 100_000)
  if (!valid) return null
  return {
    plans: [
      SubscriptionPlan.OneMonth,
      SubscriptionPlan.SixMonths,
      SubscriptionPlan.OneYear,
    ].map((plan) => ({ plan, isEnabled: draft.periods[plan] })),
    tiers: paidTiers.map((tier) => ({
      tier,
      monthlyPrice: Number(draft.tiers[tier].monthlyPrice),
      isEnabled: draft.tiers[tier].isEnabled,
    })),
    sixMonthsDiscountPercent: Number(draft.sixMonthsDiscountPercent),
    oneYearDiscountPercent: Number(draft.oneYearDiscountPercent),
    limits: {
      sessionWindowHours: Number(draft.sessionWindowHours),
      proSessionBudgetUsd: Number(draft.proSessionBudgetUsd),
      proWeeklyBudgetUsd: Number(draft.proWeeklyBudgetUsd),
      allowances: scaledTiers.map((tier) => ({
        tier,
        sessionMultiplier: Number(draft.allowances[tier].session),
        weeklyMultiplier: Number(draft.allowances[tier].weekly),
      })),
    },
    tax: {
      stripeTaxEnabled: draft.stripeTaxEnabled,
      transferVatEnabled: draft.transferVatEnabled,
      transferVatPercent: Number(draft.transferVatPercent),
    },
    trialEnabled: draft.trialEnabled,
    trialDays: Number(draft.trialDays),
    bankTransferEnabled: draft.bankTransferEnabled,
    cardPaymentsEnabled: draft.cardPaymentsEnabled,
    vndPerUsd: Number(draft.vndPerUsd),
    version,
  }
}
