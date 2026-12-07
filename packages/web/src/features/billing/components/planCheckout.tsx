"use client"

import {
  CreditCard,
  Landmark,
  Lock,
  QrCode,
  TicketPercent,
  X,
} from "lucide-react"
import {
  Badge,
  Button,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
} from "@trungpq15/lumora-core-web/components/controls"
import type {
  BillingQuoteResponse,
  SubscriptionPlan,
  SubscriptionPlanResponse,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { billingIntervalLabels } from "@trungpq15/lumora-core-web/features/billing/model/billingPresentation"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

export type PaymentMethodChoice = "card" | "transfer"

export type CouponState = Readonly<{
  input: string
  applied: string | null
  message: string | null
  isError: boolean
  isBusy: boolean
}>

type PlanCheckoutProps = {
  plans: readonly SubscriptionPlanResponse[] | undefined
  planLabels: Record<SubscriptionPlan, MessageKey>
  selected: SubscriptionPlan
  onSelect: (plan: SubscriptionPlan) => void
  isLoading: boolean
  loadError: string | null
  isConfigured: boolean | undefined
  isSubscribed: boolean
  isRedirecting: boolean
  disabled: boolean
  notice: string | null
  onCheckout: () => void
  /** The coupon quote of the selected plan; replaces its listed first-period price. */
  quote: BillingQuoteResponse | null
  coupon: CouponState
  onCouponInput: (value: string) => void
  onApplyCoupon: () => void
  onRemoveCoupon: () => void
  /** Bank transfer is offered next to card checkout only when the API says it is available. */
  transferAvailable: boolean
  /** A one-time transfer is allowed even with current access; only a live Stripe subscription blocks it. */
  transferBlocked: boolean
  method: PaymentMethodChoice
  onMethodChange: (method: PaymentMethodChoice) => void
  onBankTransfer: () => void
  isCreatingTransfer: boolean
}

export function PlanCheckout({
  plans,
  planLabels,
  selected,
  onSelect,
  isLoading,
  loadError,
  isConfigured,
  isSubscribed,
  isRedirecting,
  disabled,
  notice,
  onCheckout,
  quote,
  coupon,
  onCouponInput,
  onApplyCoupon,
  onRemoveCoupon,
  transferAvailable,
  transferBlocked,
  method,
  onMethodChange,
  onBankTransfer,
  isCreatingTransfer,
}: PlanCheckoutProps) {
  const { locale, t } = useLocale()
  const money = (amount: number, currency: string) =>
    new Intl.NumberFormat(locale, { style: "currency", currency }).format(
      amount
    )
  const selectedPlan = plans?.find((option) => option.plan === selected)
  const trialDays = quote?.trialDays ?? selectedPlan?.trialDays ?? null
  const firstAmount =
    quote?.plan === selected
      ? quote.firstPeriodAmount
      : (selectedPlan?.discountedAmount ?? selectedPlan?.amount)
  // The workspace chooses how people pay (2026-12-06): card, transfer, both or neither.
  const cardOff = isConfigured === false
  const noMethod = cardOff && !transferAvailable
  const byTransfer = transferAvailable && (method === "transfer" || cardOff)
  const locked = disabled || (byTransfer ? transferBlocked : isSubscribed)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium" id="billing-choose-plan">
          {t("billing.billingPeriod")}
        </p>
        {byTransfer || noMethod ? null : (
          <Badge variant="warning">{t("billing.testMode")}</Badge>
        )}
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground" role="status">
          {t("common.loading")}
        </p>
      ) : null}
      {loadError ? (
        <p className="text-sm text-destructive" role="alert">
          {loadError}
        </p>
      ) : null}

      {plans?.length ? (
        <RadioGroup
          aria-labelledby="billing-choose-plan"
          className="gap-0 divide-y divide-border rounded-md border border-border"
          disabled={locked}
          onValueChange={(value) => {
            const plan = plans.find((option) => option.plan === value)?.plan
            if (plan) onSelect(plan)
          }}
          value={selected}
        >
          {plans.map((option) => {
            const couponQuote =
              quote?.plan === option.plan && quote.discountPercent
                ? quote
                : null
            const discounted =
              couponQuote?.firstPeriodAmount ?? option.discountedAmount ?? null
            const percent =
              couponQuote?.discountPercent ?? option.discountPercent ?? null
            return (
              <label
                className="flex cursor-pointer items-center gap-3 px-3 py-3 has-[[data-checked]]:bg-muted/60 has-[[data-disabled]]:cursor-not-allowed"
                key={option.plan}
              >
                <RadioGroupItem value={option.plan} />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2 text-sm font-medium">
                    {t(planLabels[option.plan])}
                    {percent ? (
                      <Badge variant="success">-{percent}%</Badge>
                    ) : null}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {t(
                      billingIntervalLabels[option.durationMonths] ??
                        "billing.billedMonthly"
                    )}
                  </span>
                  {discounted !== null &&
                  (couponQuote?.promotionName ?? option.promotionName) ? (
                    <span className="block text-xs text-success">
                      {couponQuote?.promotionName ?? option.promotionName}
                    </span>
                  ) : null}
                </span>
                <span className="text-right">
                  {discounted !== null ? (
                    <>
                      <span className="block text-sm font-semibold tabular-nums">
                        {money(discounted, option.currency)}
                      </span>
                      <span className="block text-xs tabular-nums text-muted-foreground">
                        <span className="sr-only">
                          {t("billing.regularPrice")}{" "}
                        </span>
                        <s>{money(option.amount, option.currency)}</s>
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="block text-sm font-semibold tabular-nums">
                        {money(option.amount, option.currency)}
                      </span>
                      <span className="block text-xs tabular-nums text-muted-foreground">
                        {money(
                          option.amount / option.durationMonths,
                          option.currency
                        )}{" "}
                        {t("billing.perMonth")}
                      </span>
                    </>
                  )}
                </span>
              </label>
            )
          })}
        </RadioGroup>
      ) : null}

      <div className="space-y-1.5">
        <Label htmlFor="billing-coupon">{t("billing.couponLabel")}</Label>
        {coupon.applied ? (
          <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-muted/40 px-3 py-2">
            <span className="flex items-center gap-2 text-sm font-medium">
              <TicketPercent
                aria-hidden="true"
                className="size-4 text-success"
              />
              {coupon.applied}
            </span>
            <Button
              aria-label={t("billing.couponRemove")}
              disabled={locked}
              onClick={onRemoveCoupon}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <X aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              onApplyCoupon()
            }}
          >
            <Input
              autoCapitalize="characters"
              autoComplete="off"
              disabled={locked}
              id="billing-coupon"
              maxLength={32}
              onChange={(event) => onCouponInput(event.target.value)}
              placeholder={t("billing.couponPlaceholder")}
              value={coupon.input}
            />
            <Button
              disabled={
                locked || coupon.isBusy || coupon.input.trim().length < 3
              }
              type="submit"
              variant="outline"
            >
              {t("billing.couponApply")}
            </Button>
          </form>
        )}
        {coupon.message ? (
          <p
            className={`text-xs ${coupon.isError ? "text-destructive" : "text-muted-foreground"}`}
            role={coupon.isError ? "alert" : "status"}
          >
            {coupon.message}
          </p>
        ) : null}
      </div>

      {transferAvailable && !cardOff ? (
        <fieldset className="space-y-1.5">
          <legend className="mb-1.5 text-sm font-medium">
            {t("billing.transfer.methodLabel")}
          </legend>
          <RadioGroup
            className="grid gap-2 sm:grid-cols-2"
            disabled={disabled}
            onValueChange={(value) => {
              if (value === "card" || value === "transfer")
                onMethodChange(value)
            }}
            value={method}
          >
            {(
              [
                [
                  "card",
                  CreditCard,
                  "billing.transfer.methodCard",
                  "billing.transfer.methodCardHint",
                ],
                [
                  "transfer",
                  Landmark,
                  "billing.transfer.methodTransfer",
                  "billing.transfer.methodTransferHint",
                ],
              ] as const
            ).map(([value, Icon, label, hint]) => (
              <label
                className="flex cursor-pointer items-start gap-3 rounded-md border border-border px-3 py-2.5 transition-colors has-[[data-checked]]:border-primary/50 has-[[data-checked]]:bg-primary/5 has-[[data-disabled]]:cursor-not-allowed"
                key={value}
              >
                <RadioGroupItem className="mt-0.5" value={value} />
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-sm font-medium">
                    <Icon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                    {t(label)}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {t(hint)}
                  </span>
                </span>
              </label>
            ))}
          </RadioGroup>
        </fieldset>
      ) : null}

      {!byTransfer &&
      !noMethod &&
      trialDays &&
      selectedPlan &&
      firstAmount !== undefined ? (
        <p
          className="rounded-md border border-border bg-muted/40 p-3 text-sm"
          role="note"
        >
          {t("billing.trialNotice")
            .replace("{days}", String(trialDays))
            .replace("{amount}", money(firstAmount, selectedPlan.currency))}
        </p>
      ) : null}

      <p
        className={`text-xs leading-5 text-muted-foreground ${noMethod ? "hidden" : ""}`}
      >
        {byTransfer
          ? t("billing.transfer.oneTimeNotice").replace(
              "{plan}",
              selectedPlan ? t(planLabels[selectedPlan.plan]) : ""
            )
          : firstAmount !== undefined &&
              selectedPlan &&
              firstAmount < selectedPlan.amount
            ? t("billing.firstPeriodNotice").replace(
                "{amount}",
                money(selectedPlan.amount, selectedPlan.currency)
              )
            : t("billing.autoRenewNotice")}
      </p>

      {noMethod ? (
        <p
          className="rounded-md border border-border bg-muted/40 p-3 text-sm"
          role="status"
        >
          {t("billing.noPaymentMethod")}
        </p>
      ) : null}
      {(byTransfer ? transferBlocked : isSubscribed) ? (
        <p className="text-sm text-muted-foreground">
          {t("billing.alreadySubscribed")}
        </p>
      ) : null}

      {noMethod ? null : byTransfer ? (
        <Button
          className="w-full sm:w-auto"
          disabled={locked || isCreatingTransfer}
          onClick={onBankTransfer}
        >
          <QrCode aria-hidden="true" />
          {isCreatingTransfer
            ? t("billing.transfer.creating")
            : t("billing.transfer.createQr")}
        </Button>
      ) : (
        <Button
          className="w-full sm:w-auto"
          disabled={locked || !isConfigured}
          onClick={onCheckout}
        >
          <Lock aria-hidden="true" />
          {isRedirecting
            ? t("billing.redirecting")
            : trialDays
              ? t("billing.startTrial")
              : t("billing.continueToCheckout")}
        </Button>
      )}
      {notice ? (
        <p className="text-sm text-destructive" role="alert">
          {notice}
        </p>
      ) : null}

      <div className="space-y-1 border-t border-border pt-3 text-xs leading-5 text-muted-foreground">
        {noMethod ? null : byTransfer ? (
          <p>{t("billing.transfer.banksNotice")}</p>
        ) : (
          <>
            <p>{t("billing.acceptedCards")}</p>
            <p>{t("billing.testCards")}</p>
          </>
        )}
        <p>{t("billing.personalPlanNotice")}</p>
      </div>
    </div>
  )
}
