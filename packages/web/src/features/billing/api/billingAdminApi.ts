import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  bankTransferReceiptListSchema,
  bankTransferReceiptQuerySchema,
  billingPromotionSchema,
  billingSettingsSchema,
  createBillingPromotionSchema,
  updateBillingPromotionSchema,
  updateBillingSettingsSchema,
  type BankTransferReceiptList,
  type BankTransferReceiptQuery,
  type BillingPromotion,
  type BillingSettings,
  type CreateBillingPromotion,
  type UpdateBillingPromotion,
  type UpdateBillingSettings,
  grantSubscriptionSchema,
  subscriberListSchema,
  subscriberPaymentSchema,
  subscriberQuerySchema,
  subscriberSchema,
  type GrantSubscription,
  type Subscriber,
  type SubscriberList,
  type SubscriberPayment,
  type SubscriberQuery,
} from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"

export const billingAdminApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    billingSettings: build.query<BillingSettings, void>({
      query: () => getRequest(apiEndpoints.billingAdmin.settings),
      transformResponse: (response: unknown) =>
        billingSettingsSchema.parse(response),
      providesTags: [ApiTag.Billing],
    }),
    updateBillingSettings: build.mutation<
      BillingSettings,
      UpdateBillingSettings
    >({
      query: (request) =>
        putRequest(apiEndpoints.billingAdmin.settings, {
          body: updateBillingSettingsSchema.parse(request),
        }),
      transformResponse: (response: unknown) =>
        billingSettingsSchema.parse(response),
      invalidatesTags: [ApiTag.Billing],
    }),
    subscribers: build.query<SubscriberList, SubscriberQuery>({
      query: (query) =>
        getRequest(apiEndpoints.billingAdmin.subscribers, {
          params: subscriberQuerySchema.parse(query),
        }),
      transformResponse: (response: unknown) =>
        subscriberListSchema.parse(response),
      providesTags: [ApiTag.Billing],
    }),
    subscriberPayments: build.query<SubscriberPayment[], string>({
      query: (userId) =>
        getRequest(apiEndpoints.billingAdmin.subscriberPayments(userId)),
      transformResponse: (response: unknown) =>
        subscriberPaymentSchema.array().parse(response),
      providesTags: [ApiTag.Billing],
    }),
    grantSubscription: build.mutation<Subscriber, GrantSubscription>({
      query: (request) =>
        postRequest(apiEndpoints.billingAdmin.grants, {
          body: grantSubscriptionSchema.parse(request),
        }),
      transformResponse: (response: unknown) =>
        subscriberSchema.parse(response),
      invalidatesTags: [ApiTag.Billing, ApiTag.Usage],
    }),
    billingPromotions: build.query<BillingPromotion[], void>({
      query: () => getRequest(apiEndpoints.billingAdmin.promotions),
      transformResponse: (response: unknown) =>
        billingPromotionSchema.array().parse(response),
      providesTags: [ApiTag.Billing],
    }),
    createBillingPromotion: build.mutation<
      BillingPromotion,
      CreateBillingPromotion
    >({
      query: (request) =>
        postRequest(apiEndpoints.billingAdmin.promotions, {
          body: createBillingPromotionSchema.parse(request),
        }),
      transformResponse: (response: unknown) =>
        billingPromotionSchema.parse(response),
      invalidatesTags: [ApiTag.Billing],
    }),
    updateBillingPromotion: build.mutation<
      BillingPromotion,
      { id: string; request: UpdateBillingPromotion }
    >({
      query: ({ id, request }) =>
        putRequest(apiEndpoints.billingAdmin.promotion(id), {
          body: updateBillingPromotionSchema.parse(request),
        }),
      transformResponse: (response: unknown) =>
        billingPromotionSchema.parse(response),
      invalidatesTags: [ApiTag.Billing],
    }),
    bankTransferReceipts: build.query<
      BankTransferReceiptList,
      BankTransferReceiptQuery
    >({
      query: (query) => {
        const { searchTerm, ...rest } =
          bankTransferReceiptQuerySchema.parse(query)
        return getRequest(apiEndpoints.billingAdmin.bankTransferReceipts, {
          params: searchTerm ? { ...rest, searchTerm } : rest,
        })
      },
      transformResponse: (response: unknown) =>
        bankTransferReceiptListSchema.parse(response),
      providesTags: [ApiTag.Billing],
    }),
    deleteBillingPromotion: build.mutation<
      void,
      { id: string; version: number }
    >({
      query: ({ id, version }) =>
        deleteRequest(apiEndpoints.billingAdmin.promotion(id), {
          params: { version },
        }),
      invalidatesTags: [ApiTag.Billing],
    }),
  }),
})

export const {
  useBillingSettingsQuery,
  useUpdateBillingSettingsMutation,
  useBillingPromotionsQuery,
  useCreateBillingPromotionMutation,
  useUpdateBillingPromotionMutation,
  useDeleteBillingPromotionMutation,
  useBankTransferReceiptsQuery,
} = billingAdminApi
export const {
  useSubscribersQuery,
  useSubscriberPaymentsQuery,
  useGrantSubscriptionMutation,
} = billingAdminApi
