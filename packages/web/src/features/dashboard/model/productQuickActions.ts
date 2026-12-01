import {
  hasPermission,
  type PermissionSubject,
} from "@trungpq15/lumora-core-web/features/accessControl/model/permissionHelpers"
import { PermissionCode } from "@trungpq15/lumora-core-web/features/accessControl/model/permissionCodes"
import type { DashboardQuickAction } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardActions"
import type { LumoraProduct } from "@trungpq15/lumora-core-web/features/product/lumoraProduct"

/** The product's quick actions this session may open (all required permissions plus Overview.View). */
export function productQuickActions(
  product: LumoraProduct,
  session: PermissionSubject
): DashboardQuickAction[] {
  if (!hasPermission(session, PermissionCode.OverviewView)) return []
  return (product.dashboard?.quickActions ?? [])
    .filter((action) =>
      action.requiredPermissions.every((permission) =>
        hasPermission(session, permission)
      )
    )
    .map(({ id, view, order, href, labelKey, icon }) => ({
      id,
      view,
      order,
      href,
      labelKey,
      icon,
    }))
}
