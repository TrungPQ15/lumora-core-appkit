import { z } from "zod"
import {
  BillingPromotionKind,
  PaymentStatus,
  SubscriptionPlan,
  SubscriptionTier,
} from "./billingContracts"

const dateTimeSchema = z.iso.datetime({ offset: true })

export const billingPlanSettingSchema = z.object({
  plan: z.enum(SubscriptionPlan),
  durationMonths: z.number().int().positive(),
  price: z.number().positive(),
  isEnabled: z.boolean(),
})

export const billingTierSettingSchema = z.object({
  tier: z.enum(SubscriptionTier),
  monthlyPrice: z.number().positive(),
  isEnabled: z.boolean(),
})

/** Lowest and highest multiple of Pro's allowance a tier can get. */
export const MULTIPLIER_MIN = 0.01
export const MULTIPLIER_MAX = 100

/** A tier's allowance as a multiple of Pro's; Pro is the base and is always 1. */
export const billingTierAllowanceSchema = z.object({
  tier: z.enum(SubscriptionTier),
  sessionMultiplier: z.number().min(MULTIPLIER_MIN).max(MULTIPLIER_MAX),
  weeklyMultiplier: z.number().min(MULTIPLIER_MIN).max(MULTIPLIER_MAX),
})

/** Every tier, Free included, spends Pro's model-cost allowance (USD) times its multipliers per session and week. */
export const billingUsageLimitsSchema = z.object({
  sessionWindowHours: z.number().int().min(1).max(24),
  proSessionBudgetUsd: z.number().min(0.01).max(10_000),
  proWeeklyBudgetUsd: z.number().min(0.01).max(10_000),
  allowances: billingTierAllowanceSchema.array(),
})

export const billingTaxSettingsSchema = z.object({
  stripeTaxEnabled: z.boolean(),
  transferVatEnabled: z.boolean(),
  transferVatPercent: z.number().min(0).max(30),
})

export const billingMarginPreviewSchema = z.object({
  tier: z.enum(SubscriptionTier),
  plan: z.enum(SubscriptionPlan),
  revenuePerMonth: z.number().nonnegative(),
  maxModelCostPerMonth: z.number().nonnegative(),
  costShare: z.number().nonnegative(),
})

export const billingSettingsSchema = z.object({
  plans: billingPlanSettingSchema.array(),
  trialEnabled: z.boolean(),
  trialDays: z.number().int().positive(),
  currency: z.string().length(3),
  version: z.number().int().positive(),
  updatedAt: dateTimeSchema,
  updatedByUserId: z.uuid().nullable(),
  bankTransferEnabled: z.boolean().default(false),
  vndPerUsd: z.number().nonnegative().default(0),
  /** Whether the API has the transfer account and webhook key; the switch only matters when true. */
  bankTransferConfigured: z.boolean().default(false),
  /** Card checkout (Stripe) offered in this workspace; on unless an admin turns it off (2026-12-06). */
  cardPaymentsEnabled: z.boolean().default(true),
  /** Whether the API has Stripe keys; the switch only matters when true. */
  cardPaymentsConfigured: z.boolean().default(false),
  tiers: billingTierSettingSchema.array(),
  sixMonthsDiscountPercent: z.number().int().min(0).max(50),
  oneYearDiscountPercent: z.number().int().min(0).max(50),
  limits: billingUsageLimitsSchema,
  tax: billingTaxSettingsSchema,
  margins: billingMarginPreviewSchema.array(),
})

export const updateBillingSettingsSchema = z.object({
  plans: z
    .object({ plan: z.enum(SubscriptionPlan), isEnabled: z.boolean() })
    .array()
    .length(3),
  tiers: z
    .object({
      tier: z.enum(SubscriptionTier),
      monthlyPrice: z.number().min(5).max(10_000),
      isEnabled: z.boolean(),
    })
    .array()
    .length(3),
  sixMonthsDiscountPercent: z.number().int().min(0).max(50),
  oneYearDiscountPercent: z.number().int().min(0).max(50),
  limits: billingUsageLimitsSchema,
  tax: billingTaxSettingsSchema,
  trialEnabled: z.boolean(),
  trialDays: z.number().int().min(1).max(90),
  version: z.number().int().positive(),
  bankTransferEnabled: z.boolean(),
  cardPaymentsEnabled: z.boolean(),
  vndPerUsd: z.number().min(1_000).max(100_000),
})

export type BillingUsageLimits = z.infer<typeof billingUsageLimitsSchema>
export type BillingTaxSettings = z.infer<typeof billingTaxSettingsSchema>

/** An account with paid access now or before, and how it was paid. */
export const subscriberSchema = z.object({
  userId: z.uuid(),
  email: z.string(),
  fullName: z.string().nullable(),
  tier: z.enum(SubscriptionTier),
  plan: z.enum(SubscriptionPlan),
  expiresAt: dateTimeSchema,
  isActive: z.boolean(),
  accessMethod: z.string(),
  scheduledTier: z.enum(SubscriptionTier).nullable(),
  scheduledTierAt: dateTimeSchema.nullable(),
  cancelAtPeriodEnd: z.boolean(),
  updatedAt: dateTimeSchema,
})

const accountCount = z.number().int().nonnegative()

/** Accounts per filter for the current search; `ended` had paid access before. */
export const subscriberCountsSchema = z.object({
  all: accountCount,
  pro: accountCount,
  max: accountCount,
  ultra: accountCount,
  ended: accountCount,
})

export const subscriberListSchema = z.object({
  items: subscriberSchema.array(),
  total: accountCount,
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  counts: subscriberCountsSchema,
})

export const subscriberQuerySchema = z.object({
  search: z.string().trim().max(200).optional(),
  tier: z.enum(SubscriptionTier).optional(),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive().max(100),
})

export const subscriberPaymentSchema = z.object({
  paymentId: z.uuid(),
  method: z.string(),
  tier: z.enum(SubscriptionTier),
  plan: z.enum(SubscriptionPlan),
  isUpgrade: z.boolean(),
  amount: z.number().nonnegative(),
  currency: z.string().length(3),
  status: z.enum(PaymentStatus),
  createdAt: dateTimeSchema,
  note: z.string().nullable(),
  recordedBy: z.string().nullable(),
})

/** Sets a plan by hand: a paid tier needs a paid-until date; Free ends paid access now. The reason is kept. */
export const grantSubscriptionSchema = z
  .object({
    userId: z.uuid().optional(),
    email: z.string().trim().email().max(254).optional(),
    tier: z.enum(SubscriptionTier),
    plan: z.enum(SubscriptionPlan).optional(),
    expiresAt: dateTimeSchema.optional(),
    amountReceived: z.number().min(0).max(1_000_000_000).optional(),
    currency: z.enum(["USD", "VND"]).optional(),
    reason: z.string().trim().min(3).max(500),
  })
  .refine((value) => value.userId || value.email, {
    message: "Choose the account.",
  })
  .refine(
    (value) => value.tier === SubscriptionTier.Free || !!value.expiresAt,
    { message: "Choose the paid-until date." }
  )

export type Subscriber = z.infer<typeof subscriberSchema>
export type SubscriberList = z.infer<typeof subscriberListSchema>
export type SubscriberQuery = z.infer<typeof subscriberQuerySchema>
export type SubscriberPayment = z.infer<typeof subscriberPaymentSchema>
export type GrantSubscription = z.infer<typeof grantSubscriptionSchema>

export enum BillingPromotionState {
  Scheduled = "Scheduled",
  Live = "Live",
  Ended = "Ended",
  Inactive = "Inactive",
  LimitReached = "LimitReached",
}

export const billingPromotionSchema = z.object({
  id: z.uuid(),
  kind: z.enum(BillingPromotionKind),
  name: z.string(),
  code: z.string().nullable(),
  discountPercent: z.number().int().min(1).max(90),
  plans: z.enum(SubscriptionPlan).array(),
  startsAt: dateTimeSchema,
  endsAt: dateTimeSchema.nullable(),
  maxRedemptions: z.number().int().positive().nullable(),
  redemptionCount: z.number().int().nonnegative(),
  isActive: z.boolean(),
  state: z.enum(BillingPromotionState),
  version: z.number().int().positive(),
  createdAt: dateTimeSchema,
  updatedAt: dateTimeSchema,
})

const promotionFieldsSchema = z.object({
  name: z.string().trim().min(1).max(120),
  plans: z.enum(SubscriptionPlan).array().min(1),
  startsAt: dateTimeSchema,
  endsAt: dateTimeSchema.nullable(),
  maxRedemptions: z.number().int().min(1).max(1_000_000).nullable(),
  isActive: z.boolean(),
})

export const createBillingPromotionSchema = promotionFieldsSchema.extend({
  kind: z.enum(BillingPromotionKind),
  code: z.string().trim().nullable(),
  discountPercent: z.number().int().min(1).max(90),
})

export const updateBillingPromotionSchema = promotionFieldsSchema.extend({
  version: z.number().int().positive(),
})

export type BillingSettings = z.infer<typeof billingSettingsSchema>
export type UpdateBillingSettings = z.infer<typeof updateBillingSettingsSchema>
export type BillingPromotion = z.infer<typeof billingPromotionSchema>
export type CreateBillingPromotion = z.infer<
  typeof createBillingPromotionSchema
>
export type UpdateBillingPromotion = z.infer<
  typeof updateBillingPromotionSchema
>

/** What happened to one transaction the bank feed reported. */
export enum BankTransferReceiptOutcome {
  Matched = "Matched",
  AlreadyPaid = "AlreadyPaid",
  Underpaid = "Underpaid",
  Unmatched = "Unmatched",
  PaymentClosed = "PaymentClosed",
  Ignored = "Ignored",
}

/** Groups of outcomes: `NeedsReview` is money that activated nothing. */
export enum BankTransferReceiptView {
  All = "All",
  NeedsReview = "NeedsReview",
  Matched = "Matched",
  Ignored = "Ignored",
}

export const bankTransferReceiptQuerySchema = z.object({
  view: z.enum(BankTransferReceiptView),
  searchTerm: z.string().trim().max(100).optional(),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive().max(100),
})

export const bankTransferReceiptSchema = z.object({
  id: z.uuid(),
  provider: z.string(),
  providerTransactionId: z.string(),
  gateway: z.string(),
  accountNumber: z.string(),
  transferType: z.string(),
  amount: z.number().nonnegative(),
  paymentCode: z.string().nullable(),
  content: z.string(),
  referenceCode: z.string().nullable(),
  transactionDate: z.string().nullable(),
  outcome: z.enum(BankTransferReceiptOutcome),
  receivedAt: dateTimeSchema,
  payment: z
    .object({
      paymentId: z.uuid(),
      status: z.enum(PaymentStatus),
      expectedAmount: z.number().nonnegative(),
      plan: z.enum(SubscriptionPlan),
      userId: z.uuid(),
      email: z.string(),
      name: z.string().nullable(),
    })
    .nullable(),
})

export const bankTransferReceiptListSchema = z.object({
  data: bankTransferReceiptSchema.array(),
  page: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
  pageSize: z.number().int().positive(),
  totalItems: z.number().int().nonnegative(),
  counts: z.object({
    all: z.number().int().nonnegative(),
    needsReview: z.number().int().nonnegative(),
    matched: z.number().int().nonnegative(),
    ignored: z.number().int().nonnegative(),
  }),
})

export type BankTransferReceiptQuery = z.input<
  typeof bankTransferReceiptQuerySchema
>
export type BankTransferReceipt = z.infer<typeof bankTransferReceiptSchema>
export type BankTransferReceiptList = z.infer<
  typeof bankTransferReceiptListSchema
>
