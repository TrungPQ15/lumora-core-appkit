"use client"

import Link from "next/link"
import { Fragment, useState } from "react"
import { Check, CheckCheck, RefreshCw } from "lucide-react"
import {
  Button,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  useListNotificationsQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
} from "@trungpq15/lumora-core-web/features/notifications/api/notificationApi"
import {
  NotificationFilter,
  notificationPageSize,
  type NotificationResponse,
} from "@trungpq15/lumora-core-web/features/notifications/model/notificationContracts"
import {
  formatNotificationDate,
  getNotificationIcon,
  getNotificationText,
} from "@trungpq15/lumora-core-web/features/notifications/components/notificationPresentation"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { formatRelativeTime } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import type { Locale } from "@trungpq15/lumora-core-web/shared/i18n"

const emptyNotificationList: NotificationResponse[] = []

const dayKey = (value: string) => new Date(value).toDateString()

/** "Hôm nay", "Hôm qua", or the date: the heading of each day's notifications. */
function dayLabel(value: string, locale: Locale) {
  const date = new Date(value)
  const today = new Date()
  const days = Math.round(
    (new Date(today.toDateString()).getTime() -
      new Date(date.toDateString()).getTime()) /
      86_400_000
  )
  const text =
    days <= 1
      ? new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(
          -days,
          "day"
        )
      : new Intl.DateTimeFormat(locale, {
          weekday: "long",
          day: "numeric",
          month: "long",
          year:
            date.getFullYear() === today.getFullYear() ? undefined : "numeric",
        }).format(date)
  return text.charAt(0).toLocaleUpperCase(locale) + text.slice(1)
}

export function NotificationsPage() {
  const { locale, t } = useLocale()
  const session = useAuthSession()
  const canView = hasPermission(session, PermissionCode.NotificationsView)
  const [filter, setFilter] = useState<NotificationFilter>(
    NotificationFilter.All
  )
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(notificationPageSize)
  // Page 1 of "All" at the default size uses the bell's arguments, so both read one cached request.
  const listQuery = useListNotificationsQuery(
    {
      page,
      pageSize,
      unreadOnly: filter === NotificationFilter.Unread,
    },
    { skip: !canView }
  )
  const [markRead, markReadState] = useMarkNotificationReadMutation()
  const [markAll, markAllState] = useMarkAllNotificationsReadMutation()
  // The previous page stays on screen (dimmed) while the next page or filter loads.
  const pageData = listQuery.currentData ?? listQuery.data
  const refreshing =
    listQuery.isFetching &&
    listQuery.currentData === undefined &&
    pageData !== undefined
  const notifications = pageData?.page.data ?? emptyNotificationList
  const totalCount = pageData?.totalCount ?? 0
  const unreadCount = pageData?.unreadCount ?? 0
  const readBusy = markReadState.isLoading || markAllState.isLoading
  const initialLoading =
    pageData === undefined && (listQuery.isLoading || listQuery.isFetching)
  const initialError = listQuery.isError && pageData === undefined

  function changeFilter(value: string) {
    if (value !== NotificationFilter.All && value !== NotificationFilter.Unread)
      return
    setFilter(value)
    setPage(1)
  }

  async function markOneRead(notificationId: string) {
    try {
      await markRead(notificationId).unwrap()
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("notifications.loadFailed")))
    }
  }

  async function markAllRead() {
    try {
      await markAll().unwrap()
      if (filter === NotificationFilter.Unread) setPage(1)
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("notifications.loadFailed")))
    }
  }

  return (
    <>
      <PageHeading
        description={t("notifications.subtitle")}
        title={t("notifications.title")}
      />

      <section
        aria-label={t("notifications.title")}
        className="overflow-hidden rounded-lg border border-border bg-card"
      >
        <Tabs className="gap-0" onValueChange={changeFilter} value={filter}>
          <div className="flex items-center justify-between gap-3 border-b border-border/70 px-2 sm:px-3">
            <TabsList className="min-w-0 justify-start" variant="line">
              <TabsTrigger
                className="flex-none gap-2 px-3"
                value={NotificationFilter.All}
              >
                {t("notifications.all")}
                <span className="text-xs tabular-nums text-muted-foreground">
                  {totalCount}
                </span>
              </TabsTrigger>
              <TabsTrigger
                className="flex-none gap-2 px-3"
                value={NotificationFilter.Unread}
              >
                {t("notifications.unread")}
                <span className="text-xs tabular-nums text-muted-foreground">
                  {unreadCount}
                </span>
              </TabsTrigger>
            </TabsList>
            {canView ? (
              <Button
                aria-label={t("notifications.markAllRead")}
                className="shrink-0"
                disabled={
                  unreadCount === 0 ||
                  readBusy ||
                  listQuery.isFetching ||
                  listQuery.isError
                }
                onClick={() => {
                  void markAllRead()
                }}
                size="sm"
                title={t("notifications.markAllRead")}
                type="button"
                variant="ghost"
              >
                <CheckCheck aria-hidden="true" />
                <span className="hidden sm:inline">
                  {t("notifications.markAllRead")}
                </span>
              </Button>
            ) : null}
          </div>
          <TabsContent value={filter}>
            {initialLoading ? (
              <div
                aria-busy="true"
                className="divide-y divide-border/70"
                role="status"
              >
                <span className="sr-only">{t("common.loading")}</span>
                {Array.from({ length: 5 }, (_, index) => (
                  <div
                    aria-hidden="true"
                    className="flex items-start gap-3 px-4 py-3.5 sm:px-5"
                    key={index}
                  >
                    <Skeleton className="size-4 shrink-0" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <Skeleton className="h-3.5 w-2/5" />
                      <Skeleton className="h-3 w-3/5" />
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {initialError ? (
              <div
                className="flex flex-col items-center gap-3 px-6 py-10 text-center"
                role="alert"
              >
                <p className="text-sm text-destructive">
                  {getApiErrorMessage(
                    listQuery.error,
                    t("notifications.loadFailed")
                  )}
                </p>
                <Button
                  disabled={listQuery.isFetching}
                  onClick={() => {
                    void listQuery.refetch()
                  }}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  <RefreshCw
                    aria-hidden="true"
                    className={
                      listQuery.isFetching ? "animate-spin" : undefined
                    }
                  />
                  {t("tenants.retry")}
                </Button>
              </div>
            ) : null}

            {pageData ? (
              <>
                {notifications.length === 0 ? (
                  <p className="px-6 py-14 text-center text-sm text-muted-foreground">
                    {t("notifications.empty")}
                  </p>
                ) : (
                  <ul
                    aria-busy={refreshing}
                    className={`transition-opacity duration-150 ${refreshing ? "opacity-60" : ""}`}
                  >
                    {notifications.map((notification, index) => {
                      const Icon = getNotificationIcon(notification.type)
                      const text = getNotificationText(notification, t)
                      const unread = !notification.isRead
                      const newDay =
                        index === 0 ||
                        dayKey(notifications[index - 1].createdAt) !==
                          dayKey(notification.createdAt)
                      return (
                        <Fragment key={notification.id}>
                          {newDay ? (
                            <li
                              aria-hidden="true"
                              className="border-b border-border/70 bg-muted/30 px-4 py-1.5 text-[11px] font-medium text-muted-foreground sm:px-5"
                            >
                              {dayLabel(notification.createdAt, locale)}
                            </li>
                          ) : null}
                          <li
                            className={`group relative flex items-start gap-3 border-b border-border/70 px-4 py-3.5 transition-colors last:border-b-0 hover:bg-muted/40 sm:px-5 ${unread ? "bg-primary/[0.035]" : ""}`}
                          >
                            {unread ? (
                              <span
                                aria-hidden="true"
                                className="absolute inset-y-0 left-0 w-0.5 bg-primary"
                              />
                            ) : null}
                            <span
                              aria-hidden="true"
                              className={`grid size-9 shrink-0 place-items-center rounded-lg ${unread ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}
                            >
                              <Icon className="size-4" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                                <h2
                                  className={`min-w-0 text-sm leading-5 ${unread ? "font-semibold text-foreground" : "font-medium text-foreground/85"}`}
                                >
                                  {notification.link ? (
                                    <Link
                                      className="underline-offset-4 outline-none after:absolute after:inset-0 hover:underline focus-visible:underline"
                                      href={notification.link}
                                      onClick={() => {
                                        if (unread && canView)
                                          void markOneRead(notification.id)
                                      }}
                                    >
                                      {text.title}
                                    </Link>
                                  ) : (
                                    text.title
                                  )}
                                </h2>
                                <time
                                  className="shrink-0 text-xs whitespace-nowrap tabular-nums text-muted-foreground sm:pt-0.5"
                                  dateTime={notification.createdAt}
                                  title={formatNotificationDate(
                                    notification.createdAt,
                                    locale
                                  )}
                                >
                                  {formatRelativeTime(
                                    notification.createdAt,
                                    locale
                                  )}
                                </time>
                              </div>
                              {text.body ? (
                                <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-muted-foreground">
                                  {text.body}
                                </p>
                              ) : null}
                            </div>
                            <div className="relative z-10 flex w-8 shrink-0 justify-center">
                              {canView && unread ? (
                                <Button
                                  aria-label={`${t("notifications.markRead")}: ${text.title}`}
                                  className="text-muted-foreground hover:text-foreground"
                                  disabled={readBusy}
                                  onClick={() => {
                                    void markOneRead(notification.id)
                                  }}
                                  size="icon-sm"
                                  title={t("notifications.markRead")}
                                  type="button"
                                  variant="ghost"
                                >
                                  <Check aria-hidden="true" />
                                </Button>
                              ) : null}
                            </div>
                          </li>
                        </Fragment>
                      )
                    })}
                  </ul>
                )}
                {listQuery.isError ? (
                  <div
                    className="flex items-center justify-between gap-3 border-t border-border/70 px-4 py-3 sm:px-5"
                    role="alert"
                  >
                    <p className="text-xs text-destructive">
                      {getApiErrorMessage(
                        listQuery.error,
                        t("notifications.loadFailed")
                      )}
                    </p>
                    <Button
                      disabled={listQuery.isFetching}
                      onClick={() => {
                        void listQuery.refetch()
                      }}
                      size="sm"
                      type="button"
                      variant="outline"
                    >
                      {t("tenants.retry")}
                    </Button>
                  </div>
                ) : null}
                <TablePagination
                  currentPage={page}
                  onPageChange={setPage}
                  onPageSizeChange={(next) => {
                    setPageSize(next)
                    setPage(1)
                  }}
                  pageSize={pageSize}
                  totalItems={pageData.page.totalItems}
                />
              </>
            ) : null}
          </TabsContent>
        </Tabs>
      </section>
    </>
  )
}
