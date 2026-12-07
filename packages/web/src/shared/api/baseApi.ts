import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { BaseQueryApi, FetchArgs } from "@reduxjs/toolkit/query"
import { authSessionExpiredEvent } from "@trungpq15/lumora-core-web/shared/api/authEvents"
import { clientEnv } from "@trungpq15/lumora-core-web/shared/config/clientEnv"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import { HttpMethod } from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  getCurrentTenantId,
  tenantIdHeaderName,
} from "@trungpq15/lumora-core-web/shared/api/tenantContext"
import {
  eventStreamQuery,
  toRequestHeaders,
} from "@trungpq15/lumora-core-web/shared/api/eventStreamQuery"
import { reportApiResponse } from "@trungpq15/lumora-core-web/shared/api/connectionMonitor"
import {
  isMaintenanceError,
  openMaintenancePage,
} from "@trungpq15/lumora-core-web/shared/api/maintenance"

export enum ApiTag {
  DataLifecycle = "DataLifecycle",
  Billing = "Billing",
  Agents = "Agents",
  AiModelDeployments = "AiModelDeployments",
  Roles = "Roles",
  Notifications = "Notifications",
  Users = "Users",
  UserRoles = "UserRoles",
  /** The signed-in person's tenants (the tenant picker). */
  TenantMemberships = "TenantMemberships",
  ChatSessions = "ChatSessions",
  StudyAdmin = "StudyAdmin",
  LearningSettings = "LearningSettings",
  IntegratedStudy = "IntegratedStudy",
  Leaderboard = "Leaderboard",
  Devices = "Devices",
  AgentGroups = "AgentGroups",
  AgentGroupConversations = "AgentGroupConversations",
  Ontology = "Ontology",
  HelpArticles = "HelpArticles",
  SupportTickets = "SupportTickets",
  SupportRouting = "SupportRouting",
  Departments = "Departments",
  EmailTemplates = "EmailTemplates",
  EmailSettings = "EmailSettings",
  EmailCampaigns = "EmailCampaigns",
  Legal = "Legal",
  JobSchedule = "JobSchedule",
  NavigationLayout = "NavigationLayout",
  Usage = "Usage",
  /** Messaging channels and the customer inbox (2026-12-07). */
  Channels = "Channels",
  Inbox = "Inbox",
}

export enum ApiTagId {
  List = "LIST",
}

const authRequestPaths = new Set<string>(Object.values(apiEndpoints.auth))

const rawBaseQuery = fetchBaseQuery({
  baseUrl: clientEnv.apiBaseUrl,
  credentials: "include",
  prepareHeaders: (headers, { arg }) => {
    const tenantId = getCurrentTenantId()
    if (tenantId && !headers.has(tenantIdHeaderName))
      headers.set(tenantIdHeaderName, tenantId)
    if (
      typeof window !== "undefined" &&
      authRequestPaths.has(getRequestPath(arg))
    ) {
      headers.set("X-OriginUrl", window.location.origin)
    }
    return headers
  },
})

type RawBaseQueryResult = Awaited<ReturnType<typeof rawBaseQuery>>

let refreshPromise: Promise<RawBaseQueryResult> | null = null

const authRequestsWithoutRefresh = new Set<string>([
  apiEndpoints.userInvitations.inspect,
  apiEndpoints.userInvitations.accept,
  apiEndpoints.auth.signup,
  apiEndpoints.auth.signin,
  apiEndpoints.auth.refresh,
  apiEndpoints.auth.logout,
  apiEndpoints.auth.verificationCode,
  apiEndpoints.auth.verifyEmail,
  apiEndpoints.auth.twoFactorSignin,
  apiEndpoints.auth.externalExchange,
])

function getRequestPath(args: string | FetchArgs): string {
  const url = typeof args === "string" ? args : args.url
  return url.split("?")[0]
}

function shouldSkipRefresh(args: string | FetchArgs): boolean {
  return authRequestsWithoutRefresh.has(getRequestPath(args))
}

function clearAuthState(api: BaseQueryApi): void {
  api.dispatch(baseApi.util.resetApiState())

  if (typeof window === "undefined") return

  window.dispatchEvent(new Event(authSessionExpiredEvent))
  if (!window.location.pathname.startsWith("/login")) {
    const returnPath = `${window.location.pathname}${window.location.search}${window.location.hash}`
    window.location.replace(`/login?next=${encodeURIComponent(returnPath)}`)
  }
}

const queryWithReauth = async (
  args: string | FetchArgs,
  api: BaseQueryApi,
  extraOptions: Parameters<typeof rawBaseQuery>[2]
) => {
  // fetchBaseQuery drains a cloned response with .text(), buffering SSE until EOF.
  const execute = async () => {
    const outcome = await (typeof args !== "string" &&
    toRequestHeaders(args.headers).get("accept") === "text/event-stream"
      ? eventStreamQuery(args, api, clientEnv.apiBaseUrl)
      : rawBaseQuery(args, api, extraOptions))
    reportApiResponse(outcome.error?.status)
    return outcome
  }
  let result = await execute()

  if (result.error?.status !== 401 || shouldSkipRefresh(args)) {
    return result
  }

  if (!refreshPromise) {
    const refreshRequest = rawBaseQuery(
      { url: apiEndpoints.auth.refresh, method: HttpMethod.Post },
      api,
      extraOptions
    )
    refreshPromise = Promise.resolve(refreshRequest).finally(() => {
      refreshPromise = null
    })
  }

  const currentRefreshPromise = refreshPromise
  if (!currentRefreshPromise) {
    clearAuthState(api)
    return result
  }

  const refreshResult = await currentRefreshPromise
  if (refreshResult.data) {
    result = await execute()
  } else if (
    refreshResult.error?.status === 401 ||
    refreshResult.error?.status === 403
  ) {
    if (getRequestPath(args) !== apiEndpoints.auth.me) clearAuthState(api)
  } else {
    return refreshResult
  }

  return result
}

// Every request (streams and token refresh included) passes here: an API under maintenance opens the maintenance page.
const baseQueryWithReauth = async (
  args: string | FetchArgs,
  api: BaseQueryApi,
  extraOptions: Parameters<typeof rawBaseQuery>[2]
) => {
  const result = await queryWithReauth(args, api, extraOptions)
  if (isMaintenanceError(result.error)) openMaintenancePage()
  return result
}

export const baseApi = createApi({
  reducerPath: "api",
  tagTypes: [
    ApiTag.DataLifecycle,
    ApiTag.Billing,
    ApiTag.Agents,
    ApiTag.AiModelDeployments,
    ApiTag.Notifications,
    ApiTag.Roles,
    ApiTag.Users,
    ApiTag.UserRoles,
    ApiTag.TenantMemberships,
    ApiTag.ChatSessions,
    ApiTag.StudyAdmin,
    ApiTag.Leaderboard,
    ApiTag.LearningSettings,
    ApiTag.IntegratedStudy,
    ApiTag.Devices,
    ApiTag.AgentGroups,
    ApiTag.AgentGroupConversations,
    ApiTag.Ontology,
    ApiTag.HelpArticles,
    ApiTag.SupportTickets,
    ApiTag.SupportRouting,
    ApiTag.Departments,
    ApiTag.EmailTemplates,
    ApiTag.EmailSettings,
    ApiTag.EmailCampaigns,
    ApiTag.Legal,
    ApiTag.JobSchedule,
    ApiTag.NavigationLayout,
    ApiTag.Usage,
    ApiTag.Channels,
    ApiTag.Inbox,
  ],
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
})
