"use client"

import { useEffect, useState } from "react"
import { Eye, RefreshCw, Search, ShieldAlert } from "lucide-react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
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
import { useListAuditLogsQuery } from "@trungpq15/lumora-core-web/features/auditLogs/api/auditLogApi"
import {
  getAuditOutcome,
  type AuditOutcomeFilter,
  type AuditRecord,
  type AuditResult,
  type AuditSourceFilter,
} from "@trungpq15/lumora-core-web/features/auditLogs/model/auditLog"
import {
  auditActionText,
  auditEntityName,
  auditSubjectText,
} from "@trungpq15/lumora-core-web/features/auditLogs/model/auditActionText"
import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import type { Locale, MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

const outcomeLabels: Record<AuditResult, MessageKey> = {
  Succeeded: "audit.outcome.succeeded",
  Failed: "audit.outcome.failed",
  Denied: "audit.outcome.denied",
  Pending: "audit.paymentStatus.pending",
}

const outcomeVariants: Record<
  AuditResult,
  "success" | "destructive" | "warning" | "info"
> = {
  Succeeded: "success",
  Failed: "destructive",
  Denied: "warning",
  Pending: "info",
}

function formatTimestamp(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value))
}

function outcomeLabel(
  outcome: AuditResult,
  translate: ReturnType<typeof useLocale>["t"]
) {
  return translate(outcomeLabels[outcome])
}

function AuditDetailField({
  label,
  value,
  wide = false,
}: {
  label: string
  value: string | null | undefined
  wide?: boolean
}) {
  return (
    <div
      className={`min-w-0 rounded-md border border-border/70 bg-muted/40 p-3 ${wide ? "sm:col-span-2" : ""}`}
    >
      <dt className="text-[10px] font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-1.5 break-all text-xs leading-5 text-foreground">
        {value || "—"}
      </dd>
    </div>
  )
}

export function AuditLogsPage() {
  const { locale, t } = useLocale()
  const [query, setQuery] = useState("")
  const [search, setSearch] = useState("")
  const [sourceFilter, setSourceFilter] = useState<AuditSourceFilter>("all")
  const [outcomeFilter, setOutcomeFilter] = useState<AuditOutcomeFilter>("all")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedRecord, setSelectedRecord] = useState<AuditRecord | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setSearch(query.trim()), 300)
    return () => clearTimeout(timer)
  }, [query])

  const invalidDates = Boolean(dateFrom && dateTo && dateFrom > dateTo)
  const searchPending = search !== query.trim()
  const listQuery = useListAuditLogsQuery(
    {
      page: currentPage,
      pageSize,
      search: search || undefined,
      source: sourceFilter,
      outcome: outcomeFilter,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
    },
    { skip: invalidDates || searchPending, refetchOnMountOrArgChange: true }
  )
  const latest =
    !invalidDates && !searchPending && !listQuery.isError
      ? listQuery.currentData
      : undefined
  // Keep the last page on screen (dimmed) while the next filter or page loads, so the table does not
  // collapse and jump on every change. Errors and invalid ranges still clear it.
  const [lastShown, setLastShown] = useState(latest)
  if (latest && latest !== lastShown) setLastShown(latest)
  const stale =
    !latest &&
    !invalidDates &&
    !listQuery.isError &&
    (listQuery.isFetching || searchPending)
  const data = latest ?? (stale ? lastShown : undefined)
  const refreshing = stale && Boolean(data)
  const pageRecords = data?.items ?? []

  function clearFilters() {
    setQuery("")
    setSearch("")
    setSourceFilter("all")
    setOutcomeFilter("all")
    setDateFrom("")
    setDateTo("")
    setCurrentPage(1)
  }

  function formatEntity(record: AuditRecord) {
    if (record.source === "system")
      return `${auditSubjectText(record.entityType, t)} · ${auditEntityName({ name: record.entityName }) ?? auditEntityName(record.metadata) ?? record.entityId?.slice(0, 8) ?? "—"}`
    return `${auditSubjectText("Payment", t)} · ${record.paymentId.slice(0, 8)}`
  }

  function formatResult(record: AuditRecord) {
    if (record.source === "system") return outcomeLabel(record.outcome, t)
    if (record.toStatus)
      return t(
        `audit.paymentStatus.${record.toStatus.toLowerCase()}` as MessageKey
      )
    return auditActionText(record.action, t)
  }

  return (
    <>
      <PageHeading description={t("audit.subtitle")} title={t("audit.title")} />

      <section
        aria-label={t("audit.title")}
        className="overflow-hidden rounded-lg border border-border bg-card"
      >
        <div className="space-y-3 border-b border-border/70 p-4 sm:px-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0">
              <h2 className="flex flex-wrap items-center gap-2 text-sm font-medium text-foreground">
                {t("audit.title")}
                <span
                  className={`font-normal tabular-nums text-muted-foreground transition-opacity ${refreshing ? "opacity-50" : ""}`}
                >
                  {data?.summary.total.toLocaleString(locale) ?? "—"}
                </span>
                {data && data.summary.exceptions > 0 ? (
                  <Button
                    className="h-6 gap-1 rounded-full px-2 text-xs font-medium text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => {
                      setOutcomeFilter("Failed")
                      setCurrentPage(1)
                    }}
                    size="xs"
                    type="button"
                    variant="ghost"
                  >
                    <ShieldAlert aria-hidden="true" className="size-3.5" />
                    {t("audit.exceptionCount")}:{" "}
                    <span className="tabular-nums">
                      {data.summary.exceptions.toLocaleString(locale)}
                    </span>
                  </Button>
                ) : null}
                {refreshing ? (
                  <RefreshCw
                    aria-hidden="true"
                    className="size-3.5 animate-spin text-muted-foreground"
                  />
                ) : null}
              </h2>
            </div>
            <div className="relative w-full shrink-0 lg:w-[320px]">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                aria-label={t("audit.search")}
                className="h-9 pl-9 text-sm"
                maxLength={200}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setCurrentPage(1)
                }}
                placeholder={t("audit.search")}
                type="search"
                value={query}
              />
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[minmax(150px,1fr)_minmax(150px,1fr)_minmax(140px,.8fr)_minmax(140px,.8fr)_auto]">
            <div className="space-y-1">
              <Label
                className="text-xs font-normal text-muted-foreground"
                htmlFor="audit-source"
              >
                {t("audit.source")}
              </Label>
              <Select
                value={sourceFilter}
                onValueChange={(value) => {
                  if (
                    value === "all" ||
                    value === "system" ||
                    value === "payment"
                  ) {
                    setSourceFilter(value)
                    setCurrentPage(1)
                  }
                }}
              >
                <SelectTrigger className="h-9 w-full text-sm" id="audit-source">
                  <SelectValue>
                    {t(
                      sourceFilter === "system"
                        ? "audit.source.system"
                        : sourceFilter === "payment"
                          ? "audit.source.payment"
                          : "audit.source.all"
                    )}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("audit.source.all")}</SelectItem>
                  <SelectItem value="system">
                    {t("audit.source.system")}
                  </SelectItem>
                  <SelectItem value="payment">
                    {t("audit.source.payment")}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label
                className="text-xs font-normal text-muted-foreground"
                htmlFor="audit-outcome"
              >
                {t("audit.outcome")}
              </Label>
              <Select
                value={outcomeFilter}
                onValueChange={(value) => {
                  if (
                    value === "all" ||
                    value === "Succeeded" ||
                    value === "Failed" ||
                    value === "Denied" ||
                    value === "Pending"
                  ) {
                    setOutcomeFilter(value)
                    setCurrentPage(1)
                  }
                }}
              >
                <SelectTrigger
                  className="h-9 w-full text-sm"
                  id="audit-outcome"
                >
                  <SelectValue>
                    {t(
                      outcomeFilter === "all"
                        ? "audit.outcome.all"
                        : outcomeLabels[outcomeFilter]
                    )}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("audit.outcome.all")}</SelectItem>
                  <SelectItem value="Succeeded">
                    {t("audit.outcome.succeeded")}
                  </SelectItem>
                  <SelectItem value="Pending">
                    {t("audit.outcome.pending")}
                  </SelectItem>
                  <SelectItem value="Failed">
                    {t("audit.outcome.failed")}
                  </SelectItem>
                  <SelectItem value="Denied">
                    {t("audit.outcome.denied")}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label
                className="text-xs font-normal text-muted-foreground"
                htmlFor="audit-date-from"
              >
                {t("audit.dateFrom")}
              </Label>
              <Input
                className="h-9 text-sm"
                id="audit-date-from"
                onChange={(event) => {
                  setDateFrom(event.target.value)
                  setCurrentPage(1)
                }}
                type="date"
                value={dateFrom}
              />
            </div>
            <div className="space-y-1">
              <Label
                className="text-xs font-normal text-muted-foreground"
                htmlFor="audit-date-to"
              >
                {t("audit.dateTo")}
              </Label>
              <Input
                className="h-9 text-sm"
                id="audit-date-to"
                onChange={(event) => {
                  setDateTo(event.target.value)
                  setCurrentPage(1)
                }}
                type="date"
                value={dateTo}
              />
            </div>
            <Button
              className="self-end"
              disabled={
                !query &&
                sourceFilter === "all" &&
                outcomeFilter === "all" &&
                !dateFrom &&
                !dateTo
              }
              onClick={clearFilters}
              variant="ghost"
            >
              {t("audit.clearFilters")}
            </Button>
          </div>
        </div>

        {invalidDates ? (
          <p className="p-4 text-sm text-destructive" role="alert">
            {t("audit.invalidDates")}
          </p>
        ) : null}
        {!invalidDates && !searchPending && listQuery.isError ? (
          <div className="space-y-2 p-4 text-sm text-destructive" role="alert">
            <p>{getApiErrorMessage(listQuery.error, t("audit.loadFailed"))}</p>
            <Button
              onClick={() => {
                void listQuery.refetch()
              }}
              variant="outline"
            >
              {t("audit.retry")}
            </Button>
          </div>
        ) : null}
        {!invalidDates && !data && (listQuery.isFetching || searchPending) ? (
          <div
            aria-busy="true"
            className="divide-y divide-border/70 px-4 sm:px-5"
            role="status"
          >
            <span className="sr-only">{t("common.loading")}</span>
            {Array.from({ length: 6 }, (_, index) => (
              <div
                aria-hidden="true"
                className="flex items-center gap-6 py-3.5"
                key={index}
              >
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-3.5 w-40" />
                <Skeleton className="ml-auto h-5 w-16 rounded-full" />
              </div>
            ))}
          </div>
        ) : null}
        {data ? (
          <Table
            aria-busy={listQuery.isFetching || searchPending}
            className={`transition-opacity duration-150 ${refreshing ? "opacity-60" : ""}`}
          >
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="hidden min-w-[150px] pl-4 sm:table-cell sm:pl-5">
                  {t("audit.timestamp")}
                </TableHead>
                <TableHead className="hidden min-w-[170px] sm:table-cell">
                  {t("audit.actor")}
                </TableHead>
                <TableHead className="pl-4 sm:min-w-[210px] sm:pl-2">
                  {t("audit.action")}
                </TableHead>
                <TableHead className="hidden sm:table-cell">
                  {t("audit.source")}
                </TableHead>
                <TableHead className="hidden min-w-[180px] sm:table-cell">
                  {t("audit.entity")}
                </TableHead>
                <TableHead className="hidden sm:table-cell">
                  {t("audit.result")}
                </TableHead>
                <TableHead className="w-12 pr-4 sm:pr-5">
                  <span className="sr-only">{t("common.actions")}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageRecords.map((record) => {
                const result = getAuditOutcome(record)
                return (
                  <TableRow
                    className="cursor-pointer"
                    key={`${record.source}-${record.id}`}
                    onClick={() => setSelectedRecord(record)}
                  >
                    <TableCell className="hidden whitespace-nowrap pl-4 text-xs tabular-nums text-muted-foreground sm:table-cell sm:pl-5">
                      {formatTimestamp(record.createdAt, locale)}
                    </TableCell>
                    <TableCell className="hidden max-w-[260px] sm:table-cell">
                      {record.actorEmail ? (
                        <PersonIdentity
                          email={record.actorEmail}
                          name={record.actorName ?? record.actorEmail}
                          size="sm"
                          userId={record.userId}
                        />
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          {record.userId ?? t("audit.systemActor")}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="pl-4 sm:pl-2">
                      <span className="block text-sm text-foreground">
                        {auditActionText(record.action, t)}
                      </span>
                      <code className="block break-all font-mono text-xs text-muted-foreground">
                        {record.action}
                      </code>
                      {/* On a phone the time, person and result sit under the action instead of in columns that scroll away. */}
                      <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:hidden">
                        <span className="tabular-nums">
                          {formatTimestamp(record.createdAt, locale)}
                        </span>
                        <span className="truncate">
                          {record.actorName ??
                            record.actorEmail ??
                            t("audit.systemActor")}
                        </span>
                        <Badge
                          variant={result ? outcomeVariants[result] : "muted"}
                        >
                          {formatResult(record)}
                        </Badge>
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge
                        variant={
                          record.source === "system" ? "outline" : "info"
                        }
                      >
                        {t(
                          record.source === "system"
                            ? "audit.source.system"
                            : "audit.source.payment"
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden max-w-56 text-xs text-muted-foreground sm:table-cell">
                      {/* Object names can be long; the full text is in the tooltip and the details dialog. */}
                      <span
                        className="block truncate"
                        title={formatEntity(record)}
                      >
                        {formatEntity(record)}
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge
                        variant={result ? outcomeVariants[result] : "muted"}
                      >
                        {formatResult(record)}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-4 text-right sm:pr-5">
                      <Button
                        aria-label={`${t("audit.details")}: ${auditActionText(record.action, t)}`}
                        className="text-muted-foreground hover:text-foreground"
                        onClick={(event) => {
                          event.stopPropagation()
                          setSelectedRecord(record)
                        }}
                        size="icon-sm"
                        title={t("audit.details")}
                        variant="ghost"
                      >
                        <Eye aria-hidden="true" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
              {!refreshing && pageRecords.length === 0 ? (
                <TableRow>
                  <TableCell
                    className="py-12 text-center text-sm text-muted-foreground"
                    colSpan={7}
                  >
                    {t("audit.noResults")}
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        ) : null}
        {data ? (
          <TablePagination
            currentPage={data.page}
            onPageChange={setCurrentPage}
            onPageSizeChange={(nextSize) => {
              setPageSize(nextSize)
              setCurrentPage(1)
            }}
            pageSize={pageSize}
            totalItems={data.totalCount}
          />
        ) : null}
      </section>

      <Dialog
        onOpenChange={(open) => {
          if (!open) setSelectedRecord(null)
        }}
        open={selectedRecord !== null}
      >
        <DialogContent className="max-h-[88svh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{t("audit.detailTitle")}</DialogTitle>
            <DialogDescription>
              {t(
                selectedRecord?.source === "payment"
                  ? "audit.schemaPayment"
                  : "audit.schemaSystem"
              )}
            </DialogDescription>
          </DialogHeader>
          {selectedRecord ? (
            <dl className="grid gap-2 sm:grid-cols-2">
              <AuditDetailField
                label={t("audit.timestamp")}
                value={formatTimestamp(selectedRecord.createdAt, locale)}
              />
              <AuditDetailField
                label={t("audit.recordId")}
                value={selectedRecord.id}
                wide
              />
              <AuditDetailField
                label={t("audit.source")}
                value={t(
                  selectedRecord.source === "system"
                    ? "audit.source.system"
                    : "audit.source.payment"
                )}
              />
              <AuditDetailField
                label={t("audit.actor")}
                value={
                  selectedRecord.actorName
                    ? `${selectedRecord.actorName}${selectedRecord.actorEmail ? ` · ${selectedRecord.actorEmail}` : ""}`
                    : (selectedRecord.actorEmail ??
                      selectedRecord.userId ??
                      t("audit.systemActor"))
                }
              />
              <AuditDetailField
                label={t("audit.userId")}
                value={selectedRecord.userId}
              />
              <AuditDetailField
                label={t("audit.action")}
                value={`${auditActionText(selectedRecord.action, t)} (${selectedRecord.action})`}
              />
              <AuditDetailField
                label={t("audit.correlation")}
                value={selectedRecord.correlationId}
              />
              {selectedRecord.source === "system" ? (
                <>
                  <AuditDetailField
                    label={t("audit.tenantId")}
                    value={selectedRecord.tenantId}
                  />
                  <AuditDetailField
                    label={t("audit.entityType")}
                    value={`${auditSubjectText(selectedRecord.entityType, t)} (${selectedRecord.entityType})`}
                  />
                  <AuditDetailField
                    label={t("audit.entityId")}
                    value={selectedRecord.entityId}
                  />
                  <AuditDetailField
                    label={t("audit.outcome")}
                    value={outcomeLabel(selectedRecord.outcome, t)}
                  />
                  <AuditDetailField
                    label={t("audit.ipAddress")}
                    value={selectedRecord.ipAddress}
                  />
                  <AuditDetailField
                    label={t("audit.userAgent")}
                    value={selectedRecord.userAgent}
                    wide
                  />
                  <div className="sm:col-span-2">
                    <dt className="mb-1.5 text-[10px] font-medium text-muted-foreground">
                      {t("audit.metadata")}
                    </dt>
                    <dd>
                      <pre className="max-h-56 overflow-auto rounded-md border border-border bg-muted p-3 text-[10px] leading-5 text-foreground">
                        {selectedRecord.metadata
                          ? JSON.stringify(selectedRecord.metadata, null, 2)
                          : "—"}
                      </pre>
                    </dd>
                  </div>
                </>
              ) : (
                <>
                  <AuditDetailField
                    label={t("audit.paymentId")}
                    value={selectedRecord.paymentId}
                  />
                  <AuditDetailField
                    label={t("audit.idempotencyKey")}
                    value={selectedRecord.idempotencyKey}
                    wide
                  />
                  <AuditDetailField
                    label={t("audit.fromStatus")}
                    value={
                      selectedRecord.fromStatus
                        ? t(
                            `audit.paymentStatus.${selectedRecord.fromStatus.toLowerCase()}` as MessageKey
                          )
                        : null
                    }
                  />
                  <AuditDetailField
                    label={t("audit.toStatus")}
                    value={
                      selectedRecord.toStatus
                        ? t(
                            `audit.paymentStatus.${selectedRecord.toStatus.toLowerCase()}` as MessageKey
                          )
                        : null
                    }
                  />
                  <AuditDetailField
                    label={t("audit.message")}
                    value={selectedRecord.message}
                    wide
                  />
                </>
              )}
            </dl>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}
