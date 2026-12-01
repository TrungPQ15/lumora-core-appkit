import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  assignSupportTicketSchema,
  createSupportTicketSchema,
  supportAssigneesSchema,
  supportAttentionSchema,
  supportRoutingSchema,
  type AssignSupportTicket,
  type SupportAssignees,
  type SupportAttention,
  type SupportRoutingRule,
  helpArticleAdminSchema,
  helpArticleAdminSummarySchema,
  helpArticleSchema,
  helpArticleSummarySchema,
  saveHelpArticleSchema,
  supportMessageSchema,
  supportTicketListSchema,
  supportTicketSchema,
  type CreateSupportTicket,
  type HelpArticle,
  type HelpArticleAdmin,
  type HelpArticleAdminSummary,
  type HelpArticleSummary,
  type HelpCategory,
  type SaveHelpArticle,
  type SupportTicket,
  type SupportTicketList,
  type SupportTicketListParams,
} from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterContracts"

const HelpArticles = ApiTag.HelpArticles
const SupportTickets = ApiTag.SupportTickets
const SupportRouting = ApiTag.SupportRouting

function listParams({
  status,
  owner,
  page,
  pageSize,
}: SupportTicketListParams) {
  return {
    ...(status ? { status } : {}),
    ...(owner ? { owner } : {}),
    page,
    pageSize,
  }
}

export const helpCenterApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    helpArticles: build.query<
      HelpArticleSummary[],
      { locale: string; category?: HelpCategory; search?: string }
    >({
      query: ({ locale, category, search }) =>
        getRequest(apiEndpoints.help.articles, {
          params: {
            locale,
            ...(category ? { category } : {}),
            ...(search ? { search } : {}),
          },
        }),
      transformResponse: (response: unknown) =>
        helpArticleSummarySchema.array().parse(response),
      providesTags: [HelpArticles],
    }),
    helpArticle: build.query<HelpArticle, { slug: string; locale: string }>({
      query: ({ slug, locale }) =>
        getRequest(apiEndpoints.help.article(slug), { params: { locale } }),
      transformResponse: (response: unknown) =>
        helpArticleSchema.parse(response),
      providesTags: [HelpArticles],
    }),
    mySupportTickets: build.query<SupportTicketList, SupportTicketListParams>({
      query: (params) =>
        getRequest(apiEndpoints.help.tickets, { params: listParams(params) }),
      transformResponse: (response: unknown) =>
        supportTicketListSchema.parse(response),
      providesTags: [SupportTickets],
    }),
    mySupportTicket: build.query<SupportTicket, string>({
      query: (ticketId) => getRequest(apiEndpoints.help.ticket(ticketId)),
      transformResponse: (response: unknown) =>
        supportTicketSchema.parse(response),
      providesTags: [SupportTickets],
    }),
    createSupportTicket: build.mutation<SupportTicket, CreateSupportTicket>({
      query: (request) =>
        postRequest(apiEndpoints.help.tickets, {
          body: createSupportTicketSchema.parse(request),
        }),
      transformResponse: (response: unknown) =>
        supportTicketSchema.parse(response),
      invalidatesTags: [SupportTickets],
    }),
    replySupportTicket: build.mutation<
      SupportTicket,
      { ticketId: string; body: string }
    >({
      query: ({ ticketId, body }) =>
        postRequest(apiEndpoints.help.ticketMessages(ticketId), {
          body: supportMessageSchema.parse({ body }),
        }),
      transformResponse: (response: unknown) =>
        supportTicketSchema.parse(response),
      invalidatesTags: [SupportTickets],
    }),
    closeSupportTicket: build.mutation<SupportTicket, string>({
      query: (ticketId) =>
        postRequest(apiEndpoints.help.ticketClose(ticketId), { body: {} }),
      transformResponse: (response: unknown) =>
        supportTicketSchema.parse(response),
      invalidatesTags: [SupportTickets],
    }),
    adminHelpArticles: build.query<HelpArticleAdminSummary[], void>({
      query: () => getRequest(apiEndpoints.helpAdmin.articles),
      transformResponse: (response: unknown) =>
        helpArticleAdminSummarySchema.array().parse(response),
      providesTags: [HelpArticles],
    }),
    adminHelpArticle: build.query<HelpArticleAdmin, string>({
      query: (articleId) =>
        getRequest(apiEndpoints.helpAdmin.article(articleId)),
      transformResponse: (response: unknown) =>
        helpArticleAdminSchema.parse(response),
      providesTags: [HelpArticles],
    }),
    saveHelpArticle: build.mutation<
      HelpArticleAdmin,
      { id: string | null; request: SaveHelpArticle }
    >({
      query: ({ id, request }) => {
        const body = saveHelpArticleSchema.parse(request)
        return id
          ? putRequest(apiEndpoints.helpAdmin.article(id), { body })
          : postRequest(apiEndpoints.helpAdmin.articles, { body })
      },
      transformResponse: (response: unknown) =>
        helpArticleAdminSchema.parse(response),
      invalidatesTags: [HelpArticles],
    }),
    deleteHelpArticle: build.mutation<void, { id: string; version: number }>({
      query: ({ id, version }) =>
        deleteRequest(apiEndpoints.helpAdmin.article(id), {
          params: { version },
        }),
      invalidatesTags: [HelpArticles],
    }),
    supportQueue: build.query<SupportTicketList, SupportTicketListParams>({
      query: (params) =>
        getRequest(apiEndpoints.helpAdmin.tickets, {
          params: listParams(params),
        }),
      transformResponse: (response: unknown) =>
        supportTicketListSchema.parse(response),
      providesTags: [SupportTickets],
    }),
    supportQueueTicket: build.query<SupportTicket, string>({
      query: (ticketId) => getRequest(apiEndpoints.helpAdmin.ticket(ticketId)),
      transformResponse: (response: unknown) =>
        supportTicketSchema.parse(response),
      providesTags: [SupportTickets],
    }),
    answerSupportTicket: build.mutation<
      SupportTicket,
      { ticketId: string; body: string }
    >({
      query: ({ ticketId, body }) =>
        postRequest(apiEndpoints.helpAdmin.ticketMessages(ticketId), {
          body: supportMessageSchema.parse({ body }),
        }),
      transformResponse: (response: unknown) =>
        supportTicketSchema.parse(response),
      invalidatesTags: [SupportTickets],
    }),
    closeSupportQueueTicket: build.mutation<SupportTicket, string>({
      query: (ticketId) =>
        postRequest(apiEndpoints.helpAdmin.ticketClose(ticketId), { body: {} }),
      transformResponse: (response: unknown) =>
        supportTicketSchema.parse(response),
      invalidatesTags: [SupportTickets],
    }),
    /** Open requests waiting for me (mine or my department's) and for nobody; the menu badge. */
    supportAttention: build.query<SupportAttention, void>({
      query: () => getRequest(apiEndpoints.helpAdmin.attention),
      transformResponse: (response: unknown) =>
        supportAttentionSchema.parse(response),
      providesTags: [SupportTickets],
    }),
    supportAssignees: build.query<SupportAssignees, void>({
      query: () => getRequest(apiEndpoints.helpAdmin.assignees),
      transformResponse: (response: unknown) =>
        supportAssigneesSchema.parse(response),
    }),
    assignSupportTicket: build.mutation<
      SupportTicket,
      { ticketId: string } & AssignSupportTicket
    >({
      query: ({ ticketId, ...request }) =>
        putRequest(apiEndpoints.helpAdmin.ticketAssignee(ticketId), {
          body: assignSupportTicketSchema.parse(request),
        }),
      transformResponse: (response: unknown) =>
        supportTicketSchema.parse(response),
      invalidatesTags: [SupportTickets],
    }),
    supportRouting: build.query<SupportRoutingRule[], void>({
      query: () => getRequest(apiEndpoints.helpAdmin.routing),
      transformResponse: (response: unknown) =>
        supportRoutingSchema.parse(response).rules,
      providesTags: [SupportRouting],
    }),
    saveSupportRouting: build.mutation<
      SupportRoutingRule[],
      SupportRoutingRule[]
    >({
      query: (rules) =>
        putRequest(apiEndpoints.helpAdmin.routing, {
          body: supportRoutingSchema.parse({ rules }),
        }),
      transformResponse: (response: unknown) =>
        supportRoutingSchema.parse(response).rules,
      invalidatesTags: [SupportRouting],
    }),
  }),
})

export const {
  useHelpArticlesQuery,
  useHelpArticleQuery,
  useMySupportTicketsQuery,
  useMySupportTicketQuery,
  useCreateSupportTicketMutation,
  useReplySupportTicketMutation,
  useCloseSupportTicketMutation,
  useAdminHelpArticlesQuery,
  useAdminHelpArticleQuery,
  useSaveHelpArticleMutation,
  useDeleteHelpArticleMutation,
  useSupportQueueQuery,
  useSupportQueueTicketQuery,
  useAnswerSupportTicketMutation,
  useCloseSupportQueueTicketMutation,
  useSupportAttentionQuery,
  useSupportAssigneesQuery,
  useAssignSupportTicketMutation,
  useSupportRoutingQuery,
  useSaveSupportRoutingMutation,
} = helpCenterApi
