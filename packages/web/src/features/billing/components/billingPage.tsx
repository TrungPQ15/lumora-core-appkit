"use client"

import { useEffect, useRef, useState } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  Alert,
  AlertDescription,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  billingApi,
  useBankTransferConfigQuery,
  useBankTransferQuery,
  useCancelBankTransferMutation,
  useStartBankTransferMutation,
  useCheckoutConfigQuery,
  useCurrentSubscriptionQuery,
  useOpenBillingPortalMutation,
  useQuoteSubscriptionMutation,
  useStartCheckoutMutation,
  useSubscriptionOffersQuery,
} from "@trungpq15/lumora-core-web/features/billing/api/billingApi"
import { BankTransferDialog } from "@trungpq15/lumora-core-web/features/billing/components/bankTransferDialog"
import { CurrentPlanCard } from "@trungpq15/lumora-core-web/features/billing/components/currentPlanCard"
import {
  OtherPlans,
  type TierChoice,
} from "@trungpq15/lumora-core-web/features/billing/components/otherPlans"
import {
  PlanCheckout,
  type CouponState,
  type PaymentMethodChoice,
} from "@trungpq15/lumora-core-web/features/billing/components/planCheckout"
import { TierChangeDialog } from "@trungpq15/lumora-core-web/features/billing/components/tierChangeDialog"
import { TierPlanCards } from "@trungpq15/lumora-core-web/features/billing/components/tierPlanCards"
import { UsagePanel } from "@trungpq15/lumora-core-web/features/billing/components/usagePanel"
import {
  useCheckoutReturn,
  type CheckoutReturnState,
} from "@trungpq15/lumora-core-web/features/billing/hooks/useCheckoutReturn"
import { useUsageStatus } from "@trungpq15/lumora-core-web/features/billing/hooks/useUsageStatus"
import {
  BillingCouponStatus,
  PaymentStatus,
  SubscriptionPlan,
  SubscriptionTier,
  type BillingQuoteResponse,
  type PaidTier,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { comparePlanFeatures } from "@trungpq15/lumora-core-web/features/billing/model/billingPlans"
import {
  isRenewalOpen,
  renewalOpensAt,
} from "@trungpq15/lumora-core-web/features/billing/model/billingPresentation"
import {
  blocksBankTransfer,
  blocksNewCheckout,
} from "@trungpq15/lumora-core-web/features/billing/model/billingState"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { useLumoraProduct } from "@trungpq15/lumora-core-web/features/product/lumoraProductContext"
import { ApiTag } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { useAppDispatch } from "@trungpq15/lumora-core-web/shared/store/hooks"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

const planLabels: Record<SubscriptionPlan, MessageKey> = {
  [SubscriptionPlan.OneMonth]: "billing.oneMonth",
  [SubscriptionPlan.SixMonths]: "billing.sixMonths",
  [SubscriptionPlan.OneYear]: "billing.oneYear",
}

const returnMessages: Partial<Record<CheckoutReturnState["kind"], MessageKey>> =
  {
    confirming: "billing.confirming",
    confirmed: "billing.confirmed",
    processing: "billing.processing",
    cancelled: "billing.cancelled",
    invalid: "billing.returnInvalid",
  }

const couponMessages: Record<BillingCouponStatus, MessageKey | null> = {
  [BillingCouponStatus.None]: null,
  [BillingCouponStatus.Applied]: "billing.couponApplied",
  [BillingCouponStatus.CampaignBetter]: "billing.couponCampaignBetter",
  [BillingCouponStatus.NotFound]: "billing.couponNotFound",
  [BillingCouponStatus.NotActive]: "billing.couponNotActive",
  [BillingCouponStatus.NotApplicable]: "billing.couponNotApplicable",
  [BillingCouponStatus.LimitReached]: "billing.couponLimitReached",
  [BillingCouponStatus.AlreadyUsed]: "billing.couponAlreadyUsed",
}

const emptyCoupon: CouponState = {
  input: "",
  applied: null,
  message: null,
  isError: false,
  isBusy: false,
}

export function BillingPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  const canView = hasPermission(session, PermissionCode.BillingView)
  const canSubscribe = hasPermission(
    session,
    PermissionCode.BillingCreateSubscription
  )
  const subscription = useCurrentSubscriptionQuery(undefined, {
    skip: !canView,
  })
  const offers = useSubscriptionOffersQuery(undefined, { skip: !canView })
  const usage = useUsageStatus({ skip: !canView })
  const [tier, setTier] = useState<PaidTier>(SubscriptionTier.Pro)
  const [changeTier, setChangeTier] = useState<PaidTier | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const tierPlans = offers.currentData?.tiers.find(
    (offer) => offer.tier === tier
  )?.plans
  const config = useCheckoutConfigQuery(undefined, { skip: !canView })
  const [startCheckout, checkoutState] = useStartCheckoutMutation()
  const [requestQuote] = useQuoteSubscriptionMutation()
  const [coupon, setCoupon] = useState<CouponState>(emptyCoupon)
  const [quote, setQuote] = useState<BillingQuoteResponse | null>(null)
  const [openPortal, portalState] = useOpenBillingPortalMutation()
  const checkoutReturn = useCheckoutReturn(canView, t("billing.confirmFailed"))
  const [plan, setPlan] = useState(SubscriptionPlan.OneMonth)
  const [notice, setNotice] = useState<string | null>(null)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const features = comparePlanFeatures(useLumoraProduct().billingFeatures)
  const [redirecting, setRedirecting] = useState<"checkout" | "portal" | null>(
    null
  )
  const requestKeys = useRef(new Map<string, string>())
  const dispatch = useAppDispatch()
  const transferConfig = useBankTransferConfigQuery(undefined, {
    skip: !canView,
  })
  const transferAvailable = transferConfig.currentData?.available === true
  const [method, setMethod] = useState<PaymentMethodChoice>("card")
  const [transferId, setTransferId] = useState<string | null>(null)
  const [transferError, setTransferError] = useState<string | null>(null)
  const [startTransfer, startTransferState] = useStartBankTransferMutation()
  const [cancelTransfer, cancelTransferState] = useCancelBankTransferMutation()
  // The transfer whose status is final (paid or closed); polling stops for it.
  const [settledTransferId, setSettledTransferId] = useState<string | null>(
    null
  )
  const polling = transferId !== null && transferId !== settledTransferId
  // While a transfer is open and unpaid, ask every 3 seconds whether the bank-feed webhook has confirmed it.
  const transfer = useBankTransferQuery(transferId ?? skipToken, {
    pollingInterval: polling ? 3_000 : 0,
    skipPollingIfUnfocused: true,
  })
  const openTransfer = transferId
    ? (transfer.currentData ?? transfer.data ?? null)
    : null
  const transferPaid = openTransfer?.status === PaymentStatus.Succeeded
  const submitting = useRef(false)
  const current = subscription.currentData
  const selectedPlan = tierPlans?.find((item) => item.plan === plan)
  const busy =
    redirecting !== null ||
    checkoutState.isLoading ||
    portalState.isLoading ||
    checkoutReturn.kind === "confirming"

  async function redirectTo(
    target: "checkout" | "portal",
    action: () => Promise<{ url: string }>,
    fallback: MessageKey
  ) {
    if (submitting.current) return
    submitting.current = true
    setNotice(null)
    try {
      const { url } = await action()
      setRedirecting(target)
      window.location.assign(url)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t(fallback)))
    } finally {
      submitting.current = false
    }
  }

  /** Prices the plan with the coupon; keeps the coupon only when checkout would accept it. */
  async function applyCoupon(code: string, forPlan: SubscriptionPlan) {
    setCoupon((current) => ({
      ...current,
      isBusy: true,
      message: null,
      isError: false,
    }))
    try {
      const result = await requestQuote({
        plan: forPlan,
        tier,
        couponCode: code,
      }).unwrap()
      const accepted =
        result.couponStatus === BillingCouponStatus.Applied ||
        result.couponStatus === BillingCouponStatus.CampaignBetter
      const message = couponMessages[result.couponStatus]
      setQuote(accepted ? result : null)
      setCoupon({
        input: accepted ? "" : code,
        applied: accepted ? code.toUpperCase() : null,
        message: message ? t(message) : null,
        isError: !accepted,
        isBusy: false,
      })
    } catch (error: unknown) {
      setQuote(null)
      setCoupon({
        input: code,
        applied: null,
        message: getApiErrorMessage(error, t("billing.couponFailed")),
        isError: true,
        isBusy: false,
      })
    }
  }

  function selectPlan(next: SubscriptionPlan) {
    setPlan(next)
    if (coupon.applied) void applyCoupon(coupon.applied, next)
  }

  function checkout() {
    if (!canSubscribe || !selectedPlan) return
    const couponCode = coupon.applied ?? undefined
    const keyName = `${tier}|${plan}|${couponCode ?? ""}`
    const idempotencyKey =
      requestKeys.current.get(keyName) ?? crypto.randomUUID()
    requestKeys.current.set(keyName, idempotencyKey)
    void redirectTo(
      "checkout",
      () => startCheckout({ plan, tier, idempotencyKey, couponCode }).unwrap(),
      "billing.checkoutFailed"
    )
  }

  // The webhook activated the plan: stop polling and refresh the subscription summary.
  if (
    openTransfer &&
    openTransfer.status !== PaymentStatus.Pending &&
    settledTransferId !== openTransfer.paymentId
  ) {
    setSettledTransferId(openTransfer.paymentId)
  }
  useEffect(() => {
    if (transferPaid)
      dispatch(billingApi.util.invalidateTags([ApiTag.Billing, ApiTag.Usage]))
  }, [dispatch, transferPaid])

  /** A transfer for a new period of the chosen plan, or (with `upgradeTo`) for moving up for the rest of this one. */
  async function createTransfer(upgradeTo?: PaidTier) {
    if (!canSubscribe || (!upgradeTo && !selectedPlan)) return
    const couponCode = upgradeTo ? undefined : (coupon.applied ?? undefined)
    setTransferError(null)
    setNotice(null)
    try {
      const created = await startTransfer(
        upgradeTo
          ? {
              plan: current?.plan ?? SubscriptionPlan.OneMonth,
              tier: upgradeTo,
              upgrade: true,
              idempotencyKey: crypto.randomUUID(),
            }
          : { plan, tier, idempotencyKey: crypto.randomUUID(), couponCode }
      ).unwrap()
      dispatch(
        billingApi.util.upsertQueryData(
          "bankTransfer",
          created.paymentId,
          created
        )
      )
      setTransferId(created.paymentId)
      setCheckoutOpen(false)
      setChangeTier(null)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("billing.transfer.failed")))
      setChangeTier(null)
    }
  }

  function openCheckout(next: PaidTier, payBy: PaymentMethodChoice) {
    setTier(next)
    setCoupon(emptyCoupon)
    setQuote(null)
    setMethod(payBy)
    setSuccess(null)
    setCheckoutOpen(true)
  }

  function choose(choice: TierChoice) {
    setSuccess(null)
    if (choice.kind === "renew") openCheckout(choice.tier, "transfer")
    else setChangeTier(choice.tier)
  }

  async function cancelOpenTransfer() {
    if (!transferId) return
    setTransferError(null)
    try {
      const cancelled = await cancelTransfer(transferId).unwrap()
      dispatch(
        billingApi.util.upsertQueryData(
          "bankTransfer",
          cancelled.paymentId,
          cancelled
        )
      )
    } catch (error: unknown) {
      setTransferError(getApiErrorMessage(error, t("billing.transfer.failed")))
    }
  }

  const returnMessage = returnMessages[checkoutReturn.kind]
  const returnIsError =
    checkoutReturn.kind === "failed" || checkoutReturn.kind === "invalid"
  const currentTier = current?.tier ?? SubscriptionTier.Free
  const isPaid =
    current?.isActive === true && currentTier !== SubscriptionTier.Free
  const portal = () =>
    void redirectTo(
      "portal",
      () => openPortal().unwrap(),
      "billing.portalFailed"
    )
  const canTransfer =
    canSubscribe && transferAvailable && !blocksBankTransfer(current)
  const viaStripe =
    current?.canManageBilling === true &&
    blocksNewCheckout(current) &&
    !!current.billingStatus
  // A plan paid by transfer does not renew itself; another period can be bought in its last days (2026-12-17).
  const renewsByTransfer = isPaid && !viaStripe && canTransfer
  const renewalOpen = renewsByTransfer && isRenewalOpen(current?.expiresAt)
  const tierName = t(tierNames[tier])

  return (
    <>
      <PageHeading title={t("nav.billing")} />
      <div className="w-full space-y-6 pb-6">
        {returnMessage || checkoutReturn.kind === "failed" ? (
          <Alert
            role={returnIsError ? "alert" : "status"}
            variant={returnIsError ? "destructive" : "default"}
          >
            <AlertDescription>
              {checkoutReturn.kind === "failed"
                ? checkoutReturn.message
                : returnMessage
                  ? t(returnMessage)
                  : null}
            </AlertDescription>
          </Alert>
        ) : null}
        {success ? (
          <Alert role="status">
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        ) : null}
        {notice && !checkoutOpen ? (
          <Alert role="alert" variant="destructive">
            <AlertDescription>{notice}</AlertDescription>
          </Alert>
        ) : null}

        <div className="grid gap-4 lg:grid-cols-2">
          <CurrentPlanCard
            error={
              subscription.isError
                ? getApiErrorMessage(
                    subscription.error,
                    t("billing.loadFailed")
                  )
                : null
            }
            isLoading={subscription.isLoading}
            isRedirectingToPortal={
              portalState.isLoading || redirecting === "portal"
            }
            isRetrying={subscription.isFetching}
            onExtend={
              renewalOpen
                ? () => openCheckout(currentTier as PaidTier, "transfer")
                : null
            }
            renewalOpensOn={
              renewsByTransfer && !renewalOpen && current?.expiresAt
                ? renewalOpensAt(current.expiresAt).toISOString()
                : null
            }
            onManage={canSubscribe && current?.canManageBilling ? portal : null}
            onRetry={() => void subscription.refetch()}
            subscription={current}
          />
          <UsagePanel
            error={
              usage.isError
                ? getApiErrorMessage(usage.error, t("billing.usage.loadFailed"))
                : null
            }
            isLoading={usage.isLoading}
            usage={usage.currentData}
          />
        </div>

        {isPaid && current && offers.currentData ? (
          <OtherPlans
            canRenewByTransfer={canTransfer}
            canScheduleDowngrade={viaStripe}
            offers={offers.currentData}
            onChoose={canSubscribe ? choose : null}
            subscription={current}
          />
        ) : null}
        {!isPaid && !subscription.isLoading ? (
          <TierPlanCards
            features={features}
            isLoading={offers.isLoading}
            loadError={
              offers.isError
                ? getApiErrorMessage(offers.error, t("billing.loadFailed"))
                : null
            }
            offers={offers.currentData}
            onChoose={
              canSubscribe ? (next) => openCheckout(next, "card") : null
            }
            onPeriodChange={selectPlan}
            period={plan}
            unavailableReason={
              canSubscribe ? null : t("billing.noPermissionToSubscribe")
            }
          />
        ) : null}
        <p className="mx-auto max-w-3xl text-center text-xs leading-5 text-muted-foreground">
          {t("billing.plansFootnote")}
        </p>
      </div>

      <Dialog
        onOpenChange={(open) => {
          if (!open && redirecting === null && !startTransferState.isLoading)
            setCheckoutOpen(false)
        }}
        open={checkoutOpen && canSubscribe}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {t(
                isPaid && tier === currentTier
                  ? "billing.extendPlanTitle"
                  : "billing.upgradeTo"
              ).replace("{plan}", tierName)}
            </DialogTitle>
            <DialogDescription>
              {t(
                isPaid && tier === currentTier
                  ? "billing.extendDescription"
                  : "billing.checkoutDescription"
              )}
            </DialogDescription>
          </DialogHeader>
          <PlanCheckout
            disabled={
              busy ||
              subscription.isLoading ||
              subscription.isError ||
              offers.isError ||
              !selectedPlan
            }
            isConfigured={config.currentData?.isConfigured}
            isLoading={offers.isLoading || config.isLoading}
            isRedirecting={redirecting === "checkout"}
            isSubscribed={!!current && blocksNewCheckout(current)}
            loadError={
              offers.isError || config.isError
                ? getApiErrorMessage(
                    offers.error ?? config.error,
                    t("billing.loadFailed")
                  )
                : null
            }
            notice={notice}
            coupon={coupon}
            onApplyCoupon={() => {
              const code = coupon.input.trim()
              if (code.length >= 3) void applyCoupon(code, plan)
            }}
            onCheckout={checkout}
            onCouponInput={(value) =>
              setCoupon((current) => ({
                ...current,
                input: value,
                message: null,
                isError: false,
              }))
            }
            onRemoveCoupon={() => {
              setCoupon(emptyCoupon)
              setQuote(null)
            }}
            onSelect={selectPlan}
            quote={quote}
            planLabels={planLabels}
            plans={tierPlans}
            selected={plan}
            transferAvailable={transferAvailable}
            transferBlocked={!current || blocksBankTransfer(current)}
            method={transferAvailable ? method : "card"}
            onMethodChange={setMethod}
            onBankTransfer={() => void createTransfer()}
            isCreatingTransfer={startTransferState.isLoading}
          />
        </DialogContent>
      </Dialog>
      <BankTransferDialog
        busy={startTransferState.isLoading || cancelTransferState.isLoading}
        error={transferError}
        onCancel={() => void cancelOpenTransfer()}
        onClose={() => {
          setTransferId(null)
          setTransferError(null)
        }}
        onRestart={() => {
          setTransferId(null)
          void createTransfer()
        }}
        planLabel={
          openTransfer
            ? openTransfer.isUpgrade
              ? t("billing.upgradeTo").replace(
                  "{plan}",
                  t(tierNames[openTransfer.tier ?? SubscriptionTier.Pro])
                )
              : `${t(tierNames[openTransfer.tier ?? SubscriptionTier.Pro])} · ${t(planLabels[openTransfer.plan])}`
            : ""
        }
        transfer={openTransfer}
      />
      <TierChangeDialog
        isStartingTransfer={startTransferState.isLoading}
        onChanged={(message) => {
          setChangeTier(null)
          setSuccess(message)
        }}
        onClose={() => setChangeTier(null)}
        onPayByTransfer={(next) => void createTransfer(next)}
        tier={changeTier}
      />
    </>
  )
}
