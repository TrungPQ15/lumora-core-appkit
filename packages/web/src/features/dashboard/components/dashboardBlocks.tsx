"use client"

import type { ReactNode } from "react"
import {
  hasPermission,
  type Permission,
} from "@trungpq15/lumora-core-web/features/accessControl/model/permissionHelpers"
import { PermissionCode } from "@trungpq15/lumora-core-web/features/accessControl/model/permissionCodes"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  DashboardStatGrid,
  type DashboardStatEntry,
} from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardStatGrid"
import type { DashboardViewId } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardAccess"
import type {
  DashboardContributions,
  DashboardStatContribution,
  DashboardWidgetWidth,
} from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardContributions"
import { useLumoraProduct } from "@trungpq15/lumora-core-web/features/product/lumoraProductContext"
import { cn } from "@trungpq15/lumora-core-web/shared/utils"

/** A stat grid of Core entries; product stats that target the same block id join it. */
export type CoreStatsBlock = Readonly<{
  kind: "stats"
  id: string
  order: number
  stats: readonly DashboardStatEntry[]
}>

/** A Core card; `visible` is the permission decision, `content` the card itself. */
export type CoreWidgetBlock = Readonly<{
  kind: "widget"
  id: string
  order: number
  width: DashboardWidgetWidth
  visible: boolean
  content: ReactNode
}>

export type CoreDashboardBlock = CoreStatsBlock | CoreWidgetBlock

type Placed =
  | Readonly<{
      kind: "stats"
      id: string
      order: number
      stats: readonly DashboardStatEntry[]
      extra: readonly DashboardStatContribution[]
    }>
  | Readonly<{
      kind: "widget"
      id: string
      order: number
      width: DashboardWidgetWidth
      content: ReactNode
    }>

// Widgets flow in wrapping rows; each takes its share on large screens and grows to close a short
// row, and an item that renders nothing is removed (`empty:hidden`), so permission or data gaps
// never leave holes.
const widgetWidth: Readonly<Record<DashboardWidgetWidth, string>> = {
  full: "lg:basis-full",
  twoThirds: "lg:basis-[calc((100%_-_1.25rem)*2/3)]",
  half: "lg:basis-[calc((100%_-_1.25rem)/2)]",
  third: "lg:basis-[calc((100%_-_2.5rem)/3)]",
}

export function isContributionAllowed(
  session: Parameters<typeof hasPermission>[0],
  requiredPermissions: readonly Permission[]
): boolean {
  return (
    hasPermission(session, PermissionCode.OverviewView) &&
    requiredPermissions.every((permission) =>
      hasPermission(session, permission)
    )
  )
}

/** Views the product adds something to that this session may see. */
export function productDashboardViews(
  session: Parameters<typeof hasPermission>[0],
  dashboard: DashboardContributions | undefined
): ReadonlySet<DashboardViewId> {
  const views = new Set<DashboardViewId>()
  if (!dashboard) return views
  const blockViews = new Map(
    (dashboard.statBlocks ?? []).map((block) => [block.id, block.view])
  )
  for (const stat of dashboard.stats ?? []) {
    const view =
      blockViews.get(stat.block) ??
      (stat.block.startsWith("admin.")
        ? "admin"
        : stat.block.startsWith("member.")
          ? "member"
          : undefined)
    if (view && isContributionAllowed(session, stat.requiredPermissions))
      views.add(view)
  }
  for (const widget of dashboard.widgets ?? []) {
    if (isContributionAllowed(session, widget.requiredPermissions))
      views.add(widget.view)
  }
  return views
}

/**
 * Lays out one dashboard view: Core blocks and the product's stat blocks and widgets, in order.
 * Consecutive widgets share one wrapping row container.
 */
export function DashboardBlocks({
  view,
  blocks,
  tenantId,
}: Readonly<{
  view: DashboardViewId
  blocks: readonly CoreDashboardBlock[]
  tenantId: string | null
}>) {
  const session = useAuthSession()
  const dashboard = useLumoraProduct().dashboard
  const allowed = (required: readonly Permission[]) =>
    isContributionAllowed(session, required)

  const productStats = (dashboard?.stats ?? []).filter((stat) =>
    allowed(stat.requiredPermissions)
  )
  const statsFor = (blockId: string) =>
    productStats.filter((stat) => stat.block === blockId)
  const placed: Placed[] = [
    ...blocks.flatMap((block): Placed[] =>
      block.kind === "stats"
        ? [{ ...block, extra: statsFor(block.id) }]
        : block.visible
          ? [
              {
                kind: "widget",
                id: block.id,
                order: block.order,
                width: block.width,
                content: block.content,
              },
            ]
          : []
    ),
    ...(dashboard?.statBlocks ?? [])
      .filter((block) => block.view === view)
      .map((block): Placed => ({
        kind: "stats",
        id: block.id,
        order: block.order,
        stats: [],
        extra: statsFor(block.id),
      })),
    ...(dashboard?.widgets ?? [])
      .filter(
        (widget) => widget.view === view && allowed(widget.requiredPermissions)
      )
      .map(({ id, order, width, Widget }): Placed => ({
        kind: "widget",
        id,
        order,
        width,
        content: <Widget tenantId={tenantId} />,
      })),
  ].sort((left, right) => left.order - right.order)

  const sections: ReactNode[] = []
  let row: Extract<Placed, { kind: "widget" }>[] = []
  const closeRow = () => {
    if (row.length === 0) return
    sections.push(
      <div className="flex flex-wrap gap-5" key={`row-${row[0].id}`}>
        {row.map((widget) => (
          <div
            className={cn(
              "min-w-0 grow basis-full empty:hidden",
              widgetWidth[widget.width]
            )}
            key={widget.id}
          >
            {widget.content}
          </div>
        ))}
      </div>
    )
    row = []
  }
  for (const item of placed) {
    if (item.kind === "widget") {
      row.push(item)
      continue
    }
    closeRow()
    sections.push(
      <DashboardStatGrid
        extra={item.extra}
        key={item.id}
        stats={item.stats}
        tenantId={tenantId}
      />
    )
  }
  closeRow()
  return <>{sections}</>
}
