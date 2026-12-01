import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import type { AuthSession } from "@trungpq15/lumora-core-web/features/auth"

export type DashboardViewId = "admin" | "member"

export type DashboardCapability =
  | "users"
  | "agents"
  | "tenants"
  | "aiModels"
  | "roles"
  | "audit"
  | "notifications"
  | "billing"
  | "chat"
  | "settings"

export type DashboardAccess = Readonly<Record<DashboardCapability, boolean>>

const viewCapabilities: Readonly<
  Record<DashboardViewId, readonly DashboardCapability[]>
> = {
  admin: ["users", "agents", "tenants", "aiModels", "roles", "audit"],
  member: ["notifications", "billing", "chat"],
}

/**
 * Every capability maps to the exact permission the backend requires to read its data.
 * Manage permissions never imply view access, and nothing is granted without Overview.View.
 */
export function resolveDashboardAccess(
  session: AuthSession | null | undefined
): DashboardAccess {
  const canViewOverview = hasPermission(session, PermissionCode.OverviewView)
  const allowed = (permission: PermissionCode) =>
    canViewOverview && hasPermission(session, permission)

  return {
    users: allowed(PermissionCode.UserView),
    agents: allowed(PermissionCode.AgentView),
    tenants: allowed(PermissionCode.TenantView),
    aiModels: allowed(PermissionCode.AiModelView),
    roles: allowed(PermissionCode.RoleView),
    audit: allowed(PermissionCode.AuditView),
    notifications: allowed(PermissionCode.NotificationsView),
    billing: allowed(PermissionCode.BillingView),
    chat: allowed(PermissionCode.AgentChat),
    settings: allowed(PermissionCode.SettingsView),
  }
}

/**
 * Administration first, then the personal workspace; a view exists when any of its capabilities
 * does, or when the product adds something to it that the user may see.
 */
export function resolveDashboardViews(
  access: DashboardAccess,
  productViews: ReadonlySet<DashboardViewId> = new Set()
): DashboardViewId[] {
  return (Object.keys(viewCapabilities) as DashboardViewId[]).filter(
    (view) =>
      productViews.has(view) ||
      viewCapabilities[view].some((capability) => access[capability])
  )
}
