import { SubscriptionPlan } from "@trungpq15/lumora-core-web/features/billing"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

export const planLabelKeys: Readonly<Record<SubscriptionPlan, MessageKey>> = {
  [SubscriptionPlan.OneMonth]: "billing.oneMonth",
  [SubscriptionPlan.SixMonths]: "billing.sixMonths",
  [SubscriptionPlan.OneYear]: "billing.oneYear",
}
