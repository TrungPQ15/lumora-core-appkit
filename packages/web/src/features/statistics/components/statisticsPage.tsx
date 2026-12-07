"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Button,
  ChartContainer,
  ChartTooltip,
  Skeleton,
  Tabs,
  TabsList,
  TabsTrigger,
  type ChartConfig,
} from "@trungpq15/lumora-core-web/components/controls"
import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { useGetStatisticsQuery } from "@trungpq15/lumora-core-web/features/statistics/api/statisticsApi"
import {
  changePercent,
  statisticsPeriods,
  type StatisticsPeriod,
  type WorkspaceStatistics,
} from "@trungpq15/lumora-core-web/features/statistics/model/statisticsContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import type { Locale } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const panel = "rounded-lg border border-border bg-card"

const formatNumber = (value: number, locale: Locale) =>
  new Intl.NumberFormat(locale).format(value)

// Model cost is small per request: two decimals, and "< 0.01" rather than a misleading zero.
const formatUsd = (value: number, locale: Locale) => {
  const format = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return value > 0 && value < 0.01
    ? `< ${format.format(0.01)}`
    : format.format(value)
}

const formatDay = (iso: string, locale: Locale, withYear = false) =>
  new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`))

/**
 * Admin › Statistics (2026-12-07): the workspace's AI use, people, plans and support over 7, 30 or 90 days, each
 * headline figure beside the period before. Flat panels, figures set as type, one hue on the daily bars.
 */
export function StatisticsPage() {
  const { t, locale } = useLocale()
  const [days, setDays] = useState<StatisticsPeriod>(30)
  const query = useGetStatisticsQuery(days)
  const data = query.currentData

  return (
    <>
      <PageHeading title={t("statistics.title")} />
      {/* The period on the left, its picker on the right, on one row above the figures. */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {data
            ? `${formatDay(data.from, locale)} – ${formatDay(data.to, locale, true)}`
            : null}
        </p>
        <Tabs
          onValueChange={(value) => {
            const period = statisticsPeriods.find((item) => `${item}` === value)
            if (period) setDays(period)
          }}
          value={`${days}`}
        >
          <TabsList aria-label={t("statistics.period")} className="h-9">
            {statisticsPeriods.map((period) => (
              <TabsTrigger
                className="px-3 text-[13px]"
                key={period}
                value={`${period}`}
              >
                {fillMessage(t("statistics.days"), { days: `${period}` })}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
      {query.isError && !data ? (
        <div
          className={`${panel} flex flex-wrap items-center gap-3 px-5 py-4 text-sm text-destructive`}
          role="alert"
        >
          {getApiErrorMessage(query.error, t("statistics.loadFailed"))}
          <Button
            onClick={() => void query.refetch()}
            size="sm"
            type="button"
            variant="outline"
          >
            {t("dashboard.retry")}
          </Button>
        </div>
      ) : !data ? (
        <StatisticsSkeleton />
      ) : (
        <div aria-busy={query.isFetching} className="space-y-4">
          <Headline data={data} />
          <DailyChart data={data} />
          <div className="grid gap-4 lg:grid-cols-2">
            <TopAgents data={data} />
            <TopPeople data={data} />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <MembersByPlan data={data} />
            <Support data={data} />
          </div>
        </div>
      )}
    </>
  )
}

function Headline({ data }: Readonly<{ data: WorkspaceStatistics }>) {
  const { t, locale } = useLocale()
  const figures: {
    label: string
    value: string
    current: number
    previous: number
    // Activity going up is good news; cost going up is neither, so it stays grey.
    goodWhenUp: boolean | null
    hint?: string
  }[] = [
    {
      label: t("statistics.kpi.aiRequests"),
      value: formatNumber(data.current.aiRequests, locale),
      current: data.current.aiRequests,
      previous: data.previous.aiRequests,
      goodWhenUp: true,
    },
    {
      label: t("statistics.kpi.activeUsers"),
      value: formatNumber(data.current.activeUsers, locale),
      current: data.current.activeUsers,
      previous: data.previous.activeUsers,
      goodWhenUp: true,
    },
    {
      label: t("statistics.kpi.cost"),
      value: formatUsd(data.current.costUsd, locale),
      current: data.current.costUsd,
      previous: data.previous.costUsd,
      goodWhenUp: null,
      hint: t("statistics.costHint"),
    },
    {
      label: t("statistics.kpi.newMembers"),
      value: formatNumber(data.current.newMembers, locale),
      current: data.current.newMembers,
      previous: data.previous.newMembers,
      goodWhenUp: true,
    },
  ]
  return (
    <section
      className={`${panel} grid divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x`}
    >
      {figures.map((figure) => {
        const change = changePercent(figure.current, figure.previous)
        const tone =
          change === null || change === 0 || figure.goodWhenUp === null
            ? "text-muted-foreground"
            : change > 0 === figure.goodWhenUp
              ? "text-success"
              : "text-destructive"
        return (
          <div className="px-5 py-4" key={figure.label}>
            <p
              className="text-xs font-medium text-muted-foreground"
              title={figure.hint}
            >
              {figure.label}
            </p>
            <p className="mt-1.5 text-2xl font-semibold tabular-nums tracking-tight text-foreground">
              {figure.value}
            </p>
            <p className={`mt-1 text-xs ${tone}`}>
              {change === null
                ? t("statistics.noPrevious")
                : fillMessage(t("statistics.change"), {
                    change: `${change > 0 ? "+" : ""}${change}%`,
                    days: `${data.days}`,
                  })}
            </p>
          </div>
        )
      })}
    </section>
  )
}

function DailyChart({ data }: Readonly<{ data: WorkspaceStatistics }>) {
  const { t, locale } = useLocale()
  const config: ChartConfig = {
    aiRequests: {
      label: t("statistics.kpi.aiRequests"),
      color: "var(--primary)",
    },
  }
  const empty = data.daily.every((day) => day.aiRequests === 0)
  return (
    <section className={panel}>
      <PanelHeader
        description={t("statistics.daily.description")}
        title={t("statistics.daily.title")}
      />
      <div className="relative px-3 pb-3 pt-4 sm:px-5">
        <ChartContainer className="aspect-auto h-64 w-full" config={config}>
          <BarChart data={data.daily} margin={{ left: 0, right: 8, top: 4 }}>
            <CartesianGrid strokeOpacity={0.5} vertical={false} />
            <XAxis
              axisLine={false}
              dataKey="date"
              interval="preserveStartEnd"
              minTickGap={24}
              tickFormatter={(value: string) => formatDay(value, locale)}
              tickLine={false}
              tickMargin={8}
            />
            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              width={36}
            />
            <ChartTooltip
              content={({ active, payload }) => {
                const day = payload?.[0]?.payload as
                  WorkspaceStatistics["daily"][number] | undefined
                if (!active || !day) return null
                return (
                  <div className="rounded-md border border-border bg-popover px-3 py-2 text-xs shadow-sm">
                    <p className="font-medium text-foreground">
                      {formatDay(day.date, locale, true)}
                    </p>
                    <p className="mt-1 tabular-nums text-muted-foreground">
                      {t("statistics.kpi.aiRequests")}:{" "}
                      <span className="text-foreground">
                        {formatNumber(day.aiRequests, locale)}
                      </span>
                    </p>
                    <p className="tabular-nums text-muted-foreground">
                      {t("statistics.kpi.activeUsers")}:{" "}
                      <span className="text-foreground">
                        {formatNumber(day.activeUsers, locale)}
                      </span>
                    </p>
                    <p className="tabular-nums text-muted-foreground">
                      {t("statistics.kpi.cost")}:{" "}
                      <span className="text-foreground">
                        {formatUsd(day.costUsd, locale)}
                      </span>
                    </p>
                  </div>
                )
              }}
              cursor={{ fill: "var(--muted)", opacity: 0.6 }}
            />
            <Bar
              // No grow-in animation: switching the period shows the new bars at once.
              isAnimationActive={false}
              dataKey="aiRequests"
              fill="var(--color-aiRequests)"
              maxBarSize={28}
              radius={[3, 3, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
        {empty ? (
          <p className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-muted-foreground">
            {t("statistics.daily.empty")}
          </p>
        ) : null}
      </div>
    </section>
  )
}

function TopAgents({ data }: Readonly<{ data: WorkspaceStatistics }>) {
  const { t, locale } = useLocale()
  const top = data.topAgents[0]?.aiRequests ?? 0
  return (
    <section className={panel}>
      <PanelHeader title={t("statistics.topAgents")} />
      {data.topAgents.length === 0 ? (
        <EmptyRows />
      ) : (
        <ol className="divide-y divide-border/70">
          {data.topAgents.map((agent) => (
            <li className="px-5 py-3" key={agent.agentId}>
              <div className="flex items-baseline justify-between gap-3">
                <Link
                  className="min-w-0 truncate text-sm font-medium text-foreground hover:underline"
                  href={`/agents/${agent.agentId}`}
                >
                  {agent.name ?? t("statistics.deletedAgent")}
                </Link>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {fillMessage(t("statistics.requestsShort"), {
                    count: formatNumber(agent.aiRequests, locale),
                  })}{" "}
                  · {formatUsd(agent.costUsd, locale)}
                </span>
              </div>
              {/* Share of the busiest agent, in the one chart hue. */}
              <div
                aria-hidden="true"
                className="mt-2 h-1.5 rounded-full bg-muted"
              >
                <div
                  className="h-full rounded-full bg-primary"
                  style={{
                    width: `${top ? Math.max(4, (agent.aiRequests / top) * 100) : 0}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

function TopPeople({ data }: Readonly<{ data: WorkspaceStatistics }>) {
  const { t, locale } = useLocale()
  return (
    <section className={panel}>
      <PanelHeader title={t("statistics.topPeople")} />
      {data.topPeople.length === 0 ? (
        <EmptyRows />
      ) : (
        <ol className="divide-y divide-border/70">
          {data.topPeople.map((person) => (
            <li
              className="flex items-center justify-between gap-3 px-5 py-2.5"
              key={person.userId}
            >
              <PersonIdentity
                className="min-w-0"
                email={person.email ?? ""}
                name={
                  person.name ?? person.email ?? t("statistics.unknownPerson")
                }
                size="sm"
                userId={person.userId}
              />
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                {fillMessage(t("statistics.requestsShort"), {
                  count: formatNumber(person.aiRequests, locale),
                })}{" "}
                · {formatUsd(person.costUsd, locale)}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

function MembersByPlan({ data }: Readonly<{ data: WorkspaceStatistics }>) {
  const { t, locale } = useLocale()
  const total = Math.max(1, data.members.active)
  // Paid plans in the one hue, darker for the larger plans; Free stays grey.
  const plans = [
    {
      key: "free",
      label: t("statistics.plan.free"),
      count: data.members.free,
      className: "bg-muted-foreground/25",
    },
    {
      key: "pro",
      label: "Pro",
      count: data.members.pro,
      className: "bg-primary/55",
    },
    {
      key: "max",
      label: "Max",
      count: data.members.max,
      className: "bg-primary/80",
    },
    {
      key: "ultra",
      label: "Ultra",
      count: data.members.ultra,
      className: "bg-primary",
    },
  ]
  return (
    <section className={panel}>
      <PanelHeader
        description={fillMessage(t("statistics.members.description"), {
          count: formatNumber(data.members.active, locale),
        })}
        title={t("statistics.members.title")}
      />
      <div className="space-y-4 px-5 py-4">
        <div
          className="flex h-2.5 overflow-hidden rounded-full bg-muted"
          role="img"
          aria-label={t("statistics.members.title")}
        >
          {plans
            .filter((plan) => plan.count > 0)
            .map((plan) => (
              <div
                className={plan.className}
                key={plan.key}
                style={{ width: `${(plan.count / total) * 100}%` }}
              />
            ))}
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
          {plans.map((plan) => (
            <div key={plan.key}>
              <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${plan.className}`}
                />
                {plan.label}
              </dt>
              <dd className="mt-0.5 text-lg font-semibold tabular-nums text-foreground">
                {formatNumber(plan.count, locale)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Support({ data }: Readonly<{ data: WorkspaceStatistics }>) {
  const { t, locale } = useLocale()
  const figures = [
    {
      label: t("statistics.support.waiting"),
      value: data.support.waiting,
      urgent: data.support.waiting > 0,
    },
    {
      label: t("statistics.support.opened"),
      value: data.support.opened,
      urgent: false,
    },
    {
      label: t("statistics.support.closed"),
      value: data.support.closed,
      urgent: false,
    },
  ]
  return (
    <section className={panel}>
      <PanelHeader
        action={
          <Button
            nativeButton={false}
            render={<Link href="/admin/help" />}
            size="sm"
            variant="outline"
          >
            {t("statistics.support.open")}
          </Button>
        }
        title={t("statistics.support.title")}
      />
      <dl className="grid grid-cols-3 divide-x divide-border/70 px-0 py-4">
        {figures.map((figure) => (
          <div className="px-5" key={figure.label}>
            <dt className="text-xs text-muted-foreground">{figure.label}</dt>
            <dd
              className={`mt-0.5 text-lg font-semibold tabular-nums ${figure.urgent ? "text-warning-foreground dark:text-warning" : "text-foreground"}`}
            >
              {formatNumber(figure.value, locale)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function PanelHeader({
  title,
  description,
  action,
}: Readonly<{ title: string; description?: string; action?: ReactNode }>) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-5 py-3">
      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        {description ? (
          <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </header>
  )
}

function EmptyRows() {
  const { t } = useLocale()
  return (
    <p className="px-5 py-6 text-sm text-muted-foreground">
      {t("statistics.noTop")}
    </p>
  )
}

function StatisticsSkeleton() {
  return (
    <div aria-busy="true" className="space-y-4" role="status">
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-80 w-full" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Skeleton className="h-56 w-full" />
        <Skeleton className="h-56 w-full" />
      </div>
    </div>
  )
}
