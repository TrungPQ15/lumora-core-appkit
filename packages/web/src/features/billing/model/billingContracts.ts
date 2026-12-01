import { z } from "zod"

export enum SubscriptionPlan {
  OneMonth = "OneMonth",
  SixMonths = "SixMonths",
  OneYear = "OneYear",
}

/** What an account can use: Free, or a paid tier bought for one billing period at a time. */
export enum SubscriptionTier {
  Free = "Free",
  Pro = "Pro",
  Max = "Max",
  Ultra = "Ultra",
}

export const paidTiers = [
  SubscriptionTier.Pro,
  SubscriptionTier.Max,
  SubscriptionTier.Ultra,
] as const
export type PaidTier = (typeof paidTiers)[number]

/** Pro < Max < Ultra; Free ranks lowest. */
export function tierRank(tier: SubscriptionTier) {
  return [SubscriptionTier.Free, ...paidTiers].indexOf(tier)
}

export enum PaymentStatus {
  Pending = "Pending",
  Succeeded = "Succeeded",
  Failed = "Failed",
}

const dateTimeSchema = z.iso.datetime({ offset: true })

/** `amount` is the regular price of every period; `discountedAmount` is the first period during a campaign. */
export const subscriptionPlanResponseSchema = z.object({
  plan: z.enum(SubscriptionPlan),
  durationMonths: z.number().int().positive(),
  amount: z.number().positive(),
  currency: z.string().length(3),
  discountedAmount: z.number().positive().nullable().optional(),
  discountPercent: z.number().int().positive().nullable().optional(),
  promotionName: z.string().nullable().optional(),
  promotionEndsAt: z.iso.datetime({ offset: true }).nullable().optional(),
  trialDays: z.number().int().positive().nullable().optional(),
  tier: z.enum(SubscriptionTier).optional(),
  /** Percent saved by paying for this period at once (0 for one month). */
  periodDiscountPercent: z.number().int().nonnegative().optional(),
})

export type SubscriptionPlanResponse = z.infer<
  typeof subscriptionPlanResponseSchema
>

export const subscriptionResponseSchema = z.object({
  userId: z.uuid(),
  plan: z.enum(SubscriptionPlan).nullable(),
  isActive: z.boolean(),
  expiresAt: dateTimeSchema.nullable(),
  updatedAt: dateTimeSchema.nullable(),
  provider: z.string().nullable().optional(),
  billingStatus: z.string().nullable().optional(),
  cancelAtPeriodEnd: z.boolean().optional(),
  canManageBilling: z.boolean().optional(),
  /** The tier in force now; Free without paid access. */
  tier: z.enum(SubscriptionTier).optional().default(SubscriptionTier.Free),
  /** A tier booked to take over at `scheduledTierAt` (a downgrade, or the next paid period). */
  scheduledTier: z.enum(SubscriptionTier).nullable().optional(),
  scheduledTierAt: dateTimeSchema.nullable().optional(),
  /** How the current access was paid: Stripe, BankTransfer, Manual or Simulated. */
  accessMethod: z.string().nullable().optional(),
})

export const billingSubscriptionResponseSchema =
  subscriptionResponseSchema.extend({
    provider: z.string().nullable(),
    billingStatus: z.string().nullable(),
    cancelAtPeriodEnd: z.boolean(),
    canManageBilling: z.boolean(),
  })

export function isStripeRedirectUrl(
  value: string,
  host: "checkout.stripe.com" | "billing.stripe.com"
) {
  try {
    const url = new URL(value)
    return (
      url.protocol === "https:" &&
      url.hostname === host &&
      !url.port &&
      !url.username &&
      !url.password
    )
  } catch {
    return false
  }
}

export const checkoutConfigSchema = z.object({
  provider: z.literal("Stripe"),
  isTestMode: z.literal(true),
  isConfigured: z.boolean(),
})

export const checkoutSessionIdSchema = z
  .string()
  .max(255)
  .regex(/^cs_test_[a-zA-Z0-9_]+$/)

export const checkoutResponseSchema = z.object({
  sessionId: checkoutSessionIdSchema,
  url: z
    .string()
    .refine((value) => isStripeRedirectUrl(value, "checkout.stripe.com")),
  expiresAt: dateTimeSchema,
})

export const portalResponseSchema = z.object({
  url: z
    .string()
    .refine((value) => isStripeRedirectUrl(value, "billing.stripe.com")),
})

export const confirmCheckoutRequestSchema = z.object({
  sessionId: checkoutSessionIdSchema,
})

export const paymentResponseSchema = z.object({
  paymentId: z.uuid(),
  idempotencyKey: z.string().min(1),
  plan: z.enum(SubscriptionPlan),
  amount: z.number().nonnegative(),
  currency: z.string().length(3),
  status: z.enum(PaymentStatus),
  createdAt: dateTimeSchema,
  completedAt: dateTimeSchema.nullable(),
  failureReason: z.string().nullable(),
})

export const couponCodeSchema = z
  .string()
  .trim()
  .min(3)
  .max(32)
  .regex(/^[A-Za-z0-9][A-Za-z0-9_-]+$/)

export const startUpgradeRequestSchema = z.object({
  plan: z.enum(SubscriptionPlan),
  tier: z.enum(SubscriptionTier).optional(),
  idempotencyKey: z.string().trim().min(1).max(100),
  couponCode: couponCodeSchema.optional(),
})

export enum BillingCouponStatus {
  None = "None",
  Applied = "Applied",
  NotFound = "NotFound",
  NotActive = "NotActive",
  NotApplicable = "NotApplicable",
  LimitReached = "LimitReached",
  AlreadyUsed = "AlreadyUsed",
  CampaignBetter = "CampaignBetter",
}

export enum BillingPromotionKind {
  Campaign = "Campaign",
  Coupon = "Coupon",
}

export const billingQuoteRequestSchema = z.object({
  plan: z.enum(SubscriptionPlan),
  tier: z.enum(SubscriptionTier).optional(),
  couponCode: couponCodeSchema.optional(),
})

export const billingQuoteResponseSchema = z.object({
  plan: z.enum(SubscriptionPlan),
  durationMonths: z.number().int().positive(),
  regularAmount: z.number().positive(),
  firstPeriodAmount: z.number().positive(),
  currency: z.string().length(3),
  discountPercent: z.number().int().positive().nullable(),
  promotionKind: z.enum(BillingPromotionKind).nullable(),
  promotionName: z.string().nullable(),
  promotionEndsAt: dateTimeSchema.nullable(),
  couponStatus: z.enum(BillingCouponStatus),
  trialDays: z.number().int().positive().nullable(),
  tier: z.enum(SubscriptionTier).optional(),
})

export type BillingQuoteRequest = z.infer<typeof billingQuoteRequestSchema>
export type BillingQuoteResponse = z.infer<typeof billingQuoteResponseSchema>

export type SubscriptionResponse = z.infer<typeof subscriptionResponseSchema>
export type PaymentResponse = z.infer<typeof paymentResponseSchema>
export type StartUpgradeRequest = z.infer<typeof startUpgradeRequestSchema>
export type BillingSubscriptionResponse = z.infer<
  typeof billingSubscriptionResponseSchema
>
export type CheckoutConfig = z.infer<typeof checkoutConfigSchema>
export type CheckoutResponse = z.infer<typeof checkoutResponseSchema>
export type PortalResponse = z.infer<typeof portalResponseSchema>
export type ConfirmCheckoutRequest = z.infer<
  typeof confirmCheckoutRequestSchema
>

/** Whether a plan can be paid by bank transfer (VietQR) now. */
export const bankTransferConfigSchema = z.object({
  available: z.boolean(),
  bankName: z.string().nullable(),
})

export const startBankTransferRequestSchema = z.object({
  plan: z.enum(SubscriptionPlan),
  tier: z.enum(SubscriptionTier).optional(),
  /** Pays the move to `tier` for the rest of the current period instead of a new period. */
  upgrade: z.boolean().optional(),
  idempotencyKey: z.string().trim().min(1).max(100),
  couponCode: couponCodeSchema.optional(),
})

/** Only VietQR images are shown; anything else from the API is refused rather than rendered. */
export const vietQrImageUrlSchema = z.string().refine((value) => {
  try {
    const url = new URL(value)
    return (
      url.protocol === "https:" &&
      url.hostname === "vietqr.app" &&
      url.pathname === "/img"
    )
  } catch {
    return false
  }
})

/** One bank transfer: amount (VND), account, memo code, QR and status, polled until it is paid. */
export const bankTransferResponseSchema = z.object({
  paymentId: z.uuid(),
  plan: z.enum(SubscriptionPlan),
  durationMonths: z.number().int().positive(),
  amount: z.number().positive(),
  currency: z.string().length(3),
  paymentCode: z.string().regex(/^[A-Z]{2,5}[A-Z0-9]{8}$/),
  bankName: z.string().min(1),
  accountNumber: z.string().min(1),
  accountHolder: z.string().min(1),
  qrImageUrl: vietQrImageUrlSchema,
  status: z.enum(PaymentStatus),
  createdAt: dateTimeSchema,
  expiresAt: dateTimeSchema,
  completedAt: dateTimeSchema.nullable(),
  failureReason: z.string().nullable(),
  tier: z.enum(SubscriptionTier).optional(),
  isUpgrade: z.boolean().optional(),
  vatPercent: z.number().nonnegative().nullable().optional(),
})

export type BankTransferConfig = z.infer<typeof bankTransferConfigSchema>
export type StartBankTransferRequest = z.infer<
  typeof startBankTransferRequestSchema
>
export type BankTransferResponse = z.infer<typeof bankTransferResponseSchema>

/** One paid tier as sold now: its monthly price and its periods. */
export const subscriptionTierOfferSchema = z.object({
  tier: z.enum(SubscriptionTier),
  monthlyAmount: z.number().positive(),
  plans: subscriptionPlanResponseSchema.array(),
})

/** How many times Pro's usage a tier gets per session and per week (Free 0.1, Pro 1, Max 5, Ultra 10 by default). */
export const tierAllowanceSchema = z.object({
  tier: z.enum(SubscriptionTier),
  sessionMultiplier: z.number().positive(),
  weeklyMultiplier: z.number().positive(),
})

/** Every tier, Free included, is limited the same way: `allowances` says how much each gets. */
export const subscriptionOffersResponseSchema = z.object({
  currency: z.string().length(3),
  pricesExcludeTax: z.boolean(),
  sessionWindowHours: z.number().int().positive(),
  tiers: subscriptionTierOfferSchema.array(),
  allowances: tierAllowanceSchema.array(),
  trialDays: z.number().int().positive().nullable(),
})

export type SubscriptionTierOffer = z.infer<typeof subscriptionTierOfferSchema>
export type TierAllowance = z.infer<typeof tierAllowanceSchema>
export type SubscriptionOffersResponse = z.infer<
  typeof subscriptionOffersResponseSchema
>

/** Share of an allowance used (may pass 100 when the last message ran over); no `resetsAt` = starts with the next message. */
export const usageWindowSchema = z.object({
  usedPercent: z.number().nonnegative(),
  resetsAt: dateTimeSchema.nullable(),
})

export const usageResponseSchema = z.object({
  tier: z.enum(SubscriptionTier),
  limitReached: z.boolean(),
  availableAgainAt: dateTimeSchema.nullable(),
  session: usageWindowSchema,
  weekly: usageWindowSchema,
})

export type UsageWindow = z.infer<typeof usageWindowSchema>
export type UsageResponse = z.infer<typeof usageResponseSchema>

export enum SubscriptionChangeKind {
  Upgrade = "Upgrade",
  Downgrade = "Downgrade",
}

export const changeSubscriptionRequestSchema = z.object({
  tier: z.enum(SubscriptionTier),
  plan: z.enum(SubscriptionPlan).optional(),
})

/** What a plan change does: an upgrade applies now and charges `amountDueNow`; a downgrade waits for `effectiveAt`. */
export const subscriptionChangePreviewSchema = z.object({
  kind: z.enum(SubscriptionChangeKind),
  tier: z.enum(SubscriptionTier),
  plan: z.enum(SubscriptionPlan),
  amountDueNow: z.number().nonnegative(),
  currency: z.string().length(3),
  effectiveAt: dateTimeSchema,
  method: z.enum(["Stripe", "BankTransfer"]),
  amountDueNowVnd: z.number().nonnegative().nullable().optional(),
})

export type ChangeSubscriptionRequest = z.infer<
  typeof changeSubscriptionRequestSchema
>
export type SubscriptionChangePreview = z.infer<
  typeof subscriptionChangePreviewSchema
>

/** The API's code when a chat is refused because the plan's limit is used up (HTTP 429). */
export const USAGE_LIMIT_REACHED = "USAGE_LIMIT_REACHED"
