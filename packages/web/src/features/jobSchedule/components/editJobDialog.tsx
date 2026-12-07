"use client"

import { useState } from "react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useGetJobQuery,
  useUpdateJobScheduleMutation,
} from "@trungpq15/lumora-core-web/features/jobSchedule/api/jobScheduleApi"
import {
  JobScheduleFields,
  useCronCheck,
} from "@trungpq15/lumora-core-web/features/jobSchedule/components/jobScheduleFields"
import {
  runStatusLabels,
  runStatusVariants,
  type JobLabels,
} from "@trungpq15/lumora-core-web/features/jobSchedule/components/useJobLabels"
import type { Job } from "@trungpq15/lumora-core-web/features/jobSchedule/model/jobScheduleContracts"
import {
  draftCron,
  draftFromSchedule,
  draftMaxDuration,
  type ScheduleDraft,
} from "@trungpq15/lumora-core-web/features/jobSchedule/model/scheduleDraft"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** Changes when one job runs, beside its last runs. */
export function EditJobDialog({
  job,
  labels,
  timeZone,
  onClose,
}: Readonly<{
  job: Job
  labels: JobLabels
  timeZone: string
  onClose: () => void
}>) {
  const { t } = useLocale()
  const name = labels.jobName(job.key, job.name)
  const [draft, setDraft] = useState<ScheduleDraft>(() =>
    draftFromSchedule(job.cron, job.isEnabled, job.maxDurationMinutes)
  )
  const [error, setError] = useState("")
  const [save, saveState] = useUpdateJobScheduleMutation()
  const detail = useGetJobQuery(job.key)
  const cron = draftCron(draft)
  const maxDuration = draftMaxDuration(draft)
  const check = useCronCheck(cron)
  const changed =
    cron !== job.cron ||
    draft.isEnabled !== job.isEnabled ||
    maxDuration !== job.maxDurationMinutes
  const canSave =
    changed &&
    !!cron &&
    check.valid &&
    maxDuration !== undefined &&
    !saveState.isLoading

  async function submit() {
    if (!canSave || !cron || maxDuration === undefined) return
    setError("")
    try {
      await save({
        jobKey: job.key,
        cron,
        isEnabled: draft.isEnabled,
        maxDurationMinutes: maxDuration,
      }).unwrap()
      notify.success(fillMessage(t("jobs.saved"), { job: name }))
      onClose()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("jobs.saveFailed")))
    }
  }

  const updated = detail.currentData?.job ?? job
  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !saveState.isLoading) onClose()
      }}
      open
    >
      <DialogContent className="flex max-h-[92svh] flex-col gap-0 p-0 sm:max-w-4xl">
        <DialogHeader className="border-b border-border/70 px-5 py-4">
          <DialogTitle>
            {fillMessage(t("jobs.editTitle"), { job: name })}
          </DialogTitle>
          <DialogDescription>
            {labels.jobDescription(
              job.key,
              job.description,
              job.descriptionValues
            )}
          </DialogDescription>
        </DialogHeader>
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="p-5">
              <JobScheduleFields
                check={check}
                defaultMaxDuration={job.defaultMaxDurationMinutes}
                draft={draft}
                labels={labels}
                onChange={(next) => {
                  setDraft(next)
                  setError("")
                }}
                timeZone={timeZone}
              />
            </div>
            <aside className="space-y-5 border-t border-border/70 bg-muted/20 p-5 lg:border-t-0 lg:border-l">
              <section>
                <h3 className="text-sm font-medium text-foreground">
                  {t("jobs.recentRuns")}
                </h3>
                {detail.isLoading ? (
                  <div
                    aria-busy="true"
                    className="mt-2 space-y-2"
                    role="status"
                  >
                    {[0, 1, 2].map((index) => (
                      <Skeleton className="h-5 w-full" key={index} />
                    ))}
                  </div>
                ) : !detail.currentData?.recentRuns.length ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    {t("jobs.noRecentRuns")}
                  </p>
                ) : (
                  <ul className="mt-2 space-y-2">
                    {detail.currentData.recentRuns.map((run) => (
                      <li
                        className="flex items-center justify-between gap-2 text-xs"
                        key={run.id}
                      >
                        <span
                          className="min-w-0 truncate tabular-nums text-muted-foreground"
                          title={labels.time(run.startedAt)}
                        >
                          {labels.shortTime(run.startedAt)}
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5">
                          <Badge
                            variant={
                              run.isOvertime
                                ? "warning"
                                : runStatusVariants[run.status]
                            }
                          >
                            {t(
                              run.isOvertime
                                ? "jobs.result.Overtime"
                                : runStatusLabels[run.status]
                            )}
                          </Badge>
                          <span className="w-12 text-right tabular-nums text-muted-foreground">
                            {labels.duration(run.durationMs)}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              <p className="text-xs leading-5 text-muted-foreground">
                {updated.updatedBy
                  ? fillMessage(t("jobs.updatedBy"), {
                      time: labels.shortTime(updated.updatedAt),
                      name: updated.updatedBy.name,
                    })
                  : fillMessage(t("jobs.updatedBySystem"), {
                      time: labels.shortTime(updated.updatedAt),
                    })}
              </p>
            </aside>
          </div>
          <DialogFooter className="m-0 border-t border-border/70 px-5 py-3">
            {error ? (
              <p
                className="mr-auto self-center text-sm text-destructive"
                role="alert"
              >
                {error}
              </p>
            ) : null}
            <Button
              disabled={saveState.isLoading}
              onClick={onClose}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={!canSave}
              loading={saveState.isLoading}
              type="submit"
            >
              {t("common.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
