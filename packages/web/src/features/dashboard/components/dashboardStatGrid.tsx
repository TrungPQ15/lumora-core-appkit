"use client"

import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import type { DashboardStatContribution } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardContributions"
import { statGridClass } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardLayout"
import {
  DashboardStatCard,
  type DashboardStat,
} from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardStatCard"
import type { DashboardTone } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardTone"
import type { WidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { cn } from "@trungpq15/lumora-core-web/shared/utils"

export type DashboardStatEntry = Readonly<{
  id: string
  visible: boolean
  label: string
  href?: string
  icon: LucideIcon
  tone?: DashboardTone
  state: WidgetState<DashboardStat>
  /** Position among the grid's stats; defaults to 10, 20, 30… in list order. */
  order?: number
}>

type GridItem = Readonly<{ id: string; order: number; node: ReactNode }>

/**
 * Renders only the permitted stat cards and balances the row for however many remain. `extra`
 * are permitted product stats; each renders its own card (or nothing, which hides its cell).
 */
export function DashboardStatGrid({
  stats,
  extra = [],
  tenantId = null,
}: Readonly<{
  stats: readonly DashboardStatEntry[]
  extra?: readonly DashboardStatContribution[]
  tenantId?: string | null
}>) {
  const { t } = useLocale()
  const items: GridItem[] = [
    ...stats.flatMap((stat, index) =>
      stat.visible
        ? [
            {
              id: stat.id,
              order: stat.order ?? (index + 1) * 10,
              node: (
                <DashboardStatCard
                  href={stat.href}
                  icon={stat.icon}
                  label={stat.label}
                  state={stat.state}
                  tone={stat.tone}
                />
              ),
            },
          ]
        : []
    ),
    ...extra.map(({ id, order, Stat }) => ({
      id,
      order,
      node: <Stat tenantId={tenantId} />,
    })),
  ].sort((left, right) => left.order - right.order)
  if (items.length === 0) return null

  return (
    <section
      aria-label={t("dashboard.workspaceMetrics")}
      className={cn("grid gap-3", statGridClass(items.length))}
    >
      {items.map((item) => (
        <div className="min-w-0 empty:hidden [&>*]:h-full" key={item.id}>
          {item.node}
        </div>
      ))}
    </section>
  )
}
