import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  emailCampaignAudienceSchema,
  emailCampaignDepartmentSchema,
  emailCampaignPageSchema,
  emailCampaignPersonSchema,
  emailCampaignPreferenceSchema,
  emailCampaignPreviewSchema,
  emailCampaignRecipientPageSchema,
  emailCampaignSchema,
  emailCampaignTemplateSchema,
  emailUnsubscribeSchema,
  type EmailCampaign,
  type EmailCampaignAudience,
  type EmailCampaignDepartment,
  type EmailCampaignKind,
  type EmailCampaignPage,
  type EmailCampaignPerson,
  type EmailCampaignPreference,
  type EmailCampaignPreview,
  type EmailCampaignPreviewRequest,
  type EmailCampaignTemplate,
  type EmailCampaignRecipientPage,
  type EmailCampaignRecipientStatus,
  type EmailCampaignStatus,
  type EmailUnsubscribe,
  type SaveEmailCampaignRequest,
} from "@trungpq15/lumora-core-web/features/emailCampaigns/model/emailCampaignContracts"

const paths = apiEndpoints.emailCampaigns
const listTag = { type: ApiTag.EmailCampaigns, id: "LIST" } as const
const preferenceTag = { type: ApiTag.EmailCampaigns, id: "PREFERENCE" } as const
const campaignTag = (id: string) =>
  ({ type: ApiTag.EmailCampaigns, id }) as const

export const emailCampaignApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listEmailCampaigns: build.query<
      EmailCampaignPage,
      {
        status?: EmailCampaignStatus
        search?: string
        page: number
        pageSize: number
      }
    >({
      query: (params) =>
        getRequest(paths.list, {
          params: { ...params, search: params.search || undefined },
        }),
      transformResponse: (response: unknown) =>
        emailCampaignPageSchema.parse(response),
      providesTags: [listTag],
    }),
    getEmailCampaign: build.query<EmailCampaign, string>({
      query: (id) => getRequest(paths.byId(id)),
      transformResponse: (response: unknown) =>
        emailCampaignSchema.parse(response),
      providesTags: (_result, _error, id) => [campaignTag(id)],
    }),
    createEmailCampaign: build.mutation<
      EmailCampaign,
      SaveEmailCampaignRequest
    >({
      query: (body) => postRequest(paths.list, { body }),
      transformResponse: (response: unknown) =>
        emailCampaignSchema.parse(response),
      invalidatesTags: [listTag],
    }),
    updateEmailCampaign: build.mutation<
      EmailCampaign,
      SaveEmailCampaignRequest & Readonly<{ id: string }>
    >({
      query: ({ id, ...body }) => putRequest(paths.byId(id), { body }),
      transformResponse: (response: unknown) =>
        emailCampaignSchema.parse(response),
      invalidatesTags: (_result, _error, { id }) => [listTag, campaignTag(id)],
    }),
    sendEmailCampaign: build.mutation<
      EmailCampaign,
      Readonly<{ id: string; scheduledAt: string | null }>
    >({
      query: ({ id, scheduledAt }) =>
        postRequest(paths.send(id), { body: { scheduledAt } }),
      transformResponse: (response: unknown) =>
        emailCampaignSchema.parse(response),
      invalidatesTags: (_result, _error, { id }) => [
        listTag,
        campaignTag(id),
        { type: ApiTag.EmailCampaigns, id: `R:${id}` },
      ],
    }),
    cancelEmailCampaign: build.mutation<EmailCampaign, string>({
      query: (id) => postRequest(paths.cancel(id)),
      transformResponse: (response: unknown) =>
        emailCampaignSchema.parse(response),
      invalidatesTags: (_result, _error, id) => [
        listTag,
        campaignTag(id),
        { type: ApiTag.EmailCampaigns, id: `R:${id}` },
      ],
    }),
    listEmailCampaignRecipients: build.query<
      EmailCampaignRecipientPage,
      Readonly<{
        id: string
        status?: EmailCampaignRecipientStatus
        search?: string
        page: number
        pageSize: number
      }>
    >({
      query: ({ id, ...params }) =>
        getRequest(paths.recipients(id), {
          params: { ...params, search: params.search || undefined },
        }),
      transformResponse: (response: unknown) =>
        emailCampaignRecipientPageSchema.parse(response),
      providesTags: (_result, _error, { id }) => [
        { type: ApiTag.EmailCampaigns, id: `R:${id}` },
      ],
    }),
    countEmailCampaignAudience: build.query<
      EmailCampaignAudience,
      Readonly<{
        everyoneInWorkspace: boolean
        departmentIds: string[]
        userIds: string[]
        kind: EmailCampaignKind
      }>
    >({
      query: (body) => postRequest(paths.audience, { body }),
      transformResponse: (response: unknown) =>
        emailCampaignAudienceSchema.parse(response),
      keepUnusedDataFor: 0,
    }),
    listEmailCampaignTemplates: build.query<EmailCampaignTemplate[], void>({
      query: () => getRequest(paths.templates),
      transformResponse: (response: unknown) =>
        emailCampaignTemplateSchema.array().parse(response),
      providesTags: [{ type: ApiTag.EmailCampaigns, id: "TEMPLATES" }],
    }),
    previewEmailCampaign: build.mutation<
      EmailCampaignPreview,
      EmailCampaignPreviewRequest
    >({
      query: (body) => postRequest(paths.preview, { body }),
      transformResponse: (response: unknown) =>
        emailCampaignPreviewSchema.parse(response),
    }),
    sendEmailCampaignTest: build.mutation<
      EmailCampaignPreview,
      EmailCampaignPreviewRequest
    >({
      query: (body) => postRequest(paths.test, { body }),
      transformResponse: (response: unknown) =>
        emailCampaignPreviewSchema.parse(response),
    }),
    searchEmailCampaignPeople: build.query<EmailCampaignPerson[], string>({
      query: (search) =>
        getRequest(paths.people, { params: { search: search || undefined } }),
      transformResponse: (response: unknown) =>
        emailCampaignPersonSchema.array().parse(response),
      keepUnusedDataFor: 30,
    }),
    listEmailCampaignDepartments: build.query<EmailCampaignDepartment[], void>({
      query: () => getRequest(paths.departments),
      transformResponse: (response: unknown) =>
        emailCampaignDepartmentSchema.array().parse(response),
    }),
    getEmailCampaignPreference: build.query<EmailCampaignPreference, void>({
      query: () => getRequest(paths.preference),
      transformResponse: (response: unknown) =>
        emailCampaignPreferenceSchema.parse(response),
      providesTags: [preferenceTag],
    }),
    setEmailCampaignPreference: build.mutation<
      EmailCampaignPreference,
      boolean
    >({
      query: (promotions) =>
        putRequest(paths.preference, { body: { promotions } }),
      transformResponse: (response: unknown) =>
        emailCampaignPreferenceSchema.parse(response),
      invalidatesTags: [preferenceTag],
    }),
    describeEmailUnsubscribe: build.query<EmailUnsubscribe, string>({
      query: (token) => getRequest(paths.unsubscribe, { params: { token } }),
      transformResponse: (response: unknown) =>
        emailUnsubscribeSchema.parse(response),
      keepUnusedDataFor: 0,
    }),
    changeEmailUnsubscribe: build.mutation<
      EmailUnsubscribe,
      Readonly<{ token: string; unsubscribe: boolean }>
    >({
      query: (body) => postRequest(paths.unsubscribe, { body }),
      transformResponse: (response: unknown) =>
        emailUnsubscribeSchema.parse(response),
    }),
  }),
})

export const {
  useListEmailCampaignsQuery,
  useGetEmailCampaignQuery,
  useLazyGetEmailCampaignQuery,
  useCreateEmailCampaignMutation,
  useUpdateEmailCampaignMutation,
  useSendEmailCampaignMutation,
  useCancelEmailCampaignMutation,
  useListEmailCampaignRecipientsQuery,
  useCountEmailCampaignAudienceQuery,
  usePreviewEmailCampaignMutation,
  useListEmailCampaignTemplatesQuery,
  useSendEmailCampaignTestMutation,
  useSearchEmailCampaignPeopleQuery,
  useListEmailCampaignDepartmentsQuery,
  useGetEmailCampaignPreferenceQuery,
  useSetEmailCampaignPreferenceMutation,
  useDescribeEmailUnsubscribeQuery,
  useChangeEmailUnsubscribeMutation,
} = emailCampaignApi
