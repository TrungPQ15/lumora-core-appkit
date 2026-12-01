import type { Subscriber } from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"
import {
  SubscriptionPlan,
  SubscriptionTier,
  tierRank,
  type PaidTier,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"

/** What the form for setting a plan by hand holds; `until` is the `yyyy-mm-dd` of its date input. */
export type GrantForm = Readonly<{
  tier: PaidTier
  plan: SubscriptionPlan
  until: string
}>

export const monthsOf: Record<SubscriptionPlan, number> = {
  [SubscriptionPlan.OneMonth]: 1,
  [SubscriptionPlan.SixMonths]: 6,
  [SubscriptionPlan.OneYear]: 12,
}

/** The day of a moment in the viewer's time zone, as a date input writes it. */
export function localDate(date: Date) {
  const two = (value: number) => String(value).padStart(2, "0")
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}

export function dateAfter(months: number, from = new Date()) {
  const date = new Date(from)
  date.setMonth(date.getMonth() + months)
  return localDate(date)
}

/** An account with running access starts from what it has; any other starts a new period today. */
export function initialGrantForm(
  current: Subscriber | null,
  now = new Date()
): GrantForm {
  const tier =
    current && current.tier !== SubscriptionTier.Free
      ? current.tier
      : SubscriptionTier.Pro
  const plan = current?.plan ?? SubscriptionPlan.OneMonth
  return {
    tier,
    plan,
    until: current?.isActive
      ? localDate(new Date(current.expiresAt))
      : dateAfter(monthsOf[plan], now),
  }
}

/** The paid-until date for a billing period: the account's own date for its own period, otherwise counted from today. */
export function untilForPlan(
  plan: SubscriptionPlan,
  current: Subscriber | null,
  now = new Date()
) {
  return current?.isActive && current.plan === plan
    ? localDate(new Date(current.expiresAt))
    : dateAfter(monthsOf[plan], now)
}

/** The moment access ends: untouched, the account keeps its exact end; a chosen day runs to its last second. */
export function expiryOf(until: string, current: Subscriber | null) {
  return current?.isActive && until === localDate(new Date(current.expiresAt))
    ? current.expiresAt
    : new Date(`${until}T23:59:59`).toISOString()
}

/** What saving takes away from an account with running access. */
export function grantWarnings(form: GrantForm, current: Subscriber | null) {
  const running = current?.isActive ? current : null
  return {
    downgrade:
      Boolean(running) && tierRank(form.tier) < tierRank(running!.tier),
    shortened:
      Boolean(running) &&
      form.until !== "" &&
      form.until < localDate(new Date(running!.expiresAt)),
    dropsScheduledChange: Boolean(
      running?.scheduledTier && running.scheduledTierAt
    ),
  }
}

export function keepsPlan(form: GrantForm, current: Subscriber) {
  return (
    form.tier === current.tier &&
    form.plan === current.plan &&
    form.until === localDate(new Date(current.expiresAt))
  )
}
