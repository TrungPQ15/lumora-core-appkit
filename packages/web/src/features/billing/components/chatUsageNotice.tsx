"use client"

import Link from "next/link"
import { useUsageStatus } from "@trungpq15/lumora-core-web/features/billing/hooks/useUsageStatus"
import {
  describeUsageNotice,
  formatResetTime,
} from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/**
 * A line above the chat box when the plan's allowance runs low or is used up, with the reset time and a link to
 * upgrade. Renders nothing while usage is comfortable.
 */
export function ChatUsageNotice({
  billingHref = "/billing",
}: Readonly<{ billingHref?: string }>) {
  const { locale, t } = useLocale()
  const usage = useUsageStatus()
  const notice = describeUsageNotice(usage.currentData)
  if (notice.kind === "none") return null

  const time = notice.resetsAt ? formatResetTime(notice.resetsAt, locale) : null
  const text =
    notice.kind === "limit"
      ? time
        ? t("billing.usage.limitReachedUntil").replace("{time}", time)
        : t("billing.usage.limitReached")
      : t(
          notice.kind === "nearWeek"
            ? "billing.usage.nearWeek"
            : "billing.usage.nearSession"
        )
          .replace("{percent}", String(notice.percent))
          .replace("{time}", time ?? "")

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-lg border px-3 py-2 text-sm ${notice.kind === "limit" ? "border-destructive/30 bg-destructive/5 text-destructive" : "border-border bg-muted/40 text-muted-foreground"}`}
      data-testid="chat-usage-notice"
      role={notice.kind === "limit" ? "alert" : "status"}
    >
      <span>{text}</span>
      <Link
        className="font-medium text-primary underline-offset-4 hover:underline"
        href={billingHref}
      >
        {t("billing.usage.seePlans")}
      </Link>
    </div>
  )
}
