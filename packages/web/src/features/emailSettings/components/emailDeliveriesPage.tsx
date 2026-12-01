"use client"

import { useEffect, useState } from "react"
import { Download, Search } from "lucide-react"
import {
  Badge,
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  useExportEmailDeliveriesMutation,
  useGetEmailDeliveryStatsQuery,
  useListEmailDeliveriesQuery,
} from "@trungpq15/lumora-core-web/features/emailSettings/api/emailSettingsApi"
import {
  dayStartIso,
  deliveryReasonKey,
  EmailDeliveryStatus,
  type EmailDelivery,
  type EmailDeliveryFilters,
} from "@trungpq15/lumora-core-web/features/emailSettings/model/emailSettingsContracts"
import { useListEmailTemplatesQuery } from "@trungpq15/lumora-core-web/features/emailTemplates/api/emailTemplateApi"
import { useEmailTemplateName } from "@trungpq15/lumora-core-web/features/emailTemplates/components/emailTemplateBadges"
import { EmailTemplateScope } from "@trungpq15/lumora-core-web/features/emailTemplates/model/emailTemplateContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { FilterTabs } from "@trungpq15/lumora-core-web/shared/components/filterTabs"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

const all = "all"
type StatusFilter = typeof all | EmailDeliveryStatus

const statusBadge: Readonly<
  Record<
    EmailDeliveryStatus,
    { label: MessageKey; variant: "success" | "destructive" | "muted" }
  >
> = {
  [EmailDeliveryStatus.Sent]: {
    label: "emailDeliveries.status.Sent",
    variant: "success",
  },
  [EmailDeliveryStatus.Failed]: {
    label: "emailDeliveries.status.Failed",
    variant: "destructive",
  },
  [EmailDeliveryStatus.Skipped]: {
    label: "emailDeliveries.status.Skipped",
    variant: "muted",
  },
}

/** Every email Lumora tried to send for this workspace (or, for platform admins, without a workspace). */
export function EmailDeliveriesPage() {
  const { locale, t } = useLocale()
  const session = useAuthSession()
  const canSeePlatform = hasPermission(
    session,
    PermissionCode.EmailTemplateManageDefaults
  )
  const nameOf = useEmailTemplateName()
  const [scope, setScope] = useState<"Tenant" | "Default">("Tenant")
  const [status, setStatus] = useState<StatusFilter>(all)
  const [eventKey, setEventKey] = useState(all)
  const [query, setQuery] = useState("")
  const [search, setSearch] = useState("")
  const [fromDay, setFromDay] = useState("")
  const [toDay, setToDay] = useState("")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)
  const templates = useListEmailTemplatesQuery(EmailTemplateScope.Tenant)
  const filters: EmailDeliveryFilters = {
    scope,
    status: status === all ? undefined : status,
    eventKey: eventKey === all ? undefined : eventKey,
    searchTerm: search || undefined,
    from: dayStartIso(fromDay),
    // The "to" day is included: filter before the start of the next day.
    to: dayStartIso(toDay, 1),
  }
  const list = useListEmailDeliveriesQuery({ ...filters, page, pageSize })
  const tenantStats = useGetEmailDeliveryStatsQuery({
    ...filters,
    scope: "Tenant",
  })
  const platformStats = useGetEmailDeliveryStatsQuery(
    { ...filters, scope: "Default" },
    { skip: !canSeePlatform }
  )
  const stats = scope === "Tenant" ? tenantStats : platformStats
  const [exportCsv, exportState] = useExportEmailDeliveriesMutation()
  const time = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(new Date(value))
  const reset = () => setPage(1)

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query.trim())
      setPage(1)
    }, 300)
    return () => clearTimeout(timer)
  }, [query])

  async function download() {
    try {
      const csv = await exportCsv(filters).unwrap()
      const url = URL.createObjectURL(
        new Blob([csv], { type: "text/csv;charset=utf-8" })
      )
      const link = document.createElement("a")
      link.href = url
      link.download = `email-deliveries-${new Date().toISOString().slice(0, 10)}.csv`
      link.click()
      URL.revokeObjectURL(url)
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("emailDeliveries.exportFailed")))
    }
  }

  const counts = stats.data
  return (
    <div className="w-full">
      <PageHeading title={t("nav.emailDeliveries")} />
      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex flex-col gap-2 border-b border-border/70 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:px-5">
          <div>
            <p className="text-sm font-medium text-foreground">
              {t("nav.emailDeliveries")}
            </p>
            <p className="max-w-prose text-xs leading-5 text-muted-foreground">
              {fillMessage(t("emailDeliveries.subtitle"), {
                days: counts?.retentionDays ?? 90,
              })}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {canSeePlatform ? (
              <FilterTabs
                label={t("emailDeliveries.scope")}
                onChange={(value) => {
                  setScope(value)
                  reset()
                }}
                tabs={[
                  {
                    value: "Tenant",
                    label: t("emailTemplates.scopeTenant"),
                    count: tenantStats.data?.total ?? 0,
                  },
                  {
                    value: "Default",
                    label: t("emailDeliveries.scopePlatform"),
                    count: platformStats.data?.total ?? 0,
                  },
                ]}
                value={scope}
              />
            ) : null}
            <Button
              disabled={!list.data?.totalItems}
              loading={exportState.isLoading}
              onClick={() => void download()}
              size="sm"
              type="button"
              variant="outline"
            >
              <Download aria-hidden="true" />
              {t("emailDeliveries.export")}
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
          <FilterTabs
            label={t("emailDeliveries.statusFilter")}
            onChange={(value) => {
              setStatus(value)
              reset()
            }}
            tabs={[
              {
                value: all,
                label: t("emailDeliveries.all"),
                count: counts?.total ?? 0,
              },
              {
                value: EmailDeliveryStatus.Sent,
                label: t("emailDeliveries.status.Sent"),
                count: counts?.sent ?? 0,
              },
              {
                value: EmailDeliveryStatus.Failed,
                label: t("emailDeliveries.status.Failed"),
                count: counts?.failed ?? 0,
                attention: true,
              },
              {
                value: EmailDeliveryStatus.Skipped,
                label: t("emailDeliveries.status.Skipped"),
                count: counts?.skipped ?? 0,
              },
            ]}
            value={status}
          />
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_220px_160px_160px]">
            <div className="space-y-1">
              <Label
                className="text-xs font-normal text-muted-foreground"
                htmlFor="email-deliveries-search"
              >
                {t("emailDeliveries.search")}
              </Label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  className="h-9 pl-9"
                  id="email-deliveries-search"
                  maxLength={200}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("emailDeliveries.searchPlaceholder")}
                  type="search"
                  value={query}
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label
                className="text-xs font-normal text-muted-foreground"
                htmlFor="email-deliveries-type"
              >
                {t("emailDeliveries.type")}
              </Label>
              <Select
                onValueChange={(value) => {
                  setEventKey(String(value))
                  reset()
                }}
                value={eventKey}
              >
                <SelectTrigger
                  className="h-9 w-full"
                  id="email-deliveries-type"
                >
                  <SelectValue>
                    {eventKey === all
                      ? t("emailDeliveries.allTypes")
                      : nameOf(eventKey, eventKey)}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={all}>
                    {t("emailDeliveries.allTypes")}
                  </SelectItem>
                  {(templates.data ?? []).map((item) => (
                    <SelectItem key={item.eventKey} value={item.eventKey}>
                      {nameOf(item.eventKey, item.name)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label
                className="text-xs font-normal text-muted-foreground"
                htmlFor="email-deliveries-from"
              >
                {t("emailDeliveries.from")}
              </Label>
              <Input
                className="h-9 text-sm"
                id="email-deliveries-from"
                max={toDay || undefined}
                onChange={(event) => {
                  setFromDay(event.target.value)
                  reset()
                }}
                type="date"
                value={fromDay}
              />
            </div>
            <div className="space-y-1">
              <Label
                className="text-xs font-normal text-muted-foreground"
                htmlFor="email-deliveries-to"
              >
                {t("emailDeliveries.to")}
              </Label>
              <Input
                className="h-9 text-sm"
                id="email-deliveries-to"
                min={fromDay || undefined}
                onChange={(event) => {
                  setToDay(event.target.value)
                  reset()
                }}
                type="date"
                value={toDay}
              />
            </div>
          </div>
        </div>
        {list.isLoading ? (
          <div aria-busy="true" className="space-y-3 p-4" role="status">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton className="h-10 w-full" key={index} />
            ))}
          </div>
        ) : list.isError ? (
          <div
            className="flex flex-wrap items-center gap-3 p-4 text-sm text-destructive"
            role="alert"
          >
            {getApiErrorMessage(list.error, t("emailDeliveries.loadFailed"))}
            <Button
              onClick={() => void list.refetch()}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("dashboard.retry")}
            </Button>
          </div>
        ) : !list.data || list.data.totalItems === 0 ? (
          <p className="px-6 py-14 text-center text-sm text-muted-foreground">
            {t(
              search || status !== all || eventKey !== all || fromDay || toDay
                ? "emailDeliveries.noMatches"
                : "emailDeliveries.empty"
            )}
          </p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <Table
                aria-busy={list.isFetching}
                className={`sm:min-w-[860px] transition-opacity ${list.isFetching ? "opacity-60" : ""}`}
              >
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="hidden w-48 pl-4 sm:table-cell sm:pl-5">
                      {t("emailDeliveries.time")}
                    </TableHead>
                    <TableHead className="pl-4 sm:pl-2">
                      {t("emailDeliveries.email")}
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      {t("emailDeliveries.recipient")}
                    </TableHead>
                    <TableHead className="hidden w-64 pr-4 sm:table-cell sm:pr-5">
                      {t("emailDeliveries.result")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.data.data.map((delivery) => (
                    <DeliveryRow
                      delivery={delivery}
                      key={delivery.id}
                      name={nameOf(delivery.eventKey, delivery.eventKey)}
                      time={time(delivery.createdAt)}
                    />
                  ))}
                </TableBody>
              </Table>
            </div>
            <TablePagination
              currentPage={page}
              onPageChange={setPage}
              onPageSizeChange={(size) => {
                setPageSize(size)
                setPage(1)
              }}
              pageSize={pageSize}
              totalItems={list.data.totalItems}
            />
          </>
        )}
      </section>
    </div>
  )
}

function DeliveryRow({
  delivery,
  name,
  time,
}: Readonly<{ delivery: EmailDelivery; name: string; time: string }>) {
  const { t } = useLocale()
  const badge = statusBadge[delivery.status]
  const reason = deliveryReasonKey(delivery.reason)
  const redirected =
    delivery.sentTo &&
    delivery.sentTo.toLowerCase() !== delivery.recipient.toLowerCase()
  return (
    <TableRow>
      <TableCell className="hidden pl-4 align-top text-xs tabular-nums text-muted-foreground sm:table-cell sm:pl-5">
        {time}
      </TableCell>
      <TableCell className="whitespace-normal pl-4 align-top sm:pl-2">
        <span className="block text-sm font-medium text-foreground">
          {name}
        </span>
        <span
          className="block max-w-md truncate text-xs text-muted-foreground"
          title={delivery.subject}
        >
          {delivery.subject}
        </span>
        {/* On a phone the recipient, time and result sit under the subject instead of in columns that scroll away. */}
        <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:hidden">
          <Badge variant={badge.variant}>{t(badge.label)}</Badge>
          <span className="tabular-nums">{time}</span>
          <span className="break-all">{delivery.recipient}</span>
        </span>
      </TableCell>
      <TableCell className="hidden whitespace-normal align-top text-sm sm:table-cell">
        <span className="block break-all">{delivery.recipient}</span>
        {redirected ? (
          <span className="block text-xs text-warning-foreground">
            {fillMessage(t("emailDeliveries.sentTo"), {
              address: delivery.sentTo ?? "",
            })}
          </span>
        ) : null}
        <span className="mt-0.5 flex flex-wrap gap-1">
          <Badge variant="muted">{delivery.language}</Badge>
          {delivery.isTest ? (
            <Badge variant="outline">{t("emailDeliveries.test")}</Badge>
          ) : null}
        </span>
      </TableCell>
      <TableCell className="hidden w-72 max-w-72 whitespace-normal pr-4 align-top sm:table-cell sm:pr-5">
        <Badge variant={badge.variant}>{t(badge.label)}</Badge>
        {reason ? (
          <span className="mt-1 block text-xs text-foreground">
            {t(reason)}
          </span>
        ) : null}
        {delivery.detail ? (
          <span
            className="mt-0.5 line-clamp-2 text-xs text-muted-foreground [overflow-wrap:anywhere]"
            title={delivery.detail}
          >
            {delivery.detail}
          </span>
        ) : null}
      </TableCell>
    </TableRow>
  )
}
