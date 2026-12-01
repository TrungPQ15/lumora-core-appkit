"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import {
  Ban,
  Copy,
  MoreHorizontal,
  PencilLine,
  Plus,
  Search,
  Trash2,
} from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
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
import { MoveToTrashDialog } from "@trungpq15/lumora-core-web/features/dataLifecycle"
import {
  useCancelEmailCampaignMutation,
  useCreateEmailCampaignMutation,
  useLazyGetEmailCampaignQuery,
  useListEmailCampaignsQuery,
} from "@trungpq15/lumora-core-web/features/emailCampaigns/api/emailCampaignApi"
import {
  CampaignKindBadge,
  CampaignStatusBadge,
  campaignStatusLabels,
  useAudienceLabel,
} from "@trungpq15/lumora-core-web/features/emailCampaigns/components/emailCampaignBadges"
import {
  EmailCampaignStatus,
  type EmailCampaignSummary,
} from "@trungpq15/lumora-core-web/features/emailCampaigns/model/emailCampaignContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { FilterTabs } from "@trungpq15/lumora-core-web/shared/components/filterTabs"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type StatusFilter = "all" | EmailCampaignStatus
const statusOrder = [
  EmailCampaignStatus.Draft,
  EmailCampaignStatus.Scheduled,
  EmailCampaignStatus.Sending,
  EmailCampaignStatus.Sent,
  EmailCampaignStatus.Cancelled,
]

/** Email › Campaigns (2026-11-28): promotions and announcements to the workspace, departments or people. */
export function EmailCampaignsPage() {
  const { locale, t } = useLocale()
  const session = useAuthSession()
  const canSend = hasPermission(session, PermissionCode.EmailCampaignSend)
  const [filter, setFilter] = useState<StatusFilter>("all")
  const [query, setQuery] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const campaigns = useListEmailCampaignsQuery({
    status: filter === "all" ? undefined : filter,
    search,
    page,
    pageSize,
  })
  const audienceLabel = useAudienceLabel()
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query.trim())
      setPage(1)
    }, 250)
    return () => clearTimeout(timer)
  }, [query])

  // While something is being sent, its counts move: refresh now and then.
  const sending =
    (campaigns.data?.statusCounts[EmailCampaignStatus.Sending] ?? 0) > 0
  useEffect(() => {
    if (!sending) return
    const timer = setInterval(() => {
      void campaigns.refetch()
    }, 5000)
    return () => clearInterval(timer)
  }, [sending]) // eslint-disable-line react-hooks/exhaustive-deps

  const counts = campaigns.data?.statusCounts ?? {}
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0)
  const rows = campaigns.data?.page.data ?? []

  return (
    <div className="w-full">
      <PageHeading title={t("nav.emailCampaigns")} />
      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">
              {t("nav.emailCampaigns")}
            </p>
            <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
              {t("emailCampaigns.subtitle")}
            </p>
          </div>
          {canSend ? (
            <Button
              className="shrink-0"
              nativeButton={false}
              render={<Link href="/admin/email-campaigns/new" />}
              size="sm"
            >
              <Plus aria-hidden="true" />
              {t("emailCampaigns.new")}
            </Button>
          ) : null}
        </div>
        <div className="flex flex-col gap-2 border-b border-border/70 px-4 py-2.5 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <FilterTabs
            label={t("emailCampaigns.statusFilter")}
            onChange={(value) => {
              setFilter(value)
              setPage(1)
            }}
            tabs={[
              {
                value: "all" as StatusFilter,
                label: t("emailCampaigns.all"),
                count: total,
              },
              ...statusOrder.map((status) => ({
                value: status as StatusFilter,
                label: t(campaignStatusLabels[status]),
                count: counts[status] ?? 0,
              })),
            ]}
            value={filter}
          />
          <div className="relative w-full lg:w-[320px]">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label={t("emailCampaigns.search")}
              className="h-9 pl-9"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("emailCampaigns.search")}
              type="search"
              value={query}
            />
          </div>
        </div>
        {campaigns.isLoading ? (
          <div aria-busy="true" className="space-y-3 p-4" role="status">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton className="h-12 w-full" key={index} />
            ))}
          </div>
        ) : campaigns.isError ? (
          <div
            className="flex flex-wrap items-center gap-3 p-4 text-sm text-destructive"
            role="alert"
          >
            {getApiErrorMessage(
              campaigns.error,
              t("emailCampaigns.loadFailed")
            )}
            <Button
              onClick={() => void campaigns.refetch()}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("emailCampaigns.retry")}
            </Button>
          </div>
        ) : rows.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm text-muted-foreground">
              {t(
                total === 0
                  ? "emailCampaigns.empty"
                  : "emailCampaigns.noMatches"
              )}
            </p>
            {total === 0 && canSend ? (
              <Button
                className="mt-4"
                nativeButton={false}
                render={<Link href="/admin/email-campaigns/new" />}
                size="sm"
                variant="outline"
              >
                <Plus aria-hidden="true" />
                {t("emailCampaigns.new")}
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table
              aria-busy={campaigns.isFetching}
              className={`sm:min-w-[860px] transition-opacity ${campaigns.isFetching ? "opacity-60" : ""}`}
            >
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-4 sm:pl-5">
                    {t("emailCampaigns.campaign")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("emailCampaigns.audience")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("emailCampaigns.statusColumn")}
                  </TableHead>
                  <TableHead className="hidden md:table-cell">
                    {t("emailCampaigns.results")}
                  </TableHead>
                  <TableHead className="hidden lg:table-cell">
                    {t("emailCampaigns.updated")}
                  </TableHead>
                  <TableHead className="w-12 pr-4 sm:pr-5">
                    <span className="sr-only">{t("common.actions")}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((campaign) => (
                  <TableRow key={campaign.id}>
                    <TableCell className="max-w-[22rem] py-3 pl-4 sm:pl-5">
                      <div className="flex min-w-0 items-center gap-2">
                        <Link
                          className="truncate text-sm font-medium text-foreground hover:underline"
                          href={`/admin/email-campaigns/${campaign.id}`}
                        >
                          {campaign.name}
                        </Link>
                        <CampaignKindBadge kind={campaign.kind} />
                      </div>
                      <span className="block truncate text-xs text-muted-foreground">
                        {t("emailCampaigns.template")}:{" "}
                        {campaign.templateName ??
                          t("emailCampaigns.templateMissing")}
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1 sm:hidden">
                        <CampaignStatusBadge status={campaign.status} />
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                      {audienceLabel(
                        campaign.everyoneInWorkspace,
                        campaign.departmentCount,
                        campaign.personCount
                      )}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <CampaignStatusBadge status={campaign.status} />
                      {campaign.status === EmailCampaignStatus.Scheduled &&
                      campaign.scheduledAt ? (
                        <span className="mt-1 block text-xs tabular-nums text-muted-foreground">
                          {date(campaign.scheduledAt)}
                        </span>
                      ) : null}
                    </TableCell>
                    <TableCell className="hidden text-xs md:table-cell">
                      <Results campaign={campaign} />
                    </TableCell>
                    <TableCell className="hidden text-xs tabular-nums text-muted-foreground lg:table-cell">
                      {date(campaign.updatedAt)}
                    </TableCell>
                    <TableCell className="pr-4 text-right sm:pr-5">
                      <CampaignRowActions
                        campaign={campaign}
                        canSend={canSend}
                        onChanged={() => void campaigns.refetch()}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
        {(campaigns.data?.page.totalItems ?? 0) > 0 ? (
          <TablePagination
            currentPage={page}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size)
              setPage(1)
            }}
            pageSize={pageSize}
            totalItems={campaigns.data?.page.totalItems ?? 0}
          />
        ) : null}
      </section>
    </div>
  )
}

function Results({ campaign }: Readonly<{ campaign: EmailCampaignSummary }>) {
  const { t } = useLocale()
  const { counts } = campaign
  if (counts.recipients === 0)
    return <span className="text-muted-foreground">—</span>
  const done = counts.sent + counts.failed + counts.skipped
  return (
    <div className="min-w-36 space-y-1">
      <div className="flex items-center justify-between gap-2 tabular-nums">
        <span className="text-foreground">
          {t("emailCampaigns.sentOf")
            .replace("{sent}", String(counts.sent))
            .replace("{total}", String(counts.recipients))}
        </span>
        {counts.failed > 0 ? (
          <span className="text-destructive">
            {t("emailCampaigns.failedCount").replace(
              "{count}",
              String(counts.failed)
            )}
          </span>
        ) : null}
      </div>
      <div
        aria-hidden="true"
        className="h-1.5 overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-success"
          style={{ width: `${Math.round((done / counts.recipients) * 100)}%` }}
        />
      </div>
    </div>
  )
}

/** One labelled ⋯ menu per row: open, duplicate, cancel, delete (disabled entries say why). */
function CampaignRowActions({
  campaign,
  canSend,
  onChanged,
}: Readonly<{
  campaign: EmailCampaignSummary
  canSend: boolean
  onChanged: () => void
}>) {
  const { t } = useLocale()
  const router = useRouter()
  const [loadCampaign] = useLazyGetEmailCampaignQuery()
  const [create, createState] = useCreateEmailCampaignMutation()
  const [cancel, cancelState] = useCancelEmailCampaignMutation()
  const [confirmCancel, setConfirmCancel] = useState(false)
  const [trash, setTrash] = useState(false)
  const [error, setError] = useState("")
  const editable =
    campaign.status === EmailCampaignStatus.Draft ||
    campaign.status === EmailCampaignStatus.Scheduled
  const cancellable =
    campaign.status === EmailCampaignStatus.Scheduled ||
    campaign.status === EmailCampaignStatus.Sending

  async function duplicate() {
    try {
      const full = await loadCampaign(campaign.id).unwrap()
      const copy = await create({
        name: t("emailCampaigns.copyName")
          .replace("{name}", full.name)
          .slice(0, 200),
        kind: full.kind,
        templateKey: full.templateKey,
        everyoneInWorkspace: full.everyoneInWorkspace,
        departmentIds: full.departments.map((item) => item.id),
        userIds: full.people.map((item) => item.id),
        alsoNotify: full.alsoNotify,
      }).unwrap()
      notify.success(t("emailCampaigns.duplicated"))
      router.push(`/admin/email-campaigns/${copy.id}`)
    } catch (problem: unknown) {
      notify.error(getApiErrorMessage(problem, t("emailCampaigns.saveFailed")))
    }
  }

  async function stop() {
    setError("")
    try {
      await cancel(campaign.id).unwrap()
      setConfirmCancel(false)
      notify.success(t("emailCampaigns.cancelled"))
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("emailCampaigns.saveFailed")))
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              aria-label={`${t("common.moreActions")}: ${campaign.name}`}
              className="text-muted-foreground hover:text-foreground data-popup-open:bg-muted data-popup-open:text-foreground"
              disabled={createState.isLoading}
              size="icon-sm"
              type="button"
              variant="ghost"
            />
          }
        >
          <MoreHorizontal aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60 p-1">
          <DropdownMenuItem
            className="gap-2 px-2 py-1.5"
            onClick={() => router.push(`/admin/email-campaigns/${campaign.id}`)}
          >
            <PencilLine aria-hidden="true" />
            {t(
              editable && canSend
                ? "emailCampaigns.edit"
                : "emailCampaigns.open"
            )}
          </DropdownMenuItem>
          {canSend ? (
            <>
              <DropdownMenuItem
                className="gap-2 px-2 py-1.5"
                onClick={() => void duplicate()}
              >
                <Copy aria-hidden="true" />
                {t("emailCampaigns.duplicate")}
              </DropdownMenuItem>
              <DropdownMenuItem
                className="items-start gap-2 px-2 py-1.5 [&>svg]:mt-0.5"
                disabled={!cancellable}
                onClick={() => setConfirmCancel(true)}
              >
                <Ban aria-hidden="true" />
                <MenuEntryLabel
                  label={t("emailCampaigns.cancel")}
                  reason={
                    cancellable
                      ? undefined
                      : t("emailCampaigns.cancelOnlyActive")
                  }
                />
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="items-start gap-2 px-2 py-1.5 [&>svg]:mt-0.5"
                disabled={campaign.status === EmailCampaignStatus.Sending}
                onClick={() => setTrash(true)}
                variant="destructive"
              >
                <Trash2 aria-hidden="true" />
                <MenuEntryLabel
                  label={t("emailCampaigns.delete")}
                  reason={
                    campaign.status === EmailCampaignStatus.Sending
                      ? t("emailCampaigns.deleteSending")
                      : undefined
                  }
                />
              </DropdownMenuItem>
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
      {trash ? (
        <MoveToTrashDialog
          onClose={() => setTrash(false)}
          onDone={onChanged}
          target={{
            kind: "email-campaigns",
            id: campaign.id,
            name: campaign.name,
          }}
        />
      ) : null}
      <CancelCampaignDialog
        busy={cancelState.isLoading}
        error={error}
        name={campaign.name}
        onClose={() => setConfirmCancel(false)}
        onConfirm={() => void stop()}
        open={confirmCancel}
        sending={campaign.status === EmailCampaignStatus.Sending}
      />
    </>
  )
}

export function CancelCampaignDialog({
  open,
  name,
  sending,
  busy,
  error,
  onClose,
  onConfirm,
}: Readonly<{
  open: boolean
  name: string
  sending: boolean
  busy: boolean
  error: string
  onClose: () => void
  onConfirm: () => void
}>) {
  const { t } = useLocale()
  return (
    <Dialog
      onOpenChange={(value) => {
        if (!value && !busy) onClose()
      }}
      open={open}
    >
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>
            {t("emailCampaigns.cancelTitle").replace("{name}", name)}
          </DialogTitle>
          <DialogDescription>
            {t(
              sending
                ? "emailCampaigns.cancelSendingHelp"
                : "emailCampaigns.cancelScheduledHelp"
            )}
          </DialogDescription>
        </DialogHeader>
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={busy}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("emailCampaigns.keep")}
          </Button>
          <Button
            disabled={busy}
            onClick={onConfirm}
            type="button"
            variant="destructive"
          >
            {t("emailCampaigns.cancel")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function MenuEntryLabel({
  label,
  reason,
}: Readonly<{ label: string; reason?: string }>) {
  return (
    <span className="min-w-0">
      <span className="block">{label}</span>
      {reason ? (
        <span className="mt-0.5 block text-xs leading-4 whitespace-normal text-muted-foreground">
          {reason}
        </span>
      ) : null}
    </span>
  )
}
