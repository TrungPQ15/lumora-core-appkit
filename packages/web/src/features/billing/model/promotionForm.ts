import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { BillingPromotionKind, SubscriptionPlan } from "./billingContracts"
import type {
  BillingPromotion,
  CreateBillingPromotion,
  UpdateBillingPromotion,
} from "./billingAdminContracts"

export type PromotionDraft = {
  name: string
  code: string
  discountPercent: string
  plans: SubscriptionPlan[]
  startsAt: string
  endsAt: string
  maxRedemptions: string
  isActive: boolean
}

const pad = (value: number) => String(value).padStart(2, "0")

/** ISO instant to the value of a `datetime-local` input in the browser's time zone. */
export function toLocalInput(iso: string | null): string {
  if (!iso) return ""
  const date = new Date(iso)
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

/** A `datetime-local` value (browser time zone) to an ISO instant, or null when empty or invalid. */
export function fromLocalInput(value: string): string | null {
  if (!value) return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

export function emptyPromotionDraft(
  kind: BillingPromotionKind,
  now = new Date()
): PromotionDraft {
  const end = new Date(now)
  end.setDate(end.getDate() + 7)
  return {
    name: "",
    code: "",
    discountPercent: "10",
    plans: Object.values(SubscriptionPlan),
    startsAt: toLocalInput(now.toISOString()),
    endsAt:
      kind === BillingPromotionKind.Campaign
        ? toLocalInput(end.toISOString())
        : "",
    maxRedemptions: "",
    isActive: true,
  }
}

export function promotionToDraft(promotion: BillingPromotion): PromotionDraft {
  return {
    name: promotion.name,
    code: promotion.code ?? "",
    discountPercent: String(promotion.discountPercent),
    plans: promotion.plans,
    startsAt: toLocalInput(promotion.startsAt),
    endsAt: toLocalInput(promotion.endsAt),
    maxRedemptions:
      promotion.maxRedemptions === null ? "" : String(promotion.maxRedemptions),
    isActive: promotion.isActive,
  }
}

const couponPattern = /^[A-Z0-9][A-Z0-9_-]{2,31}$/

/** The message key of the first problem, or null when the draft can be saved. */
export function validatePromotionDraft(
  kind: BillingPromotionKind,
  draft: PromotionDraft
): MessageKey | null {
  const percent = Number(draft.discountPercent)
  const start = fromLocalInput(draft.startsAt)
  const end = fromLocalInput(draft.endsAt)
  const max = draft.maxRedemptions.trim()
  if (!draft.name.trim()) return "billingAdmin.errorName"
  if (
    kind === BillingPromotionKind.Coupon &&
    !couponPattern.test(draft.code.trim().toUpperCase())
  )
    return "billingAdmin.errorCode"
  if (!Number.isInteger(percent) || percent < 1 || percent > 90)
    return "billingAdmin.errorPercent"
  if (draft.plans.length === 0) return "billingAdmin.errorPlans"
  if (!start) return "billingAdmin.errorStart"
  if (kind === BillingPromotionKind.Campaign && !end)
    return "billingAdmin.errorEndRequired"
  if (end && start && new Date(end) <= new Date(start))
    return "billingAdmin.errorWindow"
  if (
    max &&
    !(
      Number.isInteger(Number(max)) &&
      Number(max) >= 1 &&
      Number(max) <= 1_000_000
    )
  )
    return "billingAdmin.errorMax"
  return null
}

function common(draft: PromotionDraft) {
  return {
    name: draft.name.trim(),
    plans: draft.plans,
    startsAt: fromLocalInput(draft.startsAt)!,
    endsAt: fromLocalInput(draft.endsAt),
    maxRedemptions: draft.maxRedemptions.trim()
      ? Number(draft.maxRedemptions)
      : null,
    isActive: draft.isActive,
  }
}

export function toCreateRequest(
  kind: BillingPromotionKind,
  draft: PromotionDraft
): CreateBillingPromotion {
  return {
    ...common(draft),
    kind,
    code:
      kind === BillingPromotionKind.Coupon
        ? draft.code.trim().toUpperCase()
        : null,
    discountPercent: Number(draft.discountPercent),
  }
}

export function toUpdateRequest(
  draft: PromotionDraft,
  version: number
): UpdateBillingPromotion {
  return { ...common(draft), version }
}
