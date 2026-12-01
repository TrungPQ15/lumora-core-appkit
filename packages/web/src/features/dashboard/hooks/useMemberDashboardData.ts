"use client"

import { useListChatAgentsQuery } from "@trungpq15/lumora-core-web/features/agentChat"
import {
  useCurrentSubscriptionQuery,
  type SubscriptionResponse,
} from "@trungpq15/lumora-core-web/features/billing"
import {
  selectChatAgents,
  type ChatAgent,
} from "@trungpq15/lumora-core-web/features/dashboard/model/agentSummary"
import type { DashboardAccess } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardAccess"
import {
  summarizeNotifications,
  type NotificationSummary,
} from "@trungpq15/lumora-core-web/features/dashboard/model/notificationSummary"
import {
  toWidgetState,
  type WidgetState,
} from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import { useListNotificationsQuery } from "@trungpq15/lumora-core-web/features/notifications"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export type MemberDashboardData = Readonly<{
  notifications: WidgetState<NotificationSummary>
  subscription: WidgetState<SubscriptionResponse>
  chatAgents: WidgetState<readonly ChatAgent[]>
}>

const notificationsQuery = { page: 1, pageSize: 5, unreadOnly: false } as const

/** Dashboards are revisited often, so cached data older than 30 seconds is refreshed on mount. */
function queryOptions(allowed: boolean) {
  return { skip: !allowed, refetchOnMountOrArgChange: 30 } as const
}

/** Core personal workspace data; product widgets load their own. */
export function useMemberDashboardData(
  access: DashboardAccess
): MemberDashboardData {
  const { t } = useLocale()
  const notifications = useListNotificationsQuery(
    notificationsQuery,
    queryOptions(access.notifications)
  )
  const subscription = useCurrentSubscriptionQuery(
    undefined,
    queryOptions(access.billing)
  )
  const chatAgents = useListChatAgentsQuery(
    undefined,
    queryOptions(access.chat)
  )

  return {
    notifications: toWidgetState(
      notifications,
      t("notifications.loadFailed"),
      (items) => summarizeNotifications(items)
    ),
    subscription: toWidgetState(
      subscription,
      t("billing.loadFailed"),
      (current) => current
    ),
    chatAgents: toWidgetState(
      chatAgents,
      t("chat.loadFailed"),
      selectChatAgents
    ),
  }
}
