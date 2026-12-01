"use client"

import { useState } from "react"
import Link from "next/link"
import { Bell } from "lucide-react"
import {
  Badge,
  Button,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import { useListNotificationsQuery } from "@trungpq15/lumora-core-web/features/notifications/api/notificationApi"
import { notificationPreviewSize } from "@trungpq15/lumora-core-web/features/notifications/model/notificationContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import {
  formatNotificationDate,
  getNotificationIcon,
  getNotificationText,
  notificationPreviewHasMore,
} from "@trungpq15/lumora-core-web/features/notifications/components/notificationPresentation"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function NotificationBell() {
  const { locale, t } = useLocale()
  const [open, setOpen] = useState(false)
  const query = useListNotificationsQuery({
    page: 1,
    pageSize: notificationPreviewSize,
    unreadOnly: false,
  })
  const notifications = query.currentData?.page.data ?? []
  const totalCount = query.currentData?.totalCount ?? 0
  const unreadCount = query.currentData?.unreadCount ?? 0
  const accessibleName =
    unreadCount > 0
      ? `${t("shell.notifications")} (${unreadCount})`
      : t("shell.notifications")

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        render={
          <Button
            aria-label={accessibleName}
            className="relative size-9"
            size="icon-sm"
            title={t("shell.notifications")}
            variant="ghost"
          />
        }
      >
        <Bell aria-hidden="true" className="size-4" />
        {unreadCount > 0 ? (
          <Badge
            aria-hidden="true"
            className="absolute -top-1 -right-1 min-w-5 justify-center px-1 text-[10px] leading-4"
            variant="destructive"
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </Badge>
        ) : null}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-[min(24rem,calc(100vw-2rem))] overflow-hidden p-0"
        side="bottom"
        sideOffset={8}
      >
        <div className="flex max-h-[70vh] flex-col">
          <header className="flex items-center justify-between gap-3 border-b border-border/70 px-4 py-3">
            <PopoverTitle className="text-sm font-semibold">
              {t("notifications.title")}
            </PopoverTitle>
            {unreadCount > 0 ? (
              <span className="text-xs text-muted-foreground">
                {unreadCount}{" "}
                {t("notifications.unread").toLocaleLowerCase(locale)}
              </span>
            ) : null}
          </header>

          <div className="min-h-0 overflow-y-auto">
            {query.isLoading ? (
              <div aria-busy="true" className="space-y-3 p-4" role="status">
                <span className="sr-only">{t("common.loading")}</span>
                <div aria-hidden="true" className="space-y-3">
                  {Array.from({ length: 3 }, (_, index) => (
                    <div className="space-y-2" key={index}>
                      <Skeleton className="h-4 w-2/3" />
                      <Skeleton className="h-3 w-full" />
                      <Skeleton className="h-3 w-1/3" />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {query.isError ? (
              <div className="space-y-3 p-4">
                <p className="text-sm text-destructive" role="alert">
                  {getApiErrorMessage(
                    query.error,
                    t("notifications.loadFailed")
                  )}
                </p>
                <Button
                  disabled={query.isFetching}
                  onClick={() => {
                    void query.refetch()
                  }}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  {t("tenants.retry")}
                </Button>
              </div>
            ) : null}

            {!query.isLoading &&
            !query.isError &&
            notifications.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted-foreground">
                {t("notifications.empty")}
              </p>
            ) : null}

            {!query.isLoading && !query.isError && notifications.length > 0 ? (
              <ul className="divide-y divide-border/70">
                {notifications.map((notification) => {
                  const Icon = getNotificationIcon(notification.type)
                  const text = getNotificationText(notification, t)
                  return (
                    <li
                      className="flex items-start gap-3 px-4 py-3"
                      key={notification.id}
                    >
                      <Icon
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-muted-foreground"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
                            {notification.link ? (
                              <Link
                                className="hover:underline focus-visible:underline"
                                href={notification.link}
                                onClick={() => setOpen(false)}
                              >
                                {text.title}
                              </Link>
                            ) : (
                              text.title
                            )}
                          </p>
                          {!notification.isRead ? (
                            <span
                              aria-label={t("notifications.unread")}
                              className="size-1.5 shrink-0 rounded-full bg-primary"
                            />
                          ) : null}
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                          {text.body}
                        </p>
                        <time
                          className="mt-1 block text-xs text-muted-foreground"
                          dateTime={notification.createdAt}
                        >
                          {formatNotificationDate(
                            notification.createdAt,
                            locale
                          )}
                        </time>
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>

          {notificationPreviewHasMore(totalCount) ? (
            <footer className="border-t border-border/70 p-3">
              <Link
                className="block rounded-md px-3 py-2 text-center text-sm font-medium text-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                href="/notifications"
                onClick={() => setOpen(false)}
              >
                {t("notifications.seeMore")}
              </Link>
            </footer>
          ) : null}
        </div>
      </PopoverContent>
    </Popover>
  )
}
