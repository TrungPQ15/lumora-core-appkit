"use client"

import {
  allRolesQuery,
  useListRolesQuery,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useListAgentsQuery } from "@trungpq15/lumora-core-web/features/agentManagement"
import { useListAiModelDeploymentsQuery } from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement"
import { useListAuditLogsQuery } from "@trungpq15/lumora-core-web/features/auditLogs"
import {
  summarizeAgents,
  type AgentSummary,
} from "@trungpq15/lumora-core-web/features/dashboard/model/agentSummary"
import {
  summarizeAudit,
  type AuditSummary,
} from "@trungpq15/lumora-core-web/features/dashboard/model/auditSummary"
import type { DashboardAccess } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardAccess"
import {
  summarizeModels,
  summarizeRoles,
  summarizeTenants,
  summarizeUsers,
  type ModelSummary,
  type RoleSummary,
  type TenantDirectorySummary,
  type UserDirectorySummary,
} from "@trungpq15/lumora-core-web/features/dashboard/model/workspaceSummary"
import {
  toWidgetState,
  type WidgetState,
} from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import { useListTenantsQuery } from "@trungpq15/lumora-core-web/features/tenantManagement"
import { useListUsersQuery } from "@trungpq15/lumora-core-web/features/userManagement"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export type AdminDashboardData = Readonly<{
  users: WidgetState<UserDirectorySummary>
  agents: WidgetState<AgentSummary>
  tenants: WidgetState<TenantDirectorySummary>
  aiModels: WidgetState<ModelSummary>
  roles: WidgetState<RoleSummary>
  audit: WidgetState<AuditSummary>
}>

const usersPreview = { page: 1, pageSize: 6 } as const
const tenantsPreview = { page: 1, pageSize: 6 } as const
const auditPreview = {
  page: 1,
  pageSize: 6,
  source: "all",
  outcome: "all",
} as const

/** Dashboards are revisited often, so cached data older than 30 seconds is refreshed on mount. */
function queryOptions(allowed: boolean) {
  return { skip: !allowed, refetchOnMountOrArgChange: 30 } as const
}

/** Every query is skipped unless the matching capability was granted by the exact view permission. */
export function useAdminDashboardData(
  access: DashboardAccess
): AdminDashboardData {
  const { t } = useLocale()
  const fallbackMessage = t("dashboard.loadFailed")
  const users = useListUsersQuery(usersPreview, queryOptions(access.users))
  const agents = useListAgentsQuery({}, queryOptions(access.agents))
  const tenants = useListTenantsQuery(
    tenantsPreview,
    queryOptions(access.tenants)
  )
  const aiModels = useListAiModelDeploymentsQuery(
    {},
    queryOptions(access.aiModels)
  )
  const roles = useListRolesQuery(allRolesQuery, queryOptions(access.roles))
  const audit = useListAuditLogsQuery(auditPreview, queryOptions(access.audit))

  return {
    users: toWidgetState(users, fallbackMessage, summarizeUsers),
    agents: toWidgetState(agents, fallbackMessage, summarizeAgents),
    tenants: toWidgetState(tenants, fallbackMessage, summarizeTenants),
    aiModels: toWidgetState(aiModels, fallbackMessage, summarizeModels),
    roles: toWidgetState(roles, fallbackMessage, summarizeRoles),
    audit: toWidgetState(audit, fallbackMessage, (page) =>
      summarizeAudit(page)
    ),
  }
}
