/**
 * The public building blocks of the Core dashboard, for products that add stats and widgets
 * (see `DashboardContributions`). Import from "@trungpq15/lumora-core-web/features/dashboard/widgets".
 */
export {
  DashboardStatCard,
  type DashboardStat,
} from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardStatCard"
export {
  DashboardStatGrid,
  type DashboardStatEntry,
} from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardStatGrid"
export {
  dashboardToneChip,
  dashboardToneText,
  type DashboardTone,
} from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardTone"
export * from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardWidgetCard"
export {
  LearningProgressRing as DashboardProgressRing,
  LearningProgressRing,
} from "@trungpq15/lumora-core-web/features/dashboard/components/learningProgressRing"
export * from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"
export * from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
export type * from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardContributions"
export type { DashboardViewId } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardAccess"
