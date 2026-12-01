import type { RoleResponse } from "@trungpq15/lumora-core-web/features/accessControl"
import type { TenantListItemResponse } from "@trungpq15/lumora-core-web/features/tenantManagement"
import type { ManagedUserResponse } from "@trungpq15/lumora-core-web/features/userManagement"

type Paged<TItem> = Readonly<{ totalItems: number; data: readonly TItem[] }>

export type UserDirectorySummary = Readonly<{
  total: number
  items: readonly ManagedUserResponse[]
}>
export type TenantDirectorySummary = Readonly<{
  total: number
  items: readonly TenantListItemResponse[]
}>
export type RoleSummary = Readonly<{ total: number; active: number | null }>
export type ModelSummary = Readonly<{ total: number; enabled: number }>

export function summarizeUsers(
  page: Paged<ManagedUserResponse>
): UserDirectorySummary {
  return { total: page.totalItems, items: page.data }
}

export function summarizeTenants(
  page: Paged<TenantListItemResponse>
): TenantDirectorySummary {
  return { total: page.totalItems, items: page.data }
}

/** The active count is only exact when the loaded page holds every role; otherwise it is withheld. */
export function summarizeRoles(
  page: Paged<Pick<RoleResponse, "isActive">>
): RoleSummary {
  const complete = page.data.length >= page.totalItems
  return {
    total: page.totalItems,
    active: complete ? page.data.filter((role) => role.isActive).length : null,
  }
}

export function summarizeModels(
  deployments: readonly { isEnabled: boolean }[]
): ModelSummary {
  return {
    total: deployments.length,
    enabled: deployments.filter((deployment) => deployment.isEnabled).length,
  }
}
