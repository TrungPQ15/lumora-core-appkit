import type { ComponentType } from "react"
import type { LucideIcon } from "lucide-react"
import type { Permission } from "@trungpq15/lumora-core-web/features/accessControl/model/permissionHelpers"
import type { DashboardViewId } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardAccess"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

/** Props every product dashboard item receives. */
export type DashboardItemProps = Readonly<{
  /** The session's active tenant; tenant-scoped data needs it. */
  tenantId: string | null
  className?: string
}>

/** How much of a dashboard row a widget takes on large screens; it grows to fill a short row. */
export type DashboardWidgetWidth = "full" | "twoThirds" | "half" | "third"

/**
 * A grid of stat cards placed among the widgets. Core owns `admin.overview` and `member.overview`;
 * a product adds stats to them or declares its own block (for example the learners block).
 */
export type DashboardStatBlock = Readonly<{
  id: string
  view: DashboardViewId
  /** Position among the view's blocks and widgets (Core uses 10, 30, 40, 50…). */
  order: number
}>

/** One stat card; the component renders a `DashboardStatCard` and fetches its own data. */
export type DashboardStatContribution = Readonly<{
  id: string
  block: string
  order: number
  /** All are needed, together with Overview.View. */
  requiredPermissions: readonly Permission[]
  Stat: ComponentType<DashboardItemProps>
}>

/** A card in the view's widget flow. Render nothing (`null`) to step aside; the row closes up. */
export type DashboardWidgetContribution = Readonly<{
  id: string
  view: DashboardViewId
  order: number
  width: DashboardWidgetWidth
  requiredPermissions: readonly Permission[]
  Widget: ComponentType<DashboardItemProps>
}>

/**
 * A shortcut in the view's quick actions.
 * @deprecated Not shown since 2026-12-07: the dashboard has no quick actions (the menu holds the same links).
 * Kept so products that still list them keep building.
 */
export type DashboardQuickActionContribution = Readonly<{
  id: string
  view: DashboardViewId
  order: number
  href: string
  labelKey: MessageKey
  icon: LucideIcon
  requiredPermissions: readonly Permission[]
}>

/** Everything a product adds to the Core dashboard. */
export type DashboardContributions = Readonly<{
  statBlocks?: readonly DashboardStatBlock[]
  stats?: readonly DashboardStatContribution[]
  widgets?: readonly DashboardWidgetContribution[]
  /** @deprecated Ignored since 2026-12-07; see {@link DashboardQuickActionContribution}. */
  quickActions?: readonly DashboardQuickActionContribution[]
}>
