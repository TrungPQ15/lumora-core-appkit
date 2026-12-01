"use client"

import { useEffect, useState } from "react"
import { MoreHorizontal, RotateCcw, Search, Trash2 } from "lucide-react"
import {
  Badge,
  Button,
  DropdownMenu,
  Input,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import {
  pillTabClass,
  pillTabListClass,
} from "@trungpq15/lumora-core-web/shared/components/pillTabs"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import {
  anyPending,
  pollWhilePending,
} from "@trungpq15/lumora-core-web/shared/api/pendingPolling"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import {
  dataLifecycleApi,
  usePurgesQuery,
  useRestoreFromTrashMutation,
  useRetentionQuery,
  useTrashQuery,
  useUpdateRetentionMutation,
} from "../api/dataLifecycleApi"
import {
  DeletableScope,
  PurgeStatus,
  type DeletableTarget,
  type RetentionKind,
} from "../model/dataLifecycleContracts"
import { useDataLifecycleLabels } from "../model/useDataLifecycleLabels"
import { DeletePermanentlyDialog } from "./deletionDialogs"

const presets = [0, 7, 30, 90, 180, 365] as const
const recentShown = 10
const pendingPurges: ReadonlySet<string> = new Set([
  PurgeStatus.Queued,
  PurgeStatus.Running,
])

function Card({
  id,
  title,
  description,
  children,
}: Readonly<{
  id: string
  title: string
  description: string
  children: React.ReactNode
}>) {
  return (
    <section
      aria-labelledby={id}
      className="overflow-hidden rounded-xl border border-border bg-card"
    >
      <header className="border-b border-border/70 px-4 py-3 sm:px-5">
        <h2 className="text-sm font-semibold" id={id}>
          {title}
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
      </header>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  )
}

function Loading() {
  const { t } = useLocale()
  return (
    <p
      className="flex items-center gap-2 text-xs text-muted-foreground"
      role="status"
    >
      <Spinner className="size-4" />
      {t("common.loading")}
    </p>
  )
}

function PeriodSelect({ kind }: Readonly<{ kind: RetentionKind }>) {
  const { t } = useLocale()
  const labels = useDataLifecycleLabels()
  const [save, state] = useUpdateRetentionMutation()
  const options = presets.includes(kind.days as (typeof presets)[number])
    ? [...presets]
    : [...presets, kind.days].sort((a, b) => a - b)
  async function change(value: string) {
    const days = Number(value)
    if (!Number.isInteger(days) || days === kind.days) return
    try {
      await save({ kind: kind.kind, days }).unwrap()
      notify.success(
        fillMessage(t("retention.saved"), {
          kind: labels.kind(kind.kind, kind.name),
          period: labels.days(days),
        })
      )
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("retention.saveFailed")))
    }
  }
  return (
    <Select
      disabled={!kind.canManage || state.isLoading}
      onValueChange={(value) => void change(String(value))}
      value={String(kind.days)}
    >
      <SelectTrigger
        aria-label={fillMessage(t("retention.periodFor"), {
          kind: labels.kind(kind.kind, kind.name),
        })}
        className="h-8 w-52"
      >
        <SelectValue>{labels.days(kind.days)}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {options.map((days) => (
          <SelectItem key={days} value={String(days)}>
            {labels.days(days)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** How long each kind stays in the trash before it is deleted for good (tenant kinds, then platform kinds). */
function RetentionPeriods() {
  const { t } = useLocale()
  const labels = useDataLifecycleLabels()
  const query = useRetentionQuery()
  return (
    <Card
      description={t("retention.periods.description")}
      id="retention-periods-title"
      title={t("retention.periods.title")}
    >
      {query.isLoading ? <Loading /> : null}
      {query.isError ? (
        <p className="text-xs text-destructive" role="alert">
          {getApiErrorMessage(query.error, t("retention.loadFailed"))}
        </p>
      ) : null}
      {query.data ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("retention.periods.kind")}</TableHead>
              <TableHead>{t("retention.periods.scope")}</TableHead>
              <TableHead>{t("retention.periods.period")}</TableHead>
              <TableHead className="text-right">
                {t("retention.periods.inTrash")}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {query.data.kinds.map((kind) => (
              <TableRow key={kind.kind}>
                <TableCell>
                  <span className="block text-sm font-medium">
                    {labels.kind(kind.kind, kind.name)}
                  </span>
                  {!kind.inTrash ? (
                    <span className="block text-xs text-muted-foreground">
                      {t("retention.periods.personal")}
                    </span>
                  ) : null}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      kind.scope === DeletableScope.Platform
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {t(
                      kind.scope === DeletableScope.Platform
                        ? "retention.scope.platform"
                        : "retention.scope.tenant"
                    )}
                  </Badge>
                </TableCell>
                <TableCell>
                  <PeriodSelect kind={kind} />
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {kind.inTrash ? kind.trashCount : "—"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : null}
    </Card>
  )
}

/** Waits until typing pauses, so a search does not ask the API at every key. */
function useSettled(value: string, delayMs: number): string {
  const [settled, setSettled] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delayMs)
    return () => clearTimeout(timer)
  }, [value, delayMs])
  return settled
}

/** Objects in the trash, newest first and paged in the API: search by name, restore, or delete for good. */
function Trash() {
  const { t } = useLocale()
  const labels = useDataLifecycleLabels()
  const retention = useRetentionQuery()
  const [kind, setKind] = useState<string>("all")
  const [search, setSearch] = useState("")
  const settledSearch = useSettled(search.trim(), 300)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const query = useTrashQuery({
    kind: kind === "all" ? undefined : kind,
    search: settledSearch || undefined,
    page,
    pageSize,
  })
  const items = query.currentData?.items ?? []
  const [restore, restoreState] = useRestoreFromTrashMutation()
  const [deleting, setDeleting] = useState<DeletableTarget | null>(null)
  const kinds = (retention.data?.kinds ?? []).filter(
    (item) => item.inTrash && item.trashCount > 0
  )

  async function restoreItem(target: DeletableTarget) {
    try {
      await restore(target).unwrap()
      notify.success(
        fillMessage(t("retention.trash.restored"), { name: target.name })
      )
    } catch (error: unknown) {
      notify.error(
        getApiErrorMessage(error, t("retention.trash.restoreFailed"))
      )
    }
  }

  return (
    <Card
      description={t("retention.trash.description")}
      id="retention-trash-title"
      title={t("retention.trash.title")}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative w-72 max-w-full">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={t("retention.trash.search")}
            className="h-8 pl-9 text-sm"
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder={t("retention.trash.search")}
            type="search"
            value={search}
          />
        </div>
        <Select
          onValueChange={(value) => {
            setKind(String(value))
            setPage(1)
          }}
          value={kind}
        >
          <SelectTrigger
            aria-label={t("retention.trash.filter")}
            className="h-8 w-60"
          >
            <SelectValue>
              {kind === "all" ? t("retention.trash.all") : labels.kind(kind)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("retention.trash.all")}</SelectItem>
            {kinds.map((item) => (
              <SelectItem key={item.kind} value={item.kind}>
                {labels.kind(item.kind, item.name)} ({item.trashCount})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {query.isLoading ? <Loading /> : null}
      {query.isError ? (
        <p className="text-xs text-destructive" role="alert">
          {getApiErrorMessage(query.error, t("retention.loadFailed"))}
        </p>
      ) : null}
      {query.currentData && items.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          {settledSearch
            ? fillMessage(t("retention.trash.noMatch"), {
                search: settledSearch,
              })
            : t("retention.trash.empty")}
        </p>
      ) : null}
      {items.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("retention.trash.name")}</TableHead>
              <TableHead>{t("retention.trash.kind")}</TableHead>
              <TableHead>{t("retention.trash.deleted")}</TableHead>
              <TableHead>{t("retention.trash.deletesAt")}</TableHead>
              <TableHead className="w-12">
                <span className="sr-only">{t("common.actions")}</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => {
              const target = { kind: item.kind, id: item.id, name: item.name }
              return (
                <TableRow key={`${item.kind}-${item.id}`}>
                  <TableCell className="max-w-72 truncate font-medium">
                    {item.name}
                  </TableCell>
                  <TableCell>{labels.kind(item.kind)}</TableCell>
                  <TableCell>
                    <span className="block">
                      {labels.dateTime(item.deletedAt)}
                    </span>
                    {item.deletedByName ? (
                      <span className="block text-xs text-muted-foreground">
                        {fillMessage(t("retention.trash.by"), {
                          name: item.deletedByName,
                        })}
                      </span>
                    ) : null}
                  </TableCell>
                  <TableCell>
                    {item.deletesAt
                      ? labels.date(item.deletesAt)
                      : t("retention.keepUntilDeleted")}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            aria-label={fillMessage(
                              t("retention.trash.actionsFor"),
                              { name: item.name }
                            )}
                            size="icon-sm"
                            variant="ghost"
                          />
                        }
                      >
                        <MoreHorizontal aria-hidden="true" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          className="gap-2 px-2 py-1.5"
                          disabled={restoreState.isLoading}
                          onClick={() => void restoreItem(target)}
                        >
                          <RotateCcw aria-hidden="true" />
                          {t("retention.trash.restore")}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="gap-2 px-2 py-1.5"
                          onClick={() => setDeleting(target)}
                          variant="destructive"
                        >
                          <Trash2 aria-hidden="true" />
                          {t("retention.trash.deletePermanently")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      ) : null}
      {query.currentData && query.currentData.total > 0 ? (
        <div className="mt-3">
          <TablePagination
            currentPage={page}
            onPageChange={setPage}
            onPageSizeChange={(value) => {
              setPageSize(value)
              setPage(1)
            }}
            pageSize={pageSize}
            totalItems={query.currentData.total}
          />
        </div>
      ) : null}
      {deleting ? (
        <DeletePermanentlyDialog
          onClose={() => setDeleting(null)}
          target={deleting}
        />
      ) : null}
    </Card>
  )
}

/** Permanent deletions run in the background; the list refreshes only while one is waiting or running. */
function RecentDeletions() {
  const { t } = useLocale()
  const labels = useDataLifecycleLabels()
  const cached = dataLifecycleApi.endpoints.purges.useQueryState(undefined).data
  const query = usePurgesQuery(undefined, {
    ...pollWhilePending(anyPending(cached, pendingPurges), 3_000),
    refetchOnFocus: true,
  })
  const [showAll, setShowAll] = useState(false)
  if (query.isLoading) return <Loading />
  if (query.isError)
    return (
      <p className="text-xs text-destructive" role="alert">
        {getApiErrorMessage(query.error, t("retention.loadFailed"))}
      </p>
    )
  if (!query.data || query.data.length === 0)
    return (
      <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
        {t("retention.purge.empty")}
      </p>
    )
  const shown = showAll ? query.data : query.data.slice(0, recentShown)
  const variant = (status: PurgeStatus) =>
    status === PurgeStatus.Done
      ? "default"
      : status === PurgeStatus.Failed
        ? "destructive"
        : "secondary"
  return (
    <Card
      description={t("retention.purge.description")}
      id="retention-purges-title"
      title={t("retention.purge.title")}
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("retention.trash.name")}</TableHead>
            <TableHead>{t("retention.trash.kind")}</TableHead>
            <TableHead>{t("retention.purge.requested")}</TableHead>
            <TableHead>{t("retention.purge.statusLabel")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((purge) => (
            <TableRow key={purge.requestId}>
              <TableCell className="max-w-72 truncate font-medium">
                {purge.name}
              </TableCell>
              <TableCell>{labels.kind(purge.kind)}</TableCell>
              <TableCell>{labels.dateTime(purge.requestedAt)}</TableCell>
              <TableCell>
                <Badge variant={variant(purge.status)}>
                  {labels.status(purge.status)}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {query.data.length > shown.length ? (
        <Button
          className="mt-3"
          onClick={() => setShowAll(true)}
          size="sm"
          type="button"
          variant="outline"
        >
          {fillMessage(t("retention.purge.showAll"), {
            count: query.data.length,
          })}
        </Button>
      ) : null}
    </Card>
  )
}

const retentionTabs = [
  { id: "periods", label: "retention.periods.title" },
  { id: "trash", label: "retention.trash.title" },
  { id: "purges", label: "retention.purge.title" },
] as const

/**
 * Settings → Retention (deletion and retention, 2026-11-26): how long deleted things are kept, the trash, and the
 * permanent deletions, one tab each (2026-11-30: one page of all three was too long). Products add their own panels
 * under the periods (for example the files of archived agents).
 */
export function RetentionSettings({
  children,
}: Readonly<{ children?: React.ReactNode }>) {
  const { t } = useLocale()
  const [active, setActive] =
    useState<(typeof retentionTabs)[number]["id"]>("periods")
  const trashed = (useRetentionQuery().data?.kinds ?? []).reduce(
    (total, kind) => total + (kind.inTrash ? kind.trashCount : 0),
    0
  )
  return (
    <div className="space-y-4">
      <div
        aria-label={t("retention.area")}
        className={pillTabListClass}
        role="tablist"
      >
        {retentionTabs.map((tab) => (
          <Button
            aria-controls={`retention-panel-${tab.id}`}
            aria-selected={active === tab.id}
            className={`${pillTabClass(active === tab.id)} h-full rounded-md`}
            id={`retention-tab-${tab.id}`}
            key={tab.id}
            onClick={() => setActive(tab.id)}
            role="tab"
            type="button"
            variant="ghost"
          >
            {t(tab.label)}
            {tab.id === "trash" && trashed > 0 ? (
              <Badge variant="secondary">{trashed}</Badge>
            ) : null}
          </Button>
        ))}
      </div>
      <div
        aria-labelledby={`retention-tab-${active}`}
        className="space-y-4"
        id={`retention-panel-${active}`}
        role="tabpanel"
      >
        {active === "periods" ? (
          <>
            <RetentionPeriods />
            {children}
          </>
        ) : active === "trash" ? (
          <Trash />
        ) : (
          <RecentDeletions />
        )}
      </div>
    </div>
  )
}
