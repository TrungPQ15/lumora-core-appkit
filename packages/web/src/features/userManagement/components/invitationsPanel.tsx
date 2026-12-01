"use client"

import { useState } from "react"
import { AlertCircle, RefreshCw, Search } from "lucide-react"
import {
  Badge,
  Button,
  Input,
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
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { useListInvitationsQuery } from "../api/userManagementApi"
import {
  invitationStatusValues,
  type InvitationStatus,
  type UserInvitationListItem,
} from "../model/userManagementContracts"
import { InvitationRowActions } from "./invitationRowActions"
import { InviteUserDialog } from "./inviteUserDialog"

const allStatuses = "all"

const statusLabels: Readonly<Record<InvitationStatus, MessageKey>> = {
  Pending: "invitations.status.pending",
  Joined: "invitations.status.joined",
  Accepted: "invitations.status.accepted",
  Expired: "invitations.status.expired",
}

const statusBadges: Readonly<
  Record<InvitationStatus, "info" | "success" | "muted">
> = {
  Pending: "info",
  Joined: "success",
  Accepted: "success",
  Expired: "muted",
}

/** Who was invited to this workspace, whether they joined, and the actions for open invitations. */
export function InvitationsPanel() {
  const { t, locale } = useLocale()
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<InvitationStatus | typeof allStatuses>(
    allStatuses
  )
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const invitations = useListInvitationsQuery({
    page,
    pageSize,
    searchTerm: search.trim() || undefined,
    status: status === allStatuses ? undefined : status,
  })
  const items = invitations.data?.data ?? []
  const formatDate = (value: string) =>
    new Date(value).toLocaleString(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    })

  function detail(invitation: UserInvitationListItem): string {
    if (invitation.status === "Accepted" && invitation.acceptedAt)
      return `${t("invitations.acceptedOn")} ${formatDate(invitation.acceptedAt)}`
    if (invitation.status === "Joined")
      return invitation.joinedAt
        ? `${t("invitations.joinedOn")} ${formatDate(invitation.joinedAt)}`
        : t("invitations.joinedWithoutLink")
    if (invitation.status === "Expired")
      return `${t("invitations.expiredOn")} ${formatDate(invitation.expiresAt)}`
    return invitation.sentAt
      ? `${t("invitations.expiresOn")} ${formatDate(invitation.expiresAt)}`
      : t("invitations.sending")
  }

  if (invitations.isLoading) {
    return (
      <div
        aria-busy="true"
        className="space-y-2 rounded-lg border border-border bg-card px-4 py-4 sm:px-5"
        role="status"
      >
        <span className="sr-only">{t("common.loading")}</span>
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton className="h-9 w-full" key={index} />
        ))}
      </div>
    )
  }

  if (invitations.isError) {
    return (
      <div
        className="grid min-h-52 place-items-center rounded-lg border border-border bg-card px-6 py-10 text-center"
        role="alert"
      >
        <div className="max-w-md">
          <AlertCircle
            aria-hidden="true"
            className="mx-auto size-5 text-destructive"
          />
          <p className="mt-3 text-sm text-foreground">
            {getApiErrorMessage(invitations.error, t("invitations.loadFailed"))}
          </p>
          <Button
            className="mt-4"
            disabled={invitations.isFetching}
            onClick={() => {
              void invitations.refetch()
            }}
            type="button"
            variant="outline"
          >
            <RefreshCw
              aria-hidden="true"
              className={invitations.isFetching ? "animate-spin" : undefined}
            />
            {t("users.retry")}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="text-sm font-medium text-foreground">
          <span className="tabular-nums">
            {invitations.data?.totalItems ?? 0}
          </span>{" "}
          <span className="text-muted-foreground">
            {t("invitations.count")}
          </span>
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Select
            onValueChange={(value) => {
              setStatus(value as InvitationStatus | typeof allStatuses)
              setPage(1)
            }}
            value={status}
          >
            <SelectTrigger
              aria-label={t("invitations.statusFilter")}
              className="h-9 w-full sm:w-40"
            >
              <SelectValue>
                {status === allStatuses
                  ? t("invitations.status.all")
                  : t(statusLabels[status])}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={allStatuses}>
                {t("invitations.status.all")}
              </SelectItem>
              {invitationStatusValues.map((value) => (
                <SelectItem key={value} value={value}>
                  {t(statusLabels[value])}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="relative w-full sm:w-[240px]">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label={t("common.search")}
              className="h-9 pl-9 text-sm"
              onChange={(event) => {
                setSearch(event.target.value)
                setPage(1)
              }}
              placeholder={t("common.search")}
              type="search"
              value={search}
            />
          </div>
          <InviteUserDialog />
        </div>
      </div>

      <Table
        aria-busy={invitations.isFetching}
        className={`transition-opacity duration-150 ${invitations.isFetching ? "opacity-60" : ""}`}
      >
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="pl-4 sm:pl-5">
              {t("invitations.column.email")}
            </TableHead>
            <TableHead className="hidden sm:table-cell">
              {t("invitations.column.status")}
            </TableHead>
            <TableHead className="hidden md:table-cell">
              {t("invitations.invitedAt")}
            </TableHead>
            <TableHead className="w-16 pr-4 text-right sm:pr-5">
              <span className="sr-only">{t("users.actions")}</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((invitation) => (
            <TableRow key={invitation.id}>
              <TableCell className="w-full max-w-0 py-3 pl-4 sm:w-auto sm:min-w-[220px] sm:max-w-none sm:pl-5">
                <p className="truncate text-sm font-medium text-foreground">
                  {invitation.email}
                </p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {detail(invitation)}
                </p>
                {/* On a phone the status sits under the email instead of in a column that scrolls away. */}
                <span className="mt-1.5 block sm:hidden">
                  <Badge variant={statusBadges[invitation.status]}>
                    {t(statusLabels[invitation.status])}
                  </Badge>
                </span>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge variant={statusBadges[invitation.status]}>
                  {t(statusLabels[invitation.status])}
                </Badge>
              </TableCell>
              <TableCell className="hidden text-sm tabular-nums text-muted-foreground md:table-cell">
                {formatDate(invitation.invitedAt)}
              </TableCell>
              <TableCell className="pr-4 text-right sm:pr-5">
                <InvitationRowActions invitation={invitation} />
              </TableCell>
            </TableRow>
          ))}
          {items.length === 0 ? (
            <TableRow>
              <TableCell
                className="py-10 text-center text-sm text-muted-foreground"
                colSpan={4}
              >
                {search.trim() || status !== allStatuses
                  ? t("invitations.noMatch")
                  : t("invitations.empty")}
              </TableCell>
            </TableRow>
          ) : null}
        </TableBody>
      </Table>

      <TablePagination
        currentPage={page}
        onPageChange={setPage}
        onPageSizeChange={(value) => {
          setPageSize(value)
          setPage(1)
        }}
        pageSize={pageSize}
        totalItems={invitations.data?.totalItems ?? 0}
      />
    </section>
  )
}
