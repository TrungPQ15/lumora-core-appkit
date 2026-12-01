"use client"

import { Bot } from "lucide-react"
import { Pie, PieChart } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@trungpq15/lumora-core-web/components/controls"
import { AgentStatus } from "@trungpq15/lumora-core-web/features/agentManagement"
import { DashboardWidgetCard } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardWidgetCard"
import type { AgentSummary } from "@trungpq15/lumora-core-web/features/dashboard/model/agentSummary"
import { formatCount } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"
import type { WidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const statusStyles: Readonly<
  Record<AgentStatus, { labelKey: MessageKey; color: string }>
> = {
  [AgentStatus.Published]: {
    labelKey: "agents.published",
    color: "var(--chart-2)",
  },
  [AgentStatus.Ready]: { labelKey: "agents.ready", color: "var(--chart-1)" },
  [AgentStatus.Provisioning]: {
    labelKey: "agents.provisioning",
    color: "var(--chart-3)",
  },
  [AgentStatus.Draft]: { labelKey: "agents.draft", color: "var(--chart-4)" },
  [AgentStatus.Failed]: {
    labelKey: "agents.failed",
    color: "var(--destructive)",
  },
  [AgentStatus.Archived]: {
    labelKey: "agents.archived",
    color: "var(--muted-foreground)",
  },
}

function AgentStatusChart({ summary }: Readonly<{ summary: AgentSummary }>) {
  const { locale, t } = useLocale()
  // Archived agents are history, not state: drawn in the ring they would swamp the few agents that are in use.
  const inUse = summary.slices.filter(
    ({ status }) => status !== AgentStatus.Archived
  )
  const archived =
    summary.slices.find(({ status }) => status === AgentStatus.Archived)
      ?.count ?? 0
  const slices = inUse.length > 0 ? inUse : summary.slices
  const shownTotal = slices.reduce((sum, { count }) => sum + count, 0)
  const config: ChartConfig = Object.fromEntries(
    slices.map(({ status }) => [
      status,
      {
        label: t(statusStyles[status].labelKey),
        color: statusStyles[status].color,
      },
    ])
  )
  const data = slices.map(({ status, count }) => ({
    status,
    count,
    fill: `var(--color-${status})`,
  }))
  const description = summary.slices
    .map(
      ({ status, count }) =>
        `${t(statusStyles[status].labelKey)} ${formatCount(count, locale)}`
    )
    .join(", ")

  return (
    <div className="@container flex h-full items-center justify-center">
      <div className="flex flex-col items-center gap-5 @md:flex-row">
        <div
          aria-label={`${t("dashboard.agentStatus.title")}: ${description}`}
          className="relative size-40 shrink-0"
          role="img"
        >
          <ChartContainer className="aspect-square size-full" config={config}>
            <PieChart accessibilityLayer={false}>
              <ChartTooltip
                content={<ChartTooltipContent hideLabel nameKey="status" />}
                cursor={false}
              />
              <Pie
                data={data}
                dataKey="count"
                innerRadius="66%"
                isAnimationActive={false}
                nameKey="status"
                outerRadius="100%"
                paddingAngle={data.length > 1 ? 3 : 0}
                stroke="var(--card)"
                strokeWidth={2}
              />
            </PieChart>
          </ChartContainer>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-content-center text-center"
          >
            <span className="text-2xl font-semibold tracking-tight tabular-nums">
              {formatCount(shownTotal, locale)}
            </span>
            <span className="text-xs text-muted-foreground">
              {t("dashboard.metric.agentsTotal")}
            </span>
          </div>
        </div>
        <ul className="w-full min-w-0 space-y-2 @md:max-w-56">
          {slices.map(({ status, count }) => (
            <li className="flex items-center gap-2 text-sm" key={status}>
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: statusStyles[status].color }}
              />
              <span className="min-w-0 flex-1 truncate">
                {t(statusStyles[status].labelKey)}
              </span>
              <span className="font-medium tabular-nums">
                {formatCount(count, locale)}
              </span>
            </li>
          ))}
          {inUse.length > 0 && archived > 0 ? (
            <li className="flex items-center gap-2 border-t border-border pt-2 text-xs text-muted-foreground">
              <span className="min-w-0 flex-1 truncate">
                {t(statusStyles[AgentStatus.Archived].labelKey)}
              </span>
              <span className="tabular-nums">
                {formatCount(archived, locale)}
              </span>
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  )
}

export function AgentStatusCard({
  state,
  className,
}: Readonly<{ state: WidgetState<AgentSummary>; className?: string }>) {
  const { t } = useLocale()

  return (
    <DashboardWidgetCard
      className={className}
      description={t("dashboard.agentStatus.description")}
      empty={{
        title: t("dashboard.agentStatus.empty"),
        description: t("dashboard.agentStatus.emptyHint"),
      }}
      icon={Bot}
      id="dashboard-agent-status"
      isEmpty={(summary) => summary.total === 0}
      link={{ href: "/agents", label: t("common.viewAll") }}
      skeletonRows={4}
      state={state}
      title={t("dashboard.agentStatus.title")}
    >
      {(summary) => <AgentStatusChart summary={summary} />}
    </DashboardWidgetCard>
  )
}
