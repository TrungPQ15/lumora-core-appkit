"use client"

import { useState } from "react"
import { RefreshCw } from "lucide-react"
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Switch,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useCreateBillingPromotionMutation,
  useUpdateBillingPromotionMutation,
} from "@trungpq15/lumora-core-web/features/billing/api/billingAdminApi"
import type { BillingPromotion } from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"
import {
  BillingPromotionKind,
  SubscriptionPlan,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import {
  emptyPromotionDraft,
  promotionToDraft,
  toCreateRequest,
  toUpdateRequest,
  validatePromotionDraft,
  type PromotionDraft,
} from "@trungpq15/lumora-core-web/features/billing/model/promotionForm"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

const planLabels: Record<SubscriptionPlan, MessageKey> = {
  [SubscriptionPlan.OneMonth]: "billing.oneMonth",
  [SubscriptionPlan.SixMonths]: "billing.sixMonths",
  [SubscriptionPlan.OneYear]: "billing.oneYear",
}

type Props = Readonly<{
  kind: BillingPromotionKind
  /** Null creates a new promotion. */
  promotion: BillingPromotion | null
  open: boolean
  onOpenChange: (open: boolean) => void
}>

export function PromotionEditorDialog({
  kind,
  promotion,
  open,
  onOpenChange,
}: Props) {
  const { t } = useLocale()
  const [draft, setDraft] = useState<PromotionDraft>(() =>
    promotion ? promotionToDraft(promotion) : emptyPromotionDraft(kind)
  )
  const [notice, setNotice] = useState("")
  const [create, createState] = useCreateBillingPromotionMutation()
  const [update, updateState] = useUpdateBillingPromotionMutation()
  const busy = createState.isLoading || updateState.isLoading
  const problem = validatePromotionDraft(kind, draft)
  const isCoupon = kind === BillingPromotionKind.Coupon
  const prefix = isCoupon ? "coupon" : "campaign"

  function change(next: Partial<PromotionDraft>) {
    setNotice("")
    setDraft((current) => ({ ...current, ...next }))
  }

  async function submit() {
    if (problem) return
    setNotice("")
    try {
      if (promotion)
        await update({
          id: promotion.id,
          request: toUpdateRequest(draft, promotion.version),
        }).unwrap()
      else await create(toCreateRequest(kind, draft)).unwrap()
      onOpenChange(false)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("billingAdmin.saveFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(value) => {
        if (!busy) onOpenChange(value)
      }}
      open={open}
    >
      <DialogContent className="max-h-[92svh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {t(
              promotion
                ? isCoupon
                  ? "billingAdmin.editCoupon"
                  : "billingAdmin.editCampaign"
                : isCoupon
                  ? "billingAdmin.newCoupon"
                  : "billingAdmin.newCampaign"
            )}
          </DialogTitle>
          <DialogDescription>
            {t(
              isCoupon ? "billingAdmin.couponHint" : "billingAdmin.campaignHint"
            )}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <div className="space-y-1.5">
            <Label htmlFor={`${prefix}-name`}>{t("billingAdmin.name")}</Label>
            <Input
              id={`${prefix}-name`}
              maxLength={120}
              onChange={(event) => change({ name: event.target.value })}
              required
              value={draft.name}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {isCoupon ? (
              <div className="space-y-1.5">
                <Label htmlFor="coupon-code">{t("billingAdmin.code")}</Label>
                <Input
                  autoCapitalize="characters"
                  disabled={!!promotion}
                  id="coupon-code"
                  maxLength={32}
                  onChange={(event) =>
                    change({ code: event.target.value.toUpperCase() })
                  }
                  value={draft.code}
                />
              </div>
            ) : null}
            <div className="space-y-1.5">
              <Label htmlFor={`${prefix}-percent`}>
                {t("billingAdmin.percent")}
              </Label>
              <Input
                disabled={!!promotion}
                id={`${prefix}-percent`}
                max={90}
                min={1}
                onChange={(event) =>
                  change({ discountPercent: event.target.value })
                }
                type="number"
                value={draft.discountPercent}
              />
            </div>
          </div>
          {promotion ? (
            <p className="text-xs text-muted-foreground">
              {t("billingAdmin.immutableHint")}
            </p>
          ) : null}
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">
              {t("billingAdmin.plans")}
            </legend>
            <div className="flex flex-wrap gap-4">
              {Object.values(SubscriptionPlan).map((plan) => (
                <label className="flex items-center gap-2 text-sm" key={plan}>
                  <Checkbox
                    checked={draft.plans.includes(plan)}
                    onCheckedChange={(checked) =>
                      change({
                        plans: checked
                          ? [...draft.plans, plan]
                          : draft.plans.filter((value) => value !== plan),
                      })
                    }
                  />
                  {t(planLabels[plan])}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor={`${prefix}-starts`}>
                {t("billingAdmin.startsAt")}
              </Label>
              <Input
                id={`${prefix}-starts`}
                onChange={(event) => change({ startsAt: event.target.value })}
                type="datetime-local"
                value={draft.startsAt}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`${prefix}-ends`}>
                {t(
                  isCoupon
                    ? "billingAdmin.endsAtOptional"
                    : "billingAdmin.endsAt"
                )}
              </Label>
              <Input
                id={`${prefix}-ends`}
                onChange={(event) => change({ endsAt: event.target.value })}
                type="datetime-local"
                value={draft.endsAt}
              />
            </div>
          </div>
          <div className="grid items-end gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor={`${prefix}-max`}>
                {t("billingAdmin.maxRedemptions")}
              </Label>
              <Input
                id={`${prefix}-max`}
                min={1}
                onChange={(event) =>
                  change({ maxRedemptions: event.target.value })
                }
                placeholder={t("billingAdmin.unlimited")}
                type="number"
                value={draft.maxRedemptions}
              />
            </div>
            <div className="flex items-center gap-2 pb-2">
              <Switch
                checked={draft.isActive}
                id={`${prefix}-active`}
                onCheckedChange={(checked) => change({ isActive: checked })}
              />
              <Label htmlFor={`${prefix}-active`}>
                {t("billingAdmin.active")}
              </Label>
            </div>
          </div>
          <p className="text-xs leading-5 text-muted-foreground">
            {t("billingAdmin.firstPeriodOnly")}
          </p>
          {problem ? (
            <p className="text-xs text-destructive">{t(problem)}</p>
          ) : null}
          {notice ? (
            <p className="text-sm text-destructive" role="alert">
              {notice}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={busy}
              onClick={() => onOpenChange(false)}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button disabled={busy || !!problem} type="submit">
              {busy ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {promotion ? t("common.save") : t("common.create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
