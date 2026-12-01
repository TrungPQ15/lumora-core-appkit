"use client"

import { Bell } from "lucide-react"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import { dashboardToneChip } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardTone"
import { DashboardWidgetCard } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardWidgetCard"
import { formatRelativeTime } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"
import type { NotificationSummary } from "@trungpq15/lumora-core-web/features/dashboard/model/notificationSummary"
import type { WidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import {
  getNotificationIcon,
  getNotificationText,
} from "@trungpq15/lumora-core-web/features/notifications"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { cn } from "@trungpq15/lumora-core-web/shared/utils"

export function NotificationsCard({
  state,
  className,
}: Readonly<{ state: WidgetState<NotificationSummary>; className?: string }>) {
  const { locale, t } = useLocale()

  return (
    <DashboardWidgetCard
      className={className}
      description={t("dashboard.notifications.description")}
      empty={{ title: t("notifications.empty") }}
      icon={Bell}
      id="dashboard-notifications"
      isEmpty={(summary) => summary.recent.length === 0}
      link={{ href: "/notifications", label: t("common.viewAll") }}
      state={state}
      title={t("notifications.title")}
    >
      {(summary) => (
        <ItemGroup className="gap-1">
          {summary.recent.map((notification) => {
            const Icon = getNotificationIcon(notification.type)
            const text = getNotificationText(notification, t)
            return (
              <Item
                className="px-2 hover:bg-muted/50"
                key={notification.id}
                role="listitem"
                size="sm"
              >
                <ItemMedia
                  className={cn(
                    "size-8 rounded-lg",
                    notification.isRead
                      ? dashboardToneChip.neutral
                      : dashboardToneChip.primary
                  )}
                  variant="icon"
                >
                  <Icon aria-hidden="true" />
                </ItemMedia>
                <ItemContent className="min-w-0">
                  <ItemTitle className="max-w-full">
                    {!notification.isRead ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="size-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span className="sr-only">
                          {t("notifications.unread")}:
                        </span>
                      </>
                    ) : null}
                    <span className="truncate">{text.title}</span>
                  </ItemTitle>
                  <ItemDescription className="line-clamp-1 text-xs">
                    {text.body}
                  </ItemDescription>
                  <time
                    className="text-[11px] text-muted-foreground"
                    dateTime={notification.createdAt}
                  >
                    {formatRelativeTime(notification.createdAt, locale)}
                  </time>
                </ItemContent>
              </Item>
            )
          })}
        </ItemGroup>
      )}
    </DashboardWidgetCard>
  )
}
