"use client"

import { useState } from "react"
import Link from "next/link"
import { Building2, ChevronRight, UserRound, UserRoundX } from "lucide-react"
import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import { useSupportQueueQuery } from "@trungpq15/lumora-core-web/features/helpCenter/api/helpCenterApi"
import {
  SupportTicketStatus,
  type SupportOwnerFilter,
  type SupportTicketSummary,
} from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterContracts"
import {
  helpCategoryLabels,
  ticketStatusViews,
} from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterPresentation"
import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const ownerFilters: ReadonlyArray<
  Readonly<{ value: SupportOwnerFilter | undefined; label: MessageKey }>
> = [
  { value: undefined, label: "helpAdmin.ownerAll" },
  { value: "mine", label: "helpAdmin.ownerMine" },
  { value: "unassigned", label: "helpAdmin.unassigned" },
]

/** The workspace's support requests, waiting ones first by default; filtered by who handles them. */
export function SupportQueuePanel() {
  const { locale, t } = useLocale()
  const [status, setStatus] = useState<SupportTicketStatus | undefined>(
    SupportTicketStatus.Open
  )
  const [owner, setOwner] = useState<SupportOwnerFilter | undefined>(undefined)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const queue = useSupportQueueQuery({ status, owner, page, pageSize })
  const counts = queue.currentData?.statusCounts
  const attention = queue.currentData?.attention
  const waiting = (value: SupportOwnerFilter | undefined) =>
    value === "mine"
      ? attention?.mine
      : value === "unassigned"
        ? attention?.unassigned
        : undefined
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-3 py-2 sm:px-4">
        <div
          aria-label={t("helpAdmin.owner")}
          className="flex flex-wrap gap-1 rounded-lg bg-muted/60 p-0.5"
          role="group"
        >
          {ownerFilters.map((filter) => {
            const active = owner === filter.value
            const count = waiting(filter.value)
            return (
              <Button
                aria-pressed={active}
                className={
                  active
                    ? "bg-background text-foreground shadow-xs hover:bg-background"
                    : "text-muted-foreground"
                }
                key={filter.label}
                onClick={() => {
                  setOwner(filter.value)
                  setPage(1)
                }}
                size="sm"
                type="button"
                variant="ghost"
              >
                {t(filter.label)}
                {count ? (
                  <span
                    className="ml-1 rounded-full bg-primary px-1.5 text-[11px] font-semibold tabular-nums text-primary-foreground"
                    title={t("helpAdmin.waitingHint")}
                  >
                    {count}
                  </span>
                ) : null}
              </Button>
            )
          })}
        </div>
        <div
          aria-label={t("common.status")}
          className="flex flex-wrap gap-1"
          role="group"
        >
          {Object.values(SupportTicketStatus).map((value) => (
            <Button
              aria-pressed={status === value}
              className={
                status === value
                  ? "bg-muted text-foreground hover:bg-muted"
                  : "text-muted-foreground"
              }
              key={value}
              onClick={() => {
                setStatus(value)
                setPage(1)
              }}
              size="sm"
              type="button"
              variant="ghost"
            >
              {t(ticketStatusViews[value].label)}
              {counts?.[value] !== undefined ? (
                <span className="ml-1 tabular-nums text-muted-foreground">
                  {counts[value]}
                </span>
              ) : null}
            </Button>
          ))}
          <Button
            aria-pressed={!status}
            className={
              !status
                ? "bg-muted text-foreground hover:bg-muted"
                : "text-muted-foreground"
            }
            onClick={() => {
              setStatus(undefined)
              setPage(1)
            }}
            size="sm"
            type="button"
            variant="ghost"
          >
            {t("common.all")}
          </Button>
        </div>
      </div>
      {queue.isLoading ? (
        <div
          aria-busy="true"
          className="divide-y divide-border/70 px-4"
          role="status"
        >
          {Array.from({ length: 4 }, (_, index) => (
            <div aria-hidden="true" className="space-y-1.5 py-3.5" key={index}>
              <Skeleton className="h-3.5 w-64" />
              <Skeleton className="h-3 w-40" />
            </div>
          ))}
        </div>
      ) : null}
      {queue.isError ? (
        <div className="p-4">
          <Alert role="alert" variant="destructive">
            <AlertDescription className="flex flex-wrap items-center gap-3">
              {getApiErrorMessage(queue.error, t("help.loadFailed"))}
              <Button
                onClick={() => void queue.refetch()}
                size="sm"
                variant="outline"
              >
                {t("help.retry")}
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      ) : null}
      {queue.currentData?.items.length === 0 ? (
        <p className="px-6 py-14 text-center text-sm text-muted-foreground">
          {owner === "mine"
            ? t("helpAdmin.queueEmptyMine")
            : t("helpAdmin.queueEmpty")}
        </p>
      ) : null}
      {queue.currentData?.items.length ? (
        <ul className="divide-y divide-border/70">
          {queue.currentData.items.map((ticket) => {
            const view = ticketStatusViews[ticket.status]
            return (
              <li key={ticket.id}>
                <Link
                  className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/40 focus-visible:bg-muted/40 focus-visible:outline-none"
                  href={`/admin/help/requests/${ticket.id}`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">
                      {ticket.subject}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {t(helpCategoryLabels[ticket.category])} ·{" "}
                      {date(ticket.lastMessageAt)}
                    </span>
                    <PersonIdentity
                      avatarUrl={ticket.requesterAvatarUrl}
                      className="mt-2 md:hidden"
                      email={ticket.requesterEmail ?? ""}
                      name={ticket.requesterName || ticket.requesterEmail || ""}
                      size="sm"
                      userId={ticket.requesterUserId}
                    />
                  </span>
                  <PersonIdentity
                    avatarUrl={ticket.requesterAvatarUrl}
                    className="hidden w-64 shrink-0 md:flex"
                    email={ticket.requesterEmail ?? ""}
                    name={ticket.requesterName || ticket.requesterEmail || ""}
                    size="sm"
                    userId={ticket.requesterUserId}
                  />
                  <OwnerChip
                    owner={ticket.owner}
                    unassigned={t("helpAdmin.unassigned")}
                  />
                  <Badge variant={view.variant}>{t(view.label)}</Badge>
                  <ChevronRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      ) : null}
      {queue.currentData ? (
        <TablePagination
          currentPage={page}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size)
            setPage(1)
          }}
          pageSize={pageSize}
          totalItems={queue.currentData.totalItems}
        />
      ) : null}
    </section>
  )
}

function OwnerChip({
  owner,
  unassigned,
}: Readonly<{ owner: SupportTicketSummary["owner"]; unassigned: string }>) {
  const Icon =
    owner?.kind === "department" ? Building2 : owner ? UserRound : UserRoundX
  return (
    <span
      className={`hidden max-w-44 shrink-0 items-center gap-1.5 text-xs sm:flex ${owner ? "text-foreground" : "text-muted-foreground"}`}
    >
      <Icon
        aria-hidden="true"
        className="size-3.5 shrink-0 text-muted-foreground"
      />
      <span className="truncate">{owner?.name ?? unassigned}</span>
    </span>
  )
}
