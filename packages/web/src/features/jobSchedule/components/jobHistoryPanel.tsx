"use client"

import { useEffect, useState } from "react"
import { Bot, Download, Search } from "lucide-react"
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
  useExportJobChangesMutation,
  useExportJobRunsMutation,
  useGetJobCatalogQuery,
  useGetJobHistoryCountsQuery,
  useGetJobSettingsQuery,
  useListJobChangesQuery,
  useListJobRunsQuery,
} from "@trungpq15/lumora-core-web/features/jobSchedule/api/jobScheduleApi"
import {
  changeLabels,
  changeVariants,
  resultFilterLabels,
  runStatusLabels,
  runStatusVariants,
  triggerLabels,
  useJobLabels,
  type JobLabels,
} from "@trungpq15/lumora-core-web/features/jobSchedule/components/useJobLabels"
import { changeDetail } from "@trungpq15/lumora-core-web/features/jobSchedule/model/changeDetail"
import {
  JobRunResultFilter,
  JobRunTrigger,
  JobScheduleChangeKind,
  type JobChangeHistory,
  type JobHistoryFilters,
  type JobPerson,
  type JobRunHistory,
} from "@trungpq15/lumora-core-web/features/jobSchedule/model/jobScheduleContracts"
import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { FilterTabs } from "@trungpq15/lumora-core-web/shared/components/filterTabs"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type View = "runs" | "changes"
const all = "all"

const dayStart = (day: string, addDays = 0): string | undefined => {
  if (!day) return undefined
  const [year, month, date] = day.split("-").map(Number)
  return year && month && date
    ? new Date(year, month - 1, date + addDays).toISOString()
    : undefined
}

function download(csv: string, name: string) {
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" })
  )
  const link = document.createElement("a")
  link.href = url
  link.download = `${name}-${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

/** What ran and who changed which schedule, filterable and exportable. */
export function JobHistoryPanel({
  initialJobKey,
}: Readonly<{ initialJobKey: string | null }>) {
  const { t } = useLocale()
  const settings = useGetJobSettingsQuery()
  const labels = useJobLabels(settings.currentData?.timeZone)
  const catalog = useGetJobCatalogQuery()
  const [view, setView] = useState<View>("runs")
  const [query, setQuery] = useState("")
  const [search, setSearch] = useState("")
  const [featureKey, setFeatureKey] = useState(all)
  const [jobKey, setJobKey] = useState(initialJobKey ?? all)
  const [result, setResult] = useState<JobRunResultFilter | typeof all>(all)
  const [trigger, setTrigger] = useState<JobRunTrigger | typeof all>(all)
  const [kind, setKind] = useState<JobScheduleChangeKind | typeof all>(all)
  const [fromDay, setFromDay] = useState("")
  const [toDay, setToDay] = useState("")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)
  const [exportRuns, exportRunsState] = useExportJobRunsMutation()
  const [exportChanges, exportChangesState] = useExportJobChangesMutation()

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query.trim())
      setPage(1)
    }, 300)
    return () => clearTimeout(timer)
  }, [query])

  // Names are matched as the reader sees them (translated), then sent as job keys; unknown text goes to the server.
  const needle = search.toLowerCase()
  const searchKeys = needle
    ? (catalog.currentData ?? []).flatMap((feature) =>
        feature.jobs
          .filter((job) =>
            [
              labels.jobName(job.key, job.name),
              job.name,
              job.key,
              labels.featureName(feature.key, feature.name),
              feature.name,
            ].some((text) => text.toLowerCase().includes(needle))
          )
          .map((job) => job.key)
      )
    : []
  const shared: JobHistoryFilters = {
    search: search && searchKeys.length === 0 ? search : undefined,
    jobKeys: searchKeys.length ? searchKeys : undefined,
    featureKey: featureKey === all ? undefined : featureKey,
    jobKey: jobKey === all ? undefined : jobKey,
    from: dayStart(fromDay),
    to: dayStart(toDay, 1),
  }
  const runFilters: JobHistoryFilters = {
    ...shared,
    result: result === all ? undefined : result,
    trigger: trigger === all ? undefined : trigger,
  }
  const changeFilters: JobHistoryFilters = {
    ...shared,
    kind: kind === all ? undefined : kind,
  }
  const counts = useGetJobHistoryCountsQuery(shared)
  const runs = useListJobRunsQuery(
    { ...runFilters, page, pageSize },
    { skip: view !== "runs" }
  )
  const changes = useListJobChangesQuery(
    { ...changeFilters, page, pageSize },
    { skip: view !== "changes" }
  )
  const list = view === "runs" ? runs : changes
  const reset = () => setPage(1)

  const features = catalog.currentData ?? []
  const jobOptions = features
    .filter((feature) => featureKey === all || feature.key === featureKey)
    .flatMap((feature) => feature.jobs)
  const jobLabel =
    jobKey === all
      ? t("jobs.history.allJobs")
      : labels.jobName(
          jobKey,
          jobOptions.find((job) => job.key === jobKey)?.name ?? jobKey
        )
  const filtered =
    !!search ||
    featureKey !== all ||
    jobKey !== all ||
    !!fromDay ||
    !!toDay ||
    (view === "runs" ? result !== all || trigger !== all : kind !== all)

  async function exportCsv() {
    try {
      if (view === "runs")
        download(await exportRuns(runFilters).unwrap(), "job-runs")
      else
        download(
          await exportChanges(changeFilters).unwrap(),
          "job-schedule-changes"
        )
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("jobs.history.exportFailed")))
    }
  }

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex flex-col gap-2 border-b border-border/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <FilterTabs
          label={t("jobs.history.view")}
          onChange={(value) => {
            setView(value)
            reset()
          }}
          tabs={[
            {
              value: "runs",
              label: t("jobs.history.runs"),
              count: counts.currentData?.runs ?? 0,
            },
            {
              value: "changes",
              label: t("jobs.history.changes"),
              count: counts.currentData?.changes ?? 0,
            },
          ]}
          value={view}
        />
        <Button
          disabled={!list.currentData?.totalItems}
          loading={exportRunsState.isLoading || exportChangesState.isLoading}
          onClick={() => void exportCsv()}
          size="sm"
          type="button"
          variant="outline"
        >
          <Download aria-hidden="true" />
          {t("jobs.history.export")}
        </Button>
      </div>

      <div
        className={`grid gap-2 border-b border-border/70 px-4 py-3 sm:grid-cols-2 sm:px-5 lg:grid-cols-4 ${view === "runs" ? "2xl:grid-cols-[minmax(0,1.3fr)_repeat(4,minmax(0,1fr))_140px_140px]" : "2xl:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))_140px_140px]"}`}
      >
        <div className="space-y-1">
          <Label
            className="text-xs font-normal text-muted-foreground"
            htmlFor="job-history-search"
          >
            {t("common.search")}
          </Label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              className="h-9 pl-9"
              id="job-history-search"
              maxLength={100}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("jobs.searchPlaceholder")}
              type="search"
              value={query}
            />
          </div>
        </div>
        <FilterSelect
          id="job-history-feature"
          label={t("jobs.feature")}
          onChange={(value) => {
            setFeatureKey(value)
            setJobKey(all)
            reset()
          }}
          options={[
            [all, t("jobs.history.allFeatures")],
            ...features.map(
              (feature) =>
                [
                  feature.key,
                  labels.featureName(feature.key, feature.name),
                ] as const
            ),
          ]}
          value={featureKey}
        />
        <FilterSelect
          id="job-history-job"
          label={t("jobs.job")}
          onChange={(value) => {
            setJobKey(value)
            reset()
          }}
          options={[
            [all, t("jobs.history.allJobs")],
            ...jobOptions.map(
              (job) => [job.key, labels.jobName(job.key, job.name)] as const
            ),
          ]}
          shown={jobLabel}
          value={jobKey}
        />
        {view === "runs" ? (
          <>
            <FilterSelect
              id="job-history-result"
              label={t("jobs.history.result")}
              onChange={(value) => {
                setResult(value as JobRunResultFilter | typeof all)
                reset()
              }}
              options={[
                [all, t("jobs.history.allResults")],
                ...Object.values(JobRunResultFilter).map(
                  (value) => [value, t(resultFilterLabels[value])] as const
                ),
              ]}
              value={result}
            />
            <FilterSelect
              id="job-history-trigger"
              label={t("jobs.history.trigger")}
              onChange={(value) => {
                setTrigger(value as JobRunTrigger | typeof all)
                reset()
              }}
              options={[
                [all, t("jobs.history.allTriggers")],
                ...Object.values(JobRunTrigger).map(
                  (value) => [value, t(triggerLabels[value])] as const
                ),
              ]}
              value={trigger}
            />
          </>
        ) : (
          <FilterSelect
            id="job-history-kind"
            label={t("jobs.history.change")}
            onChange={(value) => {
              setKind(value as JobScheduleChangeKind | typeof all)
              reset()
            }}
            options={[
              [all, t("jobs.history.allChanges")],
              ...Object.values(JobScheduleChangeKind).map(
                (value) => [value, t(changeLabels[value])] as const
              ),
            ]}
            value={kind}
          />
        )}
        <div className="space-y-1">
          <Label
            className="text-xs font-normal text-muted-foreground"
            htmlFor="job-history-from"
          >
            {t("jobs.history.from")}
          </Label>
          <Input
            className="h-9 text-sm"
            id="job-history-from"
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
            htmlFor="job-history-to"
          >
            {t("jobs.history.to")}
          </Label>
          <Input
            className="h-9 text-sm"
            id="job-history-to"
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

      {list.isLoading ? (
        <div aria-busy="true" className="space-y-3 p-4" role="status">
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton className="h-10 w-full" key={index} />
          ))}
        </div>
      ) : list.isError ? (
        <div
          className="flex flex-wrap items-center gap-3 p-4 text-sm text-destructive"
          role="alert"
        >
          {getApiErrorMessage(list.error, t("jobs.history.loadFailed"))}
          <Button
            onClick={() => void list.refetch()}
            size="sm"
            type="button"
            variant="outline"
          >
            {t("dashboard.retry")}
          </Button>
        </div>
      ) : !list.currentData || list.currentData.totalItems === 0 ? (
        <p className="px-6 py-14 text-center text-sm text-muted-foreground">
          {t(
            filtered
              ? "jobs.history.noMatches"
              : view === "runs"
                ? "jobs.history.emptyRuns"
                : "jobs.history.emptyChanges"
          )}
        </p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <Table
              aria-busy={list.isFetching}
              className={`sm:min-w-[960px] transition-opacity ${list.isFetching ? "opacity-60" : ""}`}
            >
              {view === "runs" ? (
                <>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="hidden w-44 pl-4 sm:table-cell sm:pl-5">
                        {t("jobs.history.col.time")}
                      </TableHead>
                      <TableHead className="pl-4 sm:pl-2">
                        {t("jobs.col.job")}
                      </TableHead>
                      <TableHead className="hidden sm:table-cell">
                        {t("jobs.history.col.trigger")}
                      </TableHead>
                      <TableHead className="hidden sm:table-cell">
                        {t("jobs.history.col.result")}
                      </TableHead>
                      <TableHead className="hidden text-right sm:table-cell">
                        {t("jobs.history.col.duration")}
                      </TableHead>
                      <TableHead className="hidden pr-4 sm:table-cell sm:pr-5">
                        {t("jobs.history.col.output")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(runs.currentData?.data ?? []).map((run) => (
                      <RunRow key={run.id} labels={labels} run={run} />
                    ))}
                  </TableBody>
                </>
              ) : (
                <>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="hidden w-44 pl-4 sm:table-cell sm:pl-5">
                        {t("jobs.history.col.time")}
                      </TableHead>
                      <TableHead className="hidden sm:table-cell">
                        {t("jobs.history.col.person")}
                      </TableHead>
                      <TableHead className="pl-4 sm:pl-0">
                        {t("jobs.col.job")}
                      </TableHead>
                      <TableHead className="hidden sm:table-cell">
                        {t("jobs.history.col.change")}
                      </TableHead>
                      <TableHead className="hidden pr-4 sm:table-cell sm:pr-5">
                        {t("jobs.history.col.detail")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(changes.currentData?.data ?? []).map((change) => (
                      <ChangeRow
                        change={change}
                        key={change.id}
                        labels={labels}
                      />
                    ))}
                  </TableBody>
                </>
              )}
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
            totalItems={list.currentData.totalItems}
          />
        </>
      )}
    </section>
  )
}

function FilterSelect({
  id,
  label,
  value,
  options,
  onChange,
  shown,
}: Readonly<{
  id: string
  label: string
  value: string
  options: readonly (readonly [string, string])[]
  onChange: (value: string) => void
  /** The trigger text when the value is not among the options yet (for example while they load). */
  shown?: string
}>) {
  return (
    <div className="min-w-0 space-y-1">
      <Label className="text-xs font-normal text-muted-foreground" htmlFor={id}>
        {label}
      </Label>
      <Select onValueChange={(next) => onChange(String(next))} value={value}>
        <SelectTrigger className="h-9 w-full" id={id}>
          <SelectValue>
            {options.find(([key]) => key === value)?.[1] ?? shown ?? value}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {options.map(([key, text]) => (
            <SelectItem key={key} value={key}>
              {text}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function JobCell({
  jobKey,
  jobName,
  featureKey,
  featureName,
  labels,
}: Readonly<{
  jobKey: string | null
  jobName: string | null
  featureKey: string | null
  featureName: string | null
  labels: JobLabels
}>) {
  const { t } = useLocale()
  if (!jobKey)
    return (
      <span className="text-sm font-medium text-foreground">
        {t("jobs.history.allJobsRow")}
      </span>
    )
  const feature = labels.featureName(featureKey, featureName)
  return (
    <>
      <span className="block text-sm font-medium text-foreground">
        {labels.jobName(jobKey, jobName ?? jobKey)}
      </span>
      {feature ? (
        <span className="block text-xs text-muted-foreground">{feature}</span>
      ) : null}
    </>
  )
}

function Person({ person }: Readonly<{ person: JobPerson | null }>) {
  const { t } = useLocale()
  if (!person) {
    return (
      <span className="flex items-center gap-2.5 text-sm">
        <span className="flex size-7 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Bot aria-hidden="true" className="size-3.5" />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-medium text-foreground">
            {t("jobs.history.system")}
          </span>
          <span className="block text-[11px] text-muted-foreground">
            {t("jobs.history.systemHint")}
          </span>
        </span>
      </span>
    )
  }
  return (
    <PersonIdentity
      avatarUrl={person.avatarUrl}
      email={person.email}
      name={person.name}
      size="sm"
      userId={person.userId}
    />
  )
}

function RunRow({
  run,
  labels,
}: Readonly<{ run: JobRunHistory; labels: JobLabels }>) {
  const { t } = useLocale()
  return (
    <TableRow>
      <TableCell className="hidden pl-4 align-top text-sm tabular-nums sm:table-cell sm:pl-5">
        <span title={labels.time(run.startedAt)}>
          {labels.shortTime(run.startedAt)}
        </span>
      </TableCell>
      <TableCell className="whitespace-normal pl-4 align-top sm:pl-2">
        <JobCell
          featureKey={run.featureKey}
          featureName={run.featureName}
          jobKey={run.jobKey}
          jobName={run.jobName}
          labels={labels}
        />
        {/* On a phone the time, result and duration sit under the job instead of in columns that scroll away. */}
        <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:hidden">
          <Badge variant={runStatusVariants[run.status]}>
            {t(runStatusLabels[run.status])}
          </Badge>
          <span className="tabular-nums">
            {labels.shortTime(run.startedAt)}
          </span>
          <span className="tabular-nums">
            {labels.duration(run.durationMs)}
          </span>
        </span>
      </TableCell>
      <TableCell className="hidden whitespace-normal align-top sm:table-cell">
        <span className="block text-sm text-foreground">
          {t(triggerLabels[run.trigger])}
        </span>
        {run.trigger === JobRunTrigger.RunNow ? (
          <div className="mt-1">
            <Person person={run.triggeredBy} />
          </div>
        ) : null}
      </TableCell>
      <TableCell className="hidden align-top sm:table-cell">
        <span className="flex flex-wrap gap-1">
          <Badge variant={runStatusVariants[run.status]}>
            {t(runStatusLabels[run.status])}
          </Badge>
          {run.isOvertime ? (
            <Badge variant="warning">{t("jobs.result.Overtime")}</Badge>
          ) : null}
        </span>
      </TableCell>
      <TableCell className="hidden text-right align-top text-sm tabular-nums sm:table-cell">
        {labels.duration(run.durationMs)}
      </TableCell>
      <TableCell className="hidden max-w-80 pr-4 align-top whitespace-normal sm:table-cell sm:pr-5">
        {run.output ? (
          <span
            className="line-clamp-2 text-sm text-foreground [overflow-wrap:anywhere]"
            title={run.output}
          >
            {labels.output(run.output)}
          </span>
        ) : null}
        {run.errorType ? (
          <span className="block text-xs text-destructive">
            {run.errorType}
          </span>
        ) : null}
        {!run.output && !run.errorType ? (
          <span className="text-sm text-muted-foreground">—</span>
        ) : null}
      </TableCell>
    </TableRow>
  )
}

function ChangeRow({
  change,
  labels,
}: Readonly<{ change: JobChangeHistory; labels: JobLabels }>) {
  const { t } = useLocale()
  const detail = changeDetail(change, {
    describe: (cron) => labels.describe(cron) ?? cron,
    zone: labels.zoneLabel,
    off: t("jobs.status.off"),
    on: t("jobs.history.on"),
    defaultDuration: t("jobs.history.defaultDuration"),
    minutes: (count) =>
      t("jobs.history.minutes").replace("{count}", String(count)),
    stopped: t("jobs.history.stopped"),
  })
  return (
    <TableRow>
      <TableCell className="hidden pl-4 align-top text-sm tabular-nums sm:table-cell sm:pl-5">
        <span title={labels.time(change.changedAt)}>
          {labels.shortTime(change.changedAt)}
        </span>
      </TableCell>
      <TableCell className="hidden align-top sm:table-cell">
        <Person person={change.changedBy} />
      </TableCell>
      <TableCell className="whitespace-normal pl-4 align-top sm:pl-0">
        <JobCell
          featureKey={change.featureKey}
          featureName={change.featureName}
          jobKey={change.jobKey}
          jobName={change.jobName}
          labels={labels}
        />
        {/* On a phone the change, time and detail sit under the job instead of in columns that scroll away. */}
        <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:hidden">
          <Badge variant={changeVariants[change.kind]}>
            {t(changeLabels[change.kind])}
          </Badge>
          <span className="tabular-nums">
            {labels.shortTime(change.changedAt)}
          </span>
        </span>
        <span className="mt-1 block text-xs text-foreground sm:hidden">
          {detail}
        </span>
      </TableCell>
      <TableCell className="hidden align-top sm:table-cell">
        <Badge variant={changeVariants[change.kind]}>
          {t(changeLabels[change.kind])}
        </Badge>
      </TableCell>
      <TableCell className="hidden pr-4 align-top text-sm whitespace-normal sm:table-cell sm:pr-5">
        {detail}
      </TableCell>
    </TableRow>
  )
}
