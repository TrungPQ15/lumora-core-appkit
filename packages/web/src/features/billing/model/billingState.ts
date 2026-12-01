import {
  checkoutSessionIdSchema,
  type SubscriptionResponse,
} from "./billingContracts"

const blockingStatuses = new Set([
  "active",
  "trialing",
  "past_due",
  "unpaid",
  "incomplete",
  "paused",
])

/** Mirrors the API: any current access or a live Stripe subscription must be managed, not bought again. */
export function blocksNewCheckout(
  subscription: SubscriptionResponse | undefined
) {
  if (!subscription) return true
  return (
    subscription.isActive ||
    (!!subscription.billingStatus &&
      blockingStatuses.has(subscription.billingStatus))
  )
}

/**
 * Mirrors the API's bank-transfer rule: a one-time transfer extends current access, so only a live Stripe
 * subscription (which renews by itself) blocks it.
 */
export function blocksBankTransfer(
  subscription: SubscriptionResponse | undefined
) {
  if (!subscription) return true
  return (
    !!subscription.billingStatus &&
    blockingStatuses.has(subscription.billingStatus) &&
    !!subscription.canManageBilling
  )
}

export function isSubscriptionProcessing(subscription: SubscriptionResponse) {
  return (
    !subscription.isActive &&
    (subscription.billingStatus === null ||
      subscription.billingStatus === undefined ||
      subscription.billingStatus === "incomplete" ||
      subscription.billingStatus === "processing")
  )
}

export type CheckoutReturn =
  | { kind: "none" | "cancelled" | "invalid" }
  | { kind: "success"; sessionId: string }

export function parseCheckoutReturn(params: URLSearchParams): CheckoutReturn {
  const checkout = params.get("checkout")
  if (checkout === "cancelled") return { kind: "cancelled" }
  if (checkout !== "success")
    return { kind: params.has("session_id") || checkout ? "invalid" : "none" }
  const sessionId = checkoutSessionIdSchema.safeParse(params.get("session_id"))
  return sessionId.success &&
    params.getAll("session_id").length === 1 &&
    params.getAll("checkout").length === 1
    ? { kind: "success", sessionId: sessionId.data }
    : { kind: "invalid" }
}

export function stripCheckoutParams(url: URL) {
  const clean = new URL(url)
  clean.searchParams.delete("checkout")
  clean.searchParams.delete("session_id")
  return `${clean.pathname}${clean.search}${clean.hash}`
}

export const MAX_STATUS_POLLS = 4
export const STATUS_POLL_DELAY = 2500
