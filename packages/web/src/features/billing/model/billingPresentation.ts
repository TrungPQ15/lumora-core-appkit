import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import type { BankTransferReceipt } from "./billingAdminContracts"
import type { SubscriptionResponse } from "./billingContracts"

export type BillingStatusView = {
  label: MessageKey
  variant: "success" | "warning" | "destructive" | "muted"
}

const stripeStatuses: Record<string, BillingStatusView> = {
  active: { label: "billing.statusActive", variant: "success" },
  trialing: { label: "billing.statusTrialing", variant: "success" },
  past_due: { label: "billing.statusPastDue", variant: "warning" },
  unpaid: { label: "billing.statusUnpaid", variant: "destructive" },
  incomplete: { label: "billing.statusIncomplete", variant: "warning" },
  incomplete_expired: { label: "billing.statusCanceled", variant: "muted" },
  paused: { label: "billing.statusPaused", variant: "muted" },
  canceled: { label: "billing.statusCanceled", variant: "muted" },
}

export function describeBillingStatus(
  subscription: SubscriptionResponse
): BillingStatusView {
  const stripe = subscription.billingStatus
    ? stripeStatuses[subscription.billingStatus]
    : undefined
  if (
    stripe &&
    (subscription.billingStatus !== "canceled" || !subscription.isActive)
  )
    return stripe
  return subscription.isActive
    ? { label: "billing.statusActive", variant: "success" }
    : { label: "billing.inactive", variant: "muted" }
}

/** Label for the date row: an auto-renewing plan renews, anything else simply ends. */
export function describeAccessDate(
  subscription: SubscriptionResponse
): MessageKey {
  if (!subscription.isActive) return "billing.expiresAt"
  const renews =
    subscription.billingStatus === "active" ||
    subscription.billingStatus === "trialing"
  return renews && !subscription.cancelAtPeriodEnd
    ? "billing.renewsOn"
    : "billing.endsOn"
}

export const billingIntervalLabels: Record<number, MessageKey> = {
  1: "billing.billedMonthly",
  6: "billing.billedEverySixMonths",
  12: "billing.billedYearly",
}

/** How much less than the amount due a bank transfer paid (0 when it paid enough or matched no payment). */
export function receiptShortfall(
  receipt: Pick<BankTransferReceipt, "amount" | "payment">
): number {
  return receipt.payment
    ? Math.max(receipt.payment.expectedAmount - receipt.amount, 0)
    : 0
}
