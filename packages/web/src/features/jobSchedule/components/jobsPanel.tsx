"use client"

import { useState } from "react"
import {
  Globe2,
  History,
  Pencil,
  Play,
  Plus,
  Search,
  Unlink,
} from "lucide-react"
import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
  useListJobsQuery,
  useRunJobNowMutation,
  useUnassignJobMutation,
} from "@trungpq15/lumora-core-web/features/jobSchedule/api/jobScheduleApi"
import { AssignJobDialog } from "@trungpq15/lumora-core-web/features/jobSchedule/components/assignJobDialog"
import { EditJobDialog } from "@trungpq15/lumora-core-web/features/jobSchedule/components/editJobDialog"
import { TimeZoneDialog } from "@trungpq15/lumora-core-web/features/jobSchedule/components/timeZoneDialog"
import {
  runStatusLabels,
  runStatusVariants,
  useJobLabels,
  type JobLabels,
} from "@trungpq15/lumora-core-web/features/jobSchedule/components/useJobLabels"
import type { Job } from "@trungpq15/lumora-core-web/features/jobSchedule/model/jobScheduleContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { FilterTabs } from "@trungpq15/lumora-core-web/shared/components/filterTabs"
import { RowActionsMenu } from "@trungpq15/lumora-core-web/shared/components/rowActionsMenu"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type JobState = "running" | "overtime" | "starting" | "off" | "onSchedule"
type StateFilter = "all" | "onSchedule" | "off" | "running"

const stateViews: Readonly<
  Record<
    JobState,
    { label: MessageKey; variant: "info" | "warning" | "muted" | "success" }
  >
> = {
  running: { label: "jobs.status.running", variant: "info" },
  overtime: { label: "jobs.status.overtime", variant: "warning" },
  starting: { label: "jobs.status.starting", variant: "info" },
  off: { label: "jobs.status.off", variant: "muted" },
  onSchedule: { label: "jobs.status.onSchedule", variant: "success" },
}

export function jobState(job: Job, now = Date.now()): JobState {
  if (job.currentRun) {
    const elapsed = now - new Date(job.currentRun.startedAt).getTime()
    return elapsed > job.currentRun.maxDurationMinutes * 60_000
      ? "overtime"
      : "running"
  }
  if (job.runNowPending) return "starting"
  return job.isEnabled ? "onSchedule" : "off"
}

const inFilter = (state: JobState, filter: StateFilter) =>
  filter === "all" ||
  (filter === "running" &&
    (state === "running" || state === "overtime" || state === "starting")) ||
  (filter === "off" && state === "off") ||
  (filter === "onSchedule" && state === "onSchedule")

/** Assigned jobs: when they run, whether they are running, and the row actions. */
export function JobsPanel({
  onViewHistory,
}: Readonly<{ onViewHistory: (jobKey: string) => void }>) {
  const { t } = useLocale()
  const [busy, setBusy] = useState(false)
  const jobs = useListJobsQuery(undefined, {
    pollingInterval: busy ? 4000 : 30_000,
    skipPollingIfUnfocused: true,
  })
  const timeZone = jobs.currentData?.timeZone ?? ""
  const labels = useJobLabels(timeZone)
  const [filter, setFilter] = useState<StateFilter>("all")
  const [query, setQuery] = useState("")
  const [editing, setEditing] = useState<Job | null>(null)
  const [assigning, setAssigning] = useState(false)
  const [zoneOpen, setZoneOpen] = useState(false)
  const [removing, setRemoving] = useState<Job | null>(null)
  const [removeError, setRemoveError] = useState("")
  const [runNow, runState] = useRunJobNowMutation()
  const [unassign, unassignState] = useUnassignJobMutation()

  const all = jobs.currentData?.jobs ?? []
  const states = new Map(all.map((job) => [job.key, jobState(job)]))
  const anyBusy = [...states.values()].some(
    (state) =>
      state === "running" || state === "overtime" || state === "starting"
  )
  if (anyBusy !== busy) setBusy(anyBusy)
  const needle = query.trim().toLowerCase()
  const visible = all.filter(
    (job) =>
      inFilter(states.get(job.key)!, filter) &&
      (!needle ||
        labels.jobName(job.key, job.name).toLowerCase().includes(needle) ||
        labels
          .featureName(job.featureKey, job.featureName)
          .toLowerCase()
          .includes(needle))
  )
  const pagination = useClientPagination(visible)
  const count = (value: StateFilter) =>
    all.filter((job) => inFilter(states.get(job.key)!, value)).length

  async function start(job: Job) {
    const name = labels.jobName(job.key, job.name)
    try {
      await runNow(job.key).unwrap()
      notify.success(fillMessage(t("jobs.runNowStarted"), { job: name }))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("jobs.runNowFailed")))
    }
  }

  async function confirmRemove() {
    if (!removing) return
    setRemoveError("")
    try {
      await unassign(removing.key).unwrap()
      notify.success(
        fillMessage(t("jobs.unassignedNotice"), {
          job: labels.jobName(removing.key, removing.name),
        })
      )
      setRemoving(null)
    } catch (error: unknown) {
      setRemoveError(getApiErrorMessage(error, t("jobs.unassignFailed")))
    }
  }

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border/70 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:px-5">
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground">
            {t("jobs.title")}{" "}
            <span className="ml-1 font-normal tabular-nums text-muted-foreground">
              {jobs.currentData ? all.length : "—"}
            </span>
          </p>
          <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
            {t("jobs.hint")}
            {timeZone ? (
              <>
                {" "}
                {fillMessage(t("jobs.timesIn"), {
                  zone: labels.zoneLabel(timeZone),
                })}
              </>
            ) : null}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button
            disabled={!timeZone}
            onClick={() => setZoneOpen(true)}
            type="button"
            variant="outline"
          >
            <Globe2 aria-hidden="true" />
            {t("jobs.timeZone")}
          </Button>
          <Button
            disabled={
              !jobs.currentData || jobs.currentData.unassignedCount === 0
            }
            onClick={() => setAssigning(true)}
            title={
              jobs.currentData?.unassignedCount === 0
                ? t("jobs.noUnassigned")
                : undefined
            }
            type="button"
          >
            <Plus aria-hidden="true" />
            {t("jobs.assign")}
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-b border-border/70 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <FilterTabs
          label={t("jobs.statusFilter")}
          onChange={(value) => {
            setFilter(value)
            pagination.setPage(1)
          }}
          tabs={[
            { value: "all", label: t("jobs.filter.all"), count: count("all") },
            {
              value: "onSchedule",
              label: t("jobs.status.onSchedule"),
              count: count("onSchedule"),
            },
            { value: "off", label: t("jobs.status.off"), count: count("off") },
            {
              value: "running",
              label: t("jobs.status.running"),
              count: count("running"),
            },
          ]}
          value={filter}
        />
        <div className="relative sm:w-64">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={t("jobs.searchLabel")}
            className="h-8 pl-9"
            maxLength={100}
            onChange={(event) => {
              setQuery(event.target.value)
              pagination.setPage(1)
            }}
            placeholder={t("jobs.searchPlaceholder")}
            type="search"
            value={query}
          />
        </div>
      </div>

      {jobs.isLoading ? (
        <div
          aria-busy="true"
          className="divide-y divide-border/70 px-4 sm:px-5"
          role="status"
        >
          {Array.from({ length: 4 }, (_, index) => (
            <div
              aria-hidden="true"
              className="flex items-center gap-6 py-3.5"
              key={index}
            >
              <Skeleton className="h-3.5 w-48" />
              <Skeleton className="h-3.5 w-32" />
              <Skeleton className="ml-auto h-5 w-24 rounded-full" />
            </div>
          ))}
        </div>
      ) : jobs.isError ? (
        <div className="p-4">
          <Alert role="alert" variant="destructive">
            <AlertDescription className="flex flex-wrap items-center gap-3">
              {getApiErrorMessage(jobs.error, t("jobs.loadFailed"))}
              <Button
                onClick={() => void jobs.refetch()}
                size="sm"
                variant="outline"
              >
                {t("dashboard.retry")}
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      ) : visible.length === 0 ? (
        <p className="px-6 py-14 text-center text-sm text-muted-foreground">
          {t(all.length === 0 ? "jobs.empty" : "jobs.noMatches")}
        </p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <Table className="sm:min-w-[900px]">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-4 sm:pl-5">
                    {t("jobs.col.job")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("jobs.col.schedule")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("jobs.col.status")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("jobs.col.nextRun")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("jobs.col.lastRun")}
                  </TableHead>
                  <TableHead className="w-14 pr-4 sm:pr-5">
                    <span className="sr-only">{t("common.actions")}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagination.pageItems.map((job) => (
                  <JobRow
                    busy={
                      (runState.isLoading &&
                        runState.originalArgs === job.key) ||
                      (unassignState.isLoading &&
                        unassignState.originalArgs === job.key)
                    }
                    job={job}
                    key={job.key}
                    labels={labels}
                    onEdit={() => setEditing(job)}
                    onHistory={() => onViewHistory(job.key)}
                    onRemove={() => {
                      setRemoveError("")
                      setRemoving(job)
                    }}
                    onRun={() => void start(job)}
                    state={states.get(job.key)!}
                  />
                ))}
              </TableBody>
            </Table>
          </div>
          <TablePagination
            currentPage={pagination.page}
            onPageChange={pagination.setPage}
            onPageSizeChange={pagination.setPageSize}
            pageSize={pagination.pageSize}
            totalItems={pagination.totalItems}
          />
        </>
      )}

      {editing ? (
        <EditJobDialog
          job={editing}
          key={editing.key}
          labels={labels}
          onClose={() => setEditing(null)}
          timeZone={timeZone}
        />
      ) : null}
      {assigning ? (
        <AssignJobDialog
          labels={labels}
          onClose={() => setAssigning(false)}
          timeZone={timeZone}
        />
      ) : null}
      {zoneOpen ? (
        <TimeZoneDialog
          current={timeZone}
          labels={labels}
          onClose={() => setZoneOpen(false)}
        />
      ) : null}

      <Dialog
        onOpenChange={(open) => {
          if (!open && !unassignState.isLoading) setRemoving(null)
        }}
        open={!!removing}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {removing
                ? fillMessage(t("jobs.unassignTitle"), {
                    job: labels.jobName(removing.key, removing.name),
                  })
                : ""}
            </DialogTitle>
            <DialogDescription>
              {t("jobs.unassignHint")}
              {removing?.currentRun ? (
                <> {t("jobs.unassignRunningHint")}</>
              ) : null}
            </DialogDescription>
          </DialogHeader>
          {removeError ? (
            <p className="text-sm text-destructive" role="alert">
              {removeError}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={unassignState.isLoading}
              onClick={() => setRemoving(null)}
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              loading={unassignState.isLoading}
              onClick={() => void confirmRemove()}
              variant="destructive"
            >
              {t("jobs.action.unassign")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}

function JobRow({
  job,
  state,
  labels,
  busy,
  onRun,
  onEdit,
  onHistory,
  onRemove,
}: Readonly<{
  job: Job
  state: JobState
  labels: JobLabels
  busy: boolean
  onRun: () => void
  onEdit: () => void
  onHistory: () => void
  onRemove: () => void
}>) {
  const { t } = useLocale()
  const name = labels.jobName(job.key, job.name)
  const view = stateViews[state]
  const description = labels.describe(job.cron)
  const running = state === "running" || state === "overtime"
  return (
    <TableRow>
      <TableCell className="py-3 pl-4 whitespace-normal sm:pl-5">
        <span className="block text-sm font-medium text-foreground">
          {name}
        </span>
        <span className="block text-xs text-muted-foreground">
          {labels.featureName(job.featureKey, job.featureName)}
        </span>
        {/* On a phone the status, schedule and next run sit under the name instead of in columns that scroll away. */}
        <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:hidden">
          <Badge variant={view.variant}>{t(view.label)}</Badge>
          <span>{description ?? t("jobs.repeat.custom")}</span>
          {job.isEnabled && job.nextRunAt ? (
            <span className="tabular-nums">
              {labels.shortTime(job.nextRunAt)}
            </span>
          ) : null}
        </span>
      </TableCell>
      <TableCell className="hidden whitespace-normal sm:table-cell">
        <span className="block text-sm text-foreground">
          {description ?? t("jobs.repeat.custom")}
        </span>
        <code className="block font-mono text-[11px] text-muted-foreground">
          {job.cron}
        </code>
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        <Badge variant={view.variant}>{t(view.label)}</Badge>
        {running && job.currentRun ? (
          <span className="mt-0.5 block text-xs text-muted-foreground">
            {fillMessage(t("jobs.startedAt"), {
              time: labels.shortTime(job.currentRun.startedAt),
            })}
          </span>
        ) : null}
      </TableCell>
      <TableCell className="hidden text-sm tabular-nums sm:table-cell">
        {job.isEnabled && job.nextRunAt ? (
          <span title={labels.time(job.nextRunAt)}>
            {labels.shortTime(job.nextRunAt)}
          </span>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </TableCell>
      <TableCell className="hidden text-sm tabular-nums sm:table-cell">
        {job.lastRunAt ? (
          <span className="flex items-center gap-2">
            <span title={labels.time(job.lastRunAt)}>
              {labels.shortTime(job.lastRunAt)}
            </span>
            {job.lastRunStatus && job.lastRunStatus !== "Succeeded" ? (
              <Badge variant={runStatusVariants[job.lastRunStatus]}>
                {t(runStatusLabels[job.lastRunStatus])}
              </Badge>
            ) : null}
          </span>
        ) : (
          <span className="text-muted-foreground">{t("jobs.never")}</span>
        )}
      </TableCell>
      <TableCell className="pr-4 text-right sm:pr-5">
        <RowActionsMenu
          actions={[
            {
              id: "run",
              label: t("jobs.action.runNow"),
              icon: <Play aria-hidden="true" />,
              onSelect: onRun,
              disabledReason: running
                ? t("jobs.runningHint")
                : state === "starting"
                  ? t("jobs.startingHint")
                  : undefined,
            },
            {
              id: "edit",
              label: t("jobs.action.edit"),
              icon: <Pencil aria-hidden="true" />,
              onSelect: onEdit,
            },
            {
              id: "history",
              label: t("jobs.action.history"),
              icon: <History aria-hidden="true" />,
              onSelect: onHistory,
            },
            {
              id: "unassign",
              label: t("jobs.action.unassign"),
              icon: <Unlink aria-hidden="true" />,
              destructive: true,
              separatorBefore: true,
              onSelect: onRemove,
            },
          ]}
          busy={busy}
          label={`${t("common.moreActions")}: ${name}`}
        />
      </TableCell>
    </TableRow>
  )
}
