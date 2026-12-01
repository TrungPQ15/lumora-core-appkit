import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  emailDeliveryPageSchema,
  emailDeliveryStatsSchema,
  emailLayoutPreviewSchema,
  emailLayoutSchema,
  emailLayoutVersionSchema,
  emailSenderDomainSchema,
  emailSettingsSchema,
  emailSuppressionPageSchema,
  emailSuppressionSchema,
  type EmailDeliveryFilters,
  type EmailDeliveryPage,
  type EmailDeliveryStats,
  type EmailLayout,
  type EmailLayoutPreview,
  type EmailLayoutVersion,
  type EmailSenderDomain,
  type EmailSettings,
  type EmailSuppression,
  type EmailSuppressionPage,
  type UpdateEmailSettingsRequest,
} from "@trungpq15/lumora-core-web/features/emailSettings/model/emailSettingsContracts"

const settingsTag = { type: ApiTag.EmailSettings, id: "SETTINGS" } as const
const suppressionsTag = {
  type: ApiTag.EmailSettings,
  id: "SUPPRESSIONS",
} as const
const layoutTag = { type: ApiTag.EmailSettings, id: "LAYOUT" } as const
const deliveriesTag = { type: ApiTag.EmailSettings, id: "DELIVERIES" } as const

function filterParams(filters: EmailDeliveryFilters) {
  return {
    scope: filters.scope,
    status: filters.status,
    eventKey: filters.eventKey || undefined,
    searchTerm: filters.searchTerm || undefined,
    from: filters.from,
    to: filters.to,
  }
}

export const emailSettingsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getEmailSettings: build.query<EmailSettings, void>({
      query: () => getRequest(apiEndpoints.emailSettings.settings),
      transformResponse: (response: unknown) =>
        emailSettingsSchema.parse(response),
      providesTags: [settingsTag],
    }),
    updateEmailSettings: build.mutation<
      EmailSettings,
      UpdateEmailSettingsRequest
    >({
      query: (body) =>
        putRequest(apiEndpoints.emailSettings.settings, { body }),
      transformResponse: (response: unknown) =>
        emailSettingsSchema.parse(response),
      invalidatesTags: [settingsTag],
    }),
    checkEmailDomains: build.query<EmailSenderDomain[], void>({
      query: () => getRequest(apiEndpoints.emailSettings.domains),
      transformResponse: (response: unknown) =>
        emailSenderDomainSchema.array().parse(response),
      keepUnusedDataFor: 0,
    }),
    listEmailSuppressions: build.query<
      EmailSuppressionPage,
      { searchTerm: string; page: number; pageSize: number }
    >({
      query: (params) =>
        getRequest(apiEndpoints.emailSettings.suppressions, { params }),
      transformResponse: (response: unknown) =>
        emailSuppressionPageSchema.parse(response),
      providesTags: [suppressionsTag],
    }),
    addEmailSuppression: build.mutation<
      EmailSuppression,
      { email: string; note: string | null }
    >({
      query: (body) =>
        postRequest(apiEndpoints.emailSettings.suppressions, { body }),
      transformResponse: (response: unknown) =>
        emailSuppressionSchema.parse(response),
      invalidatesTags: [suppressionsTag],
    }),
    removeEmailSuppression: build.mutation<void, string>({
      query: (id) => deleteRequest(apiEndpoints.emailSettings.suppression(id)),
      invalidatesTags: [suppressionsTag],
    }),
    getEmailLayout: build.query<EmailLayout, void>({
      query: () => getRequest(apiEndpoints.emailSettings.layout),
      transformResponse: (response: unknown) =>
        emailLayoutSchema.parse(response),
      providesTags: [layoutTag],
    }),
    saveEmailLayout: build.mutation<
      EmailLayout,
      { html: string; note: string | null }
    >({
      query: (body) => putRequest(apiEndpoints.emailSettings.layout, { body }),
      transformResponse: (response: unknown) =>
        emailLayoutSchema.parse(response),
      invalidatesTags: [layoutTag],
    }),
    listEmailLayoutVersions: build.query<EmailLayoutVersion[], void>({
      query: () => getRequest(apiEndpoints.emailSettings.layoutVersions),
      transformResponse: (response: unknown) =>
        emailLayoutVersionSchema.array().parse(response),
      providesTags: [layoutTag],
    }),
    restoreEmailLayout: build.mutation<EmailLayout, number>({
      query: (version) =>
        postRequest(apiEndpoints.emailSettings.layoutRestore(version), {
          body: {},
        }),
      transformResponse: (response: unknown) =>
        emailLayoutSchema.parse(response),
      invalidatesTags: [layoutTag],
    }),
    previewEmailLayout: build.mutation<EmailLayoutPreview, string>({
      query: (html) =>
        postRequest(apiEndpoints.emailSettings.layoutPreview, {
          body: { html },
        }),
      transformResponse: (response: unknown) =>
        emailLayoutPreviewSchema.parse(response),
    }),
    listEmailDeliveries: build.query<
      EmailDeliveryPage,
      EmailDeliveryFilters & { page: number; pageSize: number }
    >({
      query: ({ page, pageSize, ...filters }) =>
        getRequest(apiEndpoints.emailSettings.deliveries, {
          params: { ...filterParams(filters), page, pageSize },
        }),
      transformResponse: (response: unknown) =>
        emailDeliveryPageSchema.parse(response),
      providesTags: [deliveriesTag],
    }),
    getEmailDeliveryStats: build.query<
      EmailDeliveryStats,
      EmailDeliveryFilters
    >({
      query: (filters) =>
        getRequest(apiEndpoints.emailSettings.deliveryStats, {
          params: { ...filterParams(filters), status: undefined },
        }),
      transformResponse: (response: unknown) =>
        emailDeliveryStatsSchema.parse(response),
      providesTags: [deliveriesTag],
    }),
    exportEmailDeliveries: build.mutation<string, EmailDeliveryFilters>({
      query: (filters) => ({
        ...getRequest(apiEndpoints.emailSettings.deliveryExport, {
          params: filterParams(filters),
        }),
        responseHandler: (response: Response) => response.text(),
      }),
    }),
  }),
})

export const {
  useGetEmailSettingsQuery,
  useUpdateEmailSettingsMutation,
  useCheckEmailDomainsQuery,
  useListEmailSuppressionsQuery,
  useAddEmailSuppressionMutation,
  useRemoveEmailSuppressionMutation,
  useGetEmailLayoutQuery,
  useSaveEmailLayoutMutation,
  useListEmailLayoutVersionsQuery,
  useRestoreEmailLayoutMutation,
  usePreviewEmailLayoutMutation,
  useListEmailDeliveriesQuery,
  useGetEmailDeliveryStatsQuery,
  useExportEmailDeliveriesMutation,
} = emailSettingsApi
