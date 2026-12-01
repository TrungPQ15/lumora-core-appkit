"use client"

import Link from "next/link"
import { ArrowUpRight, RefreshCw, type LucideIcon } from "lucide-react"
import {
  Button,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  dashboardToneText,
  type DashboardTone,
} from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardTone"
import type { WidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { cn } from "@trungpq15/lumora-core-web/shared/utils"

export type DashboardStat = Readonly<{
  value: string
  hint?: string
  hintTone?: DashboardTone
}>

type DashboardStatCardProps = Readonly<{
  label: string
  /** The screen that owns the number; without it the card only informs. */
  href?: string
  icon: LucideIcon
  tone?: DashboardTone
  state: WidgetState<DashboardStat>
}>

/**
 * One number as type, not a tile: a quiet label with a small icon, the figure, and a one-line context.
 * It links to the screen that owns the number; failures swap the figure for a retry action.
 */
export function DashboardStatCard({
  label,
  href,
  icon: Icon,
  tone = "primary",
  state,
}: DashboardStatCardProps) {
  const { t } = useLocale()
  const heading = (
    <p className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
      <Icon
        aria-hidden="true"
        className={cn(
          "size-3.5 shrink-0",
          tone === "primary" ? "text-muted-foreground" : dashboardToneText[tone]
        )}
      />
      <span className="line-clamp-2">{label}</span>
    </p>
  )

  if (state.status === "error") {
    return (
      <div className="h-full rounded-lg border border-border bg-card px-4 py-3.5">
        {heading}
        <div className="mt-2 space-y-2" role="alert">
          <p className="text-xs text-destructive">{state.message}</p>
          {state.retry ? (
            <Button
              disabled={state.retrying}
              onClick={state.retry}
              size="sm"
              variant="outline"
            >
              <RefreshCw
                aria-hidden="true"
                className={state.retrying ? "animate-spin" : undefined}
              />
              {t("dashboard.retry")}
            </Button>
          ) : null}
        </div>
      </div>
    )
  }

  const stat = state.status === "ready" ? state.data : null
  const card = (
    <div
      className={cn(
        "h-full rounded-lg border border-border bg-card px-4 py-3.5 transition-colors",
        href && "group-hover:border-foreground/20 group-hover:bg-muted/30"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        {heading}
        {href ? (
          <ArrowUpRight
            aria-hidden="true"
            className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          />
        ) : null}
      </div>
      {stat ? (
        <p className="mt-1.5 text-2xl leading-8 font-semibold tracking-tight tabular-nums">
          {stat.value}
        </p>
      ) : (
        <>
          <Skeleton className="mt-2 h-7 w-16" />
          <span className="sr-only" role="status">
            {t("common.loading")}
          </span>
        </>
      )}
      {stat?.hint ? (
        <p
          className={cn(
            "mt-0.5 truncate text-xs",
            dashboardToneText[stat.hintTone ?? "neutral"]
          )}
        >
          {stat.hint}
        </p>
      ) : null}
    </div>
  )

  if (!href)
    return (
      <div aria-busy={stat === null} className="h-full">
        {card}
      </div>
    )

  return (
    <Link
      aria-busy={stat === null}
      className="group block h-full rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      href={href}
    >
      {card}
    </Link>
  )
}
