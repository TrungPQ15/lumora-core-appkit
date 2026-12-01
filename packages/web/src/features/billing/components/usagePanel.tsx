"use client"

import {
  Progress,
  ProgressLabel,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import type {
  UsageResponse,
  UsageWindow,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { formatResetTime } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type UsagePanelProps = Readonly<{
  usage: UsageResponse | undefined
  isLoading: boolean
  error: string | null
}>

/** How much of the plan's chat allowance is used: the session and the week, the same for every tier. */
export function UsagePanel({ usage, isLoading, error }: UsagePanelProps) {
  const { t } = useLocale()
  return (
    <section
      aria-labelledby="billing-usage-title"
      className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5"
    >
      <div>
        <h2
          className="text-base font-semibold text-foreground"
          id="billing-usage-title"
        >
          {t("billing.usage.title")}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("billing.usage.hint")}
        </p>
      </div>
      {isLoading ? (
        <div className="space-y-3" role="status">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      ) : null}
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {usage && !error ? (
        <>
          <UsageWindowMeter
            label={t("billing.usage.session")}
            window={usage.session}
          />
          <UsageWindowMeter
            label={t("billing.usage.week")}
            window={usage.weekly}
          />
        </>
      ) : null}
    </section>
  )
}

/**
 * The share of an allowance used. Usage is the model cost of every request (its input, cached and output tokens at the
 * model's prices), so one request is often well under 1 %: below 10 % one decimal shows it instead of rounding to 0 or 1.
 */
export function formatUsedPercent(percent: number, locale: string): string {
  const digits = percent > 0 && percent < 10 ? 1 : 0
  return percent.toLocaleString(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

export function UsageWindowMeter({
  label,
  window,
}: Readonly<{ label: string; window: UsageWindow }>) {
  const { locale, t } = useLocale()
  const percent = window.usedPercent
  return (
    <UsageMeter
      label={label}
      percent={percent}
      resetsAt={window.resetsAt}
      startsHint={window.resetsAt ? null : t("billing.usage.startsWithNext")}
      value={t("billing.usage.percentUsed").replace(
        "{percent}",
        formatUsedPercent(percent, locale)
      )}
    />
  )
}

/** One allowance: its name and reset time on the left, the share used on the right, and the bar. */
export function UsageMeter({
  label,
  percent,
  value,
  resetsAt,
  startsHint = null,
}: Readonly<{
  label: string
  percent: number
  value: string
  resetsAt: string | null
  startsHint?: string | null
}>) {
  const { locale, t } = useLocale()
  const full = percent >= 100
  return (
    <Progress
      className={`gap-1.5 [&_[data-slot=progress-track]]:h-2 ${full ? "[&_[data-slot=progress-indicator]]:bg-destructive" : ""}`}
      value={Math.min(100, Math.max(0, percent))}
    >
      <div className="flex w-full items-baseline justify-between gap-3">
        <div className="min-w-0">
          <ProgressLabel className="text-sm font-medium text-foreground">
            {label}
          </ProgressLabel>
          <p className="text-xs text-muted-foreground">
            {resetsAt
              ? t("billing.usage.resets").replace(
                  "{time}",
                  formatResetTime(resetsAt, locale)
                )
              : startsHint}
          </p>
        </div>
        <span
          className={`shrink-0 text-sm tabular-nums ${full ? "font-medium text-destructive" : "text-muted-foreground"}`}
        >
          {value}
        </span>
      </div>
    </Progress>
  )
}
