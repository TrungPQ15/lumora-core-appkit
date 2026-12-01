import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  getRequest,
  postRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  paymentResponseSchema,
  startUpgradeRequestSchema,
  billingSubscriptionResponseSchema,
  checkoutConfigSchema,
  checkoutResponseSchema,
  confirmCheckoutRequestSchema,
  portalResponseSchema,
  subscriptionPlanResponseSchema,
  billingQuoteRequestSchema,
  billingQuoteResponseSchema,
  type BillingQuoteRequest,
  type BillingQuoteResponse,
  type SubscriptionPlanResponse,
  type PaymentResponse,
  type StartUpgradeRequest,
  type BillingSubscriptionResponse,
  type CheckoutConfig,
  type CheckoutResponse,
  type ConfirmCheckoutRequest,
  type PortalResponse,
  bankTransferConfigSchema,
  bankTransferResponseSchema,
  startBankTransferRequestSchema,
  type BankTransferConfig,
  type BankTransferResponse,
  type StartBankTransferRequest,
  changeSubscriptionRequestSchema,
  subscriptionChangePreviewSchema,
  subscriptionOffersResponseSchema,
  usageResponseSchema,
  type ChangeSubscriptionRequest,
  type SubscriptionChangePreview,
  type SubscriptionOffersResponse,
  type UsageResponse,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"

export const billingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    subscriptionPlans: build.query<SubscriptionPlanResponse[], void>({
      query: () => getRequest(apiEndpoints.subscriptions.plans),
      transformResponse: (response: unknown) =>
        subscriptionPlanResponseSchema.array().parse(response),
      providesTags: [ApiTag.Billing],
    }),
    quoteSubscription: build.mutation<
      BillingQuoteResponse,
      BillingQuoteRequest
    >({
      query: (request) =>
        postRequest(apiEndpoints.subscriptions.quote, {
          body: billingQuoteRequestSchema.parse(request),
        }),
      transformResponse: (response: unknown) =>
        billingQuoteResponseSchema.parse(response),
    }),
    currentSubscription: build.query<BillingSubscriptionResponse, void>({
      query: () => getRequest(apiEndpoints.subscriptions.me),
      transformResponse: (response: unknown) =>
        billingSubscriptionResponseSchema.parse(response),
      providesTags: [ApiTag.Billing],
    }),
    checkoutConfig: build.query<CheckoutConfig, void>({
      query: () => getRequest(apiEndpoints.subscriptions.checkoutConfig),
      transformResponse: (response: unknown) =>
        checkoutConfigSchema.parse(response),
    }),
    subscriptionOffers: build.query<SubscriptionOffersResponse, void>({
      query: () => getRequest(apiEndpoints.subscriptions.offers),
      transformResponse: (response: unknown) =>
        subscriptionOffersResponseSchema.parse(response),
      providesTags: [ApiTag.Billing],
    }),
    /** The caller's chat usage; refreshed after each chat and when the plan changes. */
    usage: build.query<UsageResponse, void>({
      query: () => getRequest(apiEndpoints.subscriptions.usage),
      transformResponse: (response: unknown) =>
        usageResponseSchema.parse(response),
      providesTags: [ApiTag.Usage],
    }),
    previewSubscriptionChange: build.mutation<
      SubscriptionChangePreview,
      ChangeSubscriptionRequest
    >({
      query: (request) =>
        postRequest(apiEndpoints.subscriptions.changePreview, {
          body: changeSubscriptionRequestSchema.parse(request),
        }),
      transformResponse: (response: unknown) =>
        subscriptionChangePreviewSchema.parse(response),
    }),
    changeSubscription: build.mutation<
      BillingSubscriptionResponse,
      ChangeSubscriptionRequest & { idempotencyKey: string }
    >({
      query: ({ idempotencyKey, ...request }) => ({
        ...postRequest(apiEndpoints.subscriptions.change, {
          body: changeSubscriptionRequestSchema.parse(request),
        }),
        headers: { "Idempotency-Key": idempotencyKey },
      }),
      transformResponse: (response: unknown) =>
        billingSubscriptionResponseSchema.parse(response),
      invalidatesTags: [ApiTag.Billing, ApiTag.Usage],
    }),
    startCheckout: build.mutation<CheckoutResponse, StartUpgradeRequest>({
      query: (request) => {
        const { plan, tier, idempotencyKey, couponCode } =
          startUpgradeRequestSchema.parse(request)
        return {
          ...postRequest(apiEndpoints.subscriptions.checkout, {
            body: {
              plan,
              ...(tier ? { tier } : {}),
              ...(couponCode ? { couponCode } : {}),
            },
          }),
          headers: { "Idempotency-Key": idempotencyKey },
        }
      },
      transformResponse: (response: unknown) =>
        checkoutResponseSchema.parse(response),
    }),
    confirmCheckout: build.mutation<
      BillingSubscriptionResponse,
      ConfirmCheckoutRequest
    >({
      query: (request) =>
        postRequest(apiEndpoints.subscriptions.confirmCheckout, {
          body: confirmCheckoutRequestSchema.parse(request),
        }),
      transformResponse: (response: unknown) =>
        billingSubscriptionResponseSchema.parse(response),
      invalidatesTags: [ApiTag.Billing, ApiTag.Usage],
    }),
    openBillingPortal: build.mutation<PortalResponse, void>({
      query: () => postRequest(apiEndpoints.subscriptions.portal, { body: {} }),
      transformResponse: (response: unknown) =>
        portalResponseSchema.parse(response),
    }),
    bankTransferConfig: build.query<BankTransferConfig, void>({
      query: () => getRequest(apiEndpoints.subscriptions.bankTransferConfig),
      transformResponse: (response: unknown) =>
        bankTransferConfigSchema.parse(response),
      providesTags: [ApiTag.Billing],
    }),
    startBankTransfer: build.mutation<
      BankTransferResponse,
      StartBankTransferRequest
    >({
      query: (request) => {
        const { plan, tier, upgrade, idempotencyKey, couponCode } =
          startBankTransferRequestSchema.parse(request)
        return {
          ...postRequest(apiEndpoints.subscriptions.bankTransfers, {
            body: {
              plan,
              ...(tier ? { tier } : {}),
              ...(upgrade ? { upgrade } : {}),
              ...(couponCode ? { couponCode } : {}),
            },
          }),
          headers: { "Idempotency-Key": idempotencyKey },
        }
      },
      transformResponse: (response: unknown) =>
        bankTransferResponseSchema.parse(response),
    }),
    /** Polled while the transfer dialog is open; the webhook flips it to Succeeded. */
    bankTransfer: build.query<BankTransferResponse, string>({
      query: (paymentId) =>
        getRequest(apiEndpoints.subscriptions.bankTransfer(paymentId)),
      transformResponse: (response: unknown) =>
        bankTransferResponseSchema.parse(response),
    }),
    cancelBankTransfer: build.mutation<BankTransferResponse, string>({
      query: (paymentId) =>
        postRequest(apiEndpoints.subscriptions.bankTransferCancel(paymentId), {
          body: {},
        }),
      transformResponse: (response: unknown) =>
        bankTransferResponseSchema.parse(response),
    }),
    startUpgrade: build.mutation<PaymentResponse, StartUpgradeRequest>({
      query: (request) => {
        const { plan, idempotencyKey } =
          startUpgradeRequestSchema.parse(request)
        return {
          ...postRequest(apiEndpoints.subscriptions.upgrade, {
            body: { plan },
          }),
          headers: { "Idempotency-Key": idempotencyKey },
        }
      },
      transformResponse: (response: unknown) =>
        paymentResponseSchema.parse(response),
      invalidatesTags: [ApiTag.Billing],
    }),
  }),
})

export const {
  useCurrentSubscriptionQuery,
  useSubscriptionPlansQuery,
  useStartUpgradeMutation,
} = billingApi
export const { useQuoteSubscriptionMutation } = billingApi
export const {
  useBankTransferConfigQuery,
  useStartBankTransferMutation,
  useBankTransferQuery,
  useCancelBankTransferMutation,
} = billingApi
export const { useSubscriptionOffersQuery, useUsageQuery } = billingApi
export const {
  usePreviewSubscriptionChangeMutation,
  useChangeSubscriptionMutation,
} = billingApi
export const {
  useCheckoutConfigQuery,
  useStartCheckoutMutation,
  useConfirmCheckoutMutation,
  useOpenBillingPortalMutation,
} = billingApi
