import type {
  NotificationListResponse,
  NotificationResponse,
} from "@trungpq15/lumora-core-web/features/notifications"

export type NotificationSummary = Readonly<{
  total: number
  unread: number
  recent: readonly NotificationResponse[]
}>

export function summarizeNotifications(
  response: NotificationListResponse,
  recentLimit = 5
): NotificationSummary {
  const recent = [...response.page.data]
    .sort(
      (first, second) =>
        Date.parse(second.createdAt) - Date.parse(first.createdAt)
    )
    .slice(0, recentLimit)

  return {
    total: response.totalCount,
    unread: response.unreadCount,
    recent,
  }
}
