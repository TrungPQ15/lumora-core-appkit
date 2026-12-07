"use client"

import { Activity } from "lucide-react"
import { Bar, BarChart, XAxis } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  type ChartConfig,
} from "@trungpq15/lumora-core-web/components/controls"
import { DashboardWidgetCard } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardWidgetCard"
import { toWidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import { useGetStatisticsQuery } from "@trungpq15/lumora-core-web/features/statistics/api/statisticsApi"
import type { WorkspaceStatistics } from "@trungpq15/lumora-core-web/features/statistics/model/statisticsContracts"
import type { Locale } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const days = 30

const usd = (value: number, locale: Locale) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)

const day = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`))

/**
 * The dashboard's view of AI use over the last 30 days (2026-12-07): three figures and the daily bars, with the
 * Statistics page one click away. Shown to the people who may open Statistics (the audit readers).
 */
export function AiActivityCard() {
  const { t, locale } = useLocale()
  const query = useGetStatisticsQuery(days)
  const state = toWidgetState(query, t("statistics.loadFailed"), (data) => data)
  const config: ChartConfig = {
    aiRequests: {
      label: t("statistics.kpi.aiRequests"),
      color: "var(--primary)",
    },
  }
  return (
    <DashboardWidgetCard
      description={fillMessage(t("dashboard.aiActivity.description"), {
        days: `${days}`,
      })}
      empty={{ title: t("statistics.daily.empty") }}
      icon={Activity}
      id="aiActivity"
      isEmpty={(data: WorkspaceStatistics) => data.current.aiRequests === 0}
      link={{ href: "/statistics", label: t("dashboard.aiActivity.open") }}
      skeletonRows={2}
      state={state}
      title={t("dashboard.aiActivity.title")}
    >
      {(data) => (
        <div className="grid gap-4 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:items-end">
          <dl className="grid grid-cols-3 gap-3 md:grid-cols-1">
            {[
              {
                label: t("statistics.kpi.aiRequests"),
                value: new Intl.NumberFormat(locale).format(
                  data.current.aiRequests
                ),
              },
              {
                label: t("statistics.kpi.activeUsers"),
                value: new Intl.NumberFormat(locale).format(
                  data.current.activeUsers
                ),
              },
              {
                label: t("statistics.kpi.cost"),
                value: usd(data.current.costUsd, locale),
              },
            ].map((figure) => (
              <div key={figure.label}>
                <dt className="text-xs text-muted-foreground">
                  {figure.label}
                </dt>
                <dd className="text-lg font-semibold tabular-nums text-foreground">
                  {figure.value}
                </dd>
              </div>
            ))}
          </dl>
          <ChartContainer className="aspect-auto h-36 w-full" config={config}>
            <BarChart data={data.daily} margin={{ left: 0, right: 0, top: 4 }}>
              <XAxis
                axisLine={false}
                dataKey="date"
                interval="preserveStartEnd"
                minTickGap={40}
                tickFormatter={(value: string) => day(value, locale)}
                tickLine={false}
                tickMargin={6}
              />
              <ChartTooltip
                content={({ active, payload }) => {
                  const point = payload?.[0]?.payload as
                    WorkspaceStatistics["daily"][number] | undefined
                  if (!active || !point) return null
                  return (
                    <div className="rounded-md border border-border bg-popover px-3 py-2 text-xs shadow-sm">
                      <p className="font-medium text-foreground">
                        {day(point.date, locale)}
                      </p>
                      <p className="tabular-nums text-muted-foreground">
                        {t("statistics.kpi.aiRequests")}:{" "}
                        <span className="text-foreground">
                          {point.aiRequests}
                        </span>
                      </p>
                    </div>
                  )
                }}
                cursor={{ fill: "var(--muted)", opacity: 0.6 }}
              />
              <Bar
                dataKey="aiRequests"
                fill="var(--color-aiRequests)"
                isAnimationActive={false}
                maxBarSize={18}
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        </div>
      )}
    </DashboardWidgetCard>
  )
}
