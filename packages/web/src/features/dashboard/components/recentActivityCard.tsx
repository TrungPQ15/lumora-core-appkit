"use client"

import {
  Activity,
  CircleCheck,
  CircleX,
  Clock,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  dashboardToneText,
  type DashboardTone,
} from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardTone"
import { DashboardWidgetCard } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardWidgetCard"
import {
  auditOutcomeOf,
  type AuditOutcomeValue,
  type AuditSummary,
} from "@trungpq15/lumora-core-web/features/dashboard/model/auditSummary"
import { formatRelativeTime } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"
import {
  auditActionText,
  auditSubjectText,
} from "@trungpq15/lumora-core-web/features/auditLogs/model/auditActionText"
import type { WidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import type { AuditRecord } from "@trungpq15/lumora-core-web/features/auditLogs"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { cn } from "@trungpq15/lumora-core-web/shared/utils"

const outcomeStyles: Readonly<
  Record<
    AuditOutcomeValue,
    { tone: DashboardTone; icon: LucideIcon; labelKey: MessageKey }
  >
> = {
  Succeeded: {
    tone: "success",
    icon: CircleCheck,
    labelKey: "audit.outcome.succeeded",
  },
  Failed: {
    tone: "destructive",
    icon: CircleX,
    labelKey: "audit.outcome.failed",
  },
  Denied: {
    tone: "warning",
    icon: ShieldAlert,
    labelKey: "audit.outcome.denied",
  },
  Pending: { tone: "info", icon: Clock, labelKey: "audit.outcome.pending" },
}

function ActivityRow({ record }: Readonly<{ record: AuditRecord }>) {
  const { locale, t } = useLocale()
  const outcome = auditOutcomeOf(record)
  const style = outcome
    ? outcomeStyles[outcome]
    : { tone: "neutral" as const, icon: Activity, labelKey: null }
  const Icon = style.icon
  const actor = record.actorName ?? record.actorEmail ?? t("audit.systemActor")
  const title =
    record.source === "system"
      ? auditActionText(record.action, t)
      : `${t("audit.source.payment")} · ${auditActionText(record.action, t)}`
  const subtitle =
    record.source === "system"
      ? `${actor} · ${auditSubjectText(record.entityType, t)}`
      : actor
  const fullDate = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(record.createdAt))

  return (
    <Item className="px-2 py-2 hover:bg-muted/50" role="listitem" size="sm">
      <ItemMedia
        className={cn(
          "size-6 border-0 bg-transparent",
          dashboardToneText[style.tone]
        )}
        variant="icon"
      >
        <Icon aria-hidden="true" />
        {style.labelKey ? (
          <span className="sr-only">{t(style.labelKey)}</span>
        ) : null}
      </ItemMedia>
      <ItemContent className="min-w-0 gap-0.5">
        <ItemTitle className="max-w-full">
          <span className="truncate">{title}</span>
        </ItemTitle>
        <ItemDescription className="line-clamp-1 text-xs">
          {subtitle}
        </ItemDescription>
      </ItemContent>
      <ItemActions className="shrink-0">
        <time
          className="text-xs whitespace-nowrap text-muted-foreground"
          dateTime={record.createdAt}
          title={fullDate}
        >
          {formatRelativeTime(record.createdAt, locale)}
        </time>
      </ItemActions>
    </Item>
  )
}

export function RecentActivityCard({
  state,
  className,
}: Readonly<{ state: WidgetState<AuditSummary>; className?: string }>) {
  const { t } = useLocale()

  return (
    <DashboardWidgetCard
      className={className}
      description={t("dashboard.activity.description")}
      empty={{
        title: t("dashboard.activity.empty"),
        description: t("dashboard.activity.emptyHint"),
      }}
      icon={Activity}
      id="dashboard-activity"
      isEmpty={(summary) => summary.recent.length === 0}
      link={{ href: "/audit-logs", label: t("common.viewAll") }}
      skeletonRows={5}
      state={state}
      title={t("dashboard.activity.title")}
    >
      {(summary) => (
        <ItemGroup className="gap-1">
          {summary.recent.map((record) => (
            <ActivityRow
              key={`${record.source}-${record.id}`}
              record={record}
            />
          ))}
        </ItemGroup>
      )}
    </DashboardWidgetCard>
  )
}
