import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  addTenantMemberRequestSchema,
  tenantMemberCandidateSchema,
  type TenantMemberCandidate,
  createTenantDomainRequestSchema,
  createTenantWithHostsRequestSchema,
  tenantDomainManagementResponseSchema,
  tenantListItemSchema,
  tenantManagementMemberResponseSchema,
  tenantManagementResponseSchema,
  tenantResolutionResponseSchema,
  selectTenantContextRequestSchema,
  tenantMembershipResponseSchema,
  tenantResolveQuerySchema,
  tenantAgentSettingsSchema,
  updateTenantAgentCategoriesSchema,
  updateTenantAgentFunctionsSchema,
  updateTenantAgentPersonalPluginsSchema,
  type UpdateTenantAgentPersonalPlugins,
  type TenantAgentSettings,
  type UpdateTenantAgentCategories,
  type UpdateTenantAgentFunctions,
  updateTenantDomainRequestSchema,
  updateTenantMemberRequestSchema,
  updateTenantRequestSchema,
  type TenantResolutionResponse,
  type TenantResolveQuery,
  type SelectTenantContextRequest,
  type TenantContextResponse,
  type TenantMembershipResponse,
  type TenantListQuery,
  type TenantListItemResponse,
  type TenantManagementResponse,
  type TenantDomainManagementResponse,
  type TenantManagementMemberResponse,
  type CreateTenantRequest,
  type UpdateTenantRequest,
  type CreateTenantDomainRequest,
  type UpdateTenantDomainRequest,
  type AddTenantMemberRequest,
  type UpdateTenantMemberRequest,
} from "@trungpq15/lumora-core-web/features/tenantManagement/model/tenantContracts"
import { profileResponseSchema } from "@trungpq15/lumora-core-web/shared/api/identityContracts"
import {
  pagedResultSchema,
  pageQuerySchema,
  type PagedResult,
} from "@trungpq15/lumora-core-web/shared/api/paginationContracts"

export const tenantManagementApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    resolveTenant: build.query<TenantResolutionResponse, TenantResolveQuery>({
      query: (query) =>
        getRequest(apiEndpoints.tenants.resolve, {
          params: tenantResolveQuerySchema.parse(query),
        }),
      transformResponse: (response: unknown) =>
        tenantResolutionResponseSchema.parse(response),
    }),
    listTenants: build.query<
      PagedResult<TenantListItemResponse>,
      TenantListQuery
    >({
      query: (query) =>
        getRequest(apiEndpoints.tenants.list, {
          params: pageQuerySchema.parse(query),
        }),
      transformResponse: (response: unknown) =>
        pagedResultSchema(tenantListItemSchema).parse(response),
    }),
    getTenantAgentSettings: build.query<TenantAgentSettings, string>({
      query: (tenantId) =>
        getRequest(apiEndpoints.tenants.agentSettings(tenantId)),
      transformResponse: (response: unknown) =>
        tenantAgentSettingsSchema.parse(response),
      providesTags: (_result, _error, tenantId) => [
        { type: ApiTag.Agents, id: `TENANT-SETTINGS-${tenantId}` },
      ],
    }),
    // Agent editors read the current tenant's categories and tools, so both change invalidate those lists too.
    updateTenantAgentCategories: build.mutation<
      TenantAgentSettings,
      { tenantId: string; body: UpdateTenantAgentCategories }
    >({
      query: ({ tenantId, body }) =>
        putRequest(apiEndpoints.tenants.agentCategories(tenantId), {
          body: updateTenantAgentCategoriesSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        tenantAgentSettingsSchema.parse(response),
      invalidatesTags: [
        { type: ApiTag.Agents, id: "CATEGORIES" },
        { type: ApiTag.Agents, id: "LIST" },
      ],
      async onQueryStarted({ tenantId }, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled
        dispatch(
          tenantManagementApi.util.upsertQueryData(
            "getTenantAgentSettings",
            tenantId,
            data
          )
        )
      },
    }),
    updateTenantAgentFunctions: build.mutation<
      TenantAgentSettings,
      { tenantId: string; body: UpdateTenantAgentFunctions }
    >({
      query: ({ tenantId, body }) =>
        putRequest(apiEndpoints.tenants.agentFunctions(tenantId), {
          body: updateTenantAgentFunctionsSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        tenantAgentSettingsSchema.parse(response),
      invalidatesTags: [{ type: ApiTag.Agents, id: "FUNCTIONS" }],
      async onQueryStarted({ tenantId }, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled
        dispatch(
          tenantManagementApi.util.upsertQueryData(
            "getTenantAgentSettings",
            tenantId,
            data
          )
        )
      },
    }),
    // The current workspace's own settings, edited from Settings (CAN_MANAGE_AGENT_TOOLS).
    getCurrentAgentSettings: build.query<TenantAgentSettings, void>({
      query: () => getRequest(apiEndpoints.currentAgentSettings.get),
      transformResponse: (response: unknown) =>
        tenantAgentSettingsSchema.parse(response),
      providesTags: [{ type: ApiTag.Agents, id: "CURRENT-SETTINGS" }],
    }),
    updateCurrentAgentPersonalPlugins: build.mutation<
      TenantAgentSettings,
      UpdateTenantAgentPersonalPlugins
    >({
      query: (body) =>
        putRequest(apiEndpoints.currentAgentSettings.personalPlugins, {
          body: updateTenantAgentPersonalPluginsSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        tenantAgentSettingsSchema.parse(response),
      // The caller's own plugin list shows the limit.
      invalidatesTags: [{ type: ApiTag.Agents, id: "MY-PLUGINS" }],
      async onQueryStarted(_body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled
        dispatch(
          tenantManagementApi.util.upsertQueryData(
            "getCurrentAgentSettings",
            undefined,
            data
          )
        )
      },
    }),
    updateCurrentAgentCategories: build.mutation<
      TenantAgentSettings,
      UpdateTenantAgentCategories
    >({
      query: (body) =>
        putRequest(apiEndpoints.currentAgentSettings.categories, {
          body: updateTenantAgentCategoriesSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        tenantAgentSettingsSchema.parse(response),
      invalidatesTags: [
        { type: ApiTag.Agents, id: "CATEGORIES" },
        { type: ApiTag.Agents, id: "LIST" },
      ],
      async onQueryStarted(_body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled
        dispatch(
          tenantManagementApi.util.upsertQueryData(
            "getCurrentAgentSettings",
            undefined,
            data
          )
        )
      },
    }),
    updateCurrentAgentFunctions: build.mutation<
      TenantAgentSettings,
      UpdateTenantAgentFunctions
    >({
      query: (body) =>
        putRequest(apiEndpoints.currentAgentSettings.functions, {
          body: updateTenantAgentFunctionsSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        tenantAgentSettingsSchema.parse(response),
      invalidatesTags: [{ type: ApiTag.Agents, id: "FUNCTIONS" }],
      async onQueryStarted(_body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled
        dispatch(
          tenantManagementApi.util.upsertQueryData(
            "getCurrentAgentSettings",
            undefined,
            data
          )
        )
      },
    }),
    getTenant: build.query<TenantManagementResponse, string>({
      query: (tenantId) => getRequest(apiEndpoints.tenants.byId(tenantId)),
      transformResponse: (response: unknown) =>
        tenantManagementResponseSchema.parse(response),
    }),
    createTenant: build.mutation<TenantManagementResponse, CreateTenantRequest>(
      {
        query: (body) =>
          postRequest(apiEndpoints.tenants.list, {
            body: createTenantWithHostsRequestSchema.parse(body),
          }),
        transformResponse: (response: unknown) =>
          tenantManagementResponseSchema.parse(response),
        // The creator joins the new tenant as its Owner: the tenant picker shows it at once.
        invalidatesTags: [ApiTag.TenantMemberships],
      }
    ),
    updateTenant: build.mutation<
      TenantManagementResponse,
      { tenantId: string; body: UpdateTenantRequest }
    >({
      query: ({ tenantId, body }) =>
        putRequest(apiEndpoints.tenants.byId(tenantId), {
          body: updateTenantRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        tenantManagementResponseSchema.parse(response),
    }),
    deactivateTenant: build.mutation<void, string>({
      query: (tenantId) =>
        postRequest(apiEndpoints.tenants.deactivate(tenantId)),
    }),
    activateTenant: build.mutation<void, string>({
      query: (tenantId) => postRequest(apiEndpoints.tenants.activate(tenantId)),
    }),
    addTenantDomain: build.mutation<
      TenantDomainManagementResponse,
      { tenantId: string; body: CreateTenantDomainRequest }
    >({
      query: ({ tenantId, body }) =>
        postRequest(apiEndpoints.tenants.domains(tenantId), {
          body: createTenantDomainRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        tenantDomainManagementResponseSchema.parse(response),
    }),
    updateTenantDomain: build.mutation<
      TenantDomainManagementResponse,
      { tenantId: string; domainId: string; body: UpdateTenantDomainRequest }
    >({
      query: ({ tenantId, domainId, body }) =>
        putRequest(apiEndpoints.tenants.domain(tenantId, domainId), {
          body: updateTenantDomainRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        tenantDomainManagementResponseSchema.parse(response),
    }),
    removeTenantDomain: build.mutation<
      void,
      { tenantId: string; domainId: string }
    >({
      query: ({ tenantId, domainId }) =>
        deleteRequest(apiEndpoints.tenants.domain(tenantId, domainId)),
    }),
    listTenantMembers: build.query<
      PagedResult<TenantManagementMemberResponse>,
      TenantListQuery & { tenantId: string }
    >({
      query: ({ tenantId, ...query }) =>
        getRequest(apiEndpoints.tenants.members(tenantId), {
          params: pageQuerySchema.parse(query),
        }),
      transformResponse: (response: unknown) =>
        pagedResultSchema(tenantManagementMemberResponseSchema).parse(response),
    }),
    listTenantMemberCandidates: build.query<
      TenantMemberCandidate[],
      { tenantId: string; search: string }
    >({
      query: ({ tenantId, search }) =>
        getRequest(apiEndpoints.tenants.memberCandidates(tenantId), {
          params: search ? { search } : {},
        }),
      transformResponse: (response: unknown) =>
        tenantMemberCandidateSchema.array().parse(response),
    }),
    addTenantMember: build.mutation<
      TenantManagementMemberResponse,
      { tenantId: string; body: AddTenantMemberRequest }
    >({
      query: ({ tenantId, body }) =>
        postRequest(apiEndpoints.tenants.members(tenantId), {
          body: addTenantMemberRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        tenantManagementMemberResponseSchema.parse(response),
    }),
    updateTenantMember: build.mutation<
      TenantManagementMemberResponse,
      { tenantId: string; userId: string; body: UpdateTenantMemberRequest }
    >({
      query: ({ tenantId, userId, body }) =>
        putRequest(apiEndpoints.tenants.member(tenantId, userId), {
          body: updateTenantMemberRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        tenantManagementMemberResponseSchema.parse(response),
    }),
    removeTenantMember: build.mutation<
      void,
      { tenantId: string; userId: string }
    >({
      query: ({ tenantId, userId }) =>
        deleteRequest(apiEndpoints.tenants.member(tenantId, userId)),
    }),
    listTenantMemberships: build.query<TenantMembershipResponse[], void>({
      query: () => getRequest(apiEndpoints.auth.tenantMemberships),
      transformResponse: (response: unknown) =>
        tenantMembershipResponseSchema.array().parse(response),
      providesTags: [ApiTag.TenantMemberships],
    }),
    selectTenantContext: build.mutation<
      TenantContextResponse,
      SelectTenantContextRequest
    >({
      query: (body) =>
        postRequest(apiEndpoints.auth.tenantContext, {
          body: selectTenantContextRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        profileResponseSchema.parse(response),
    }),
  }),
})

export const {
  useActivateTenantMutation,
  useAddTenantDomainMutation,
  useAddTenantMemberMutation,
  useListTenantMemberCandidatesQuery,
  useCreateTenantMutation,
  useDeactivateTenantMutation,
  useGetTenantQuery,
  useListTenantMembersQuery,
  useListTenantMembershipsQuery,
  useListTenantsQuery,
  useRemoveTenantDomainMutation,
  useRemoveTenantMemberMutation,
  useResolveTenantQuery,
  useSelectTenantContextMutation,
  useUpdateTenantDomainMutation,
  useUpdateTenantMemberMutation,
  useUpdateTenantMutation,
  useGetTenantAgentSettingsQuery,
  useGetCurrentAgentSettingsQuery,
  useUpdateCurrentAgentCategoriesMutation,
  useUpdateCurrentAgentFunctionsMutation,
  useUpdateCurrentAgentPersonalPluginsMutation,
  useUpdateTenantAgentCategoriesMutation,
  useUpdateTenantAgentFunctionsMutation,
} = tenantManagementApi
