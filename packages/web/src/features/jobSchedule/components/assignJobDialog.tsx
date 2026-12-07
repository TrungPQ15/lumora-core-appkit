"use client"

import { useState } from "react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useAssignJobMutation,
  useGetJobCatalogQuery,
} from "@trungpq15/lumora-core-web/features/jobSchedule/api/jobScheduleApi"
import {
  JobScheduleFields,
  useCronCheck,
} from "@trungpq15/lumora-core-web/features/jobSchedule/components/jobScheduleFields"
import type { JobLabels } from "@trungpq15/lumora-core-web/features/jobSchedule/components/useJobLabels"
import type { JobDefinition } from "@trungpq15/lumora-core-web/features/jobSchedule/model/jobScheduleContracts"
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

/** Picks a job that is not assigned, then when it runs (its default schedule to start from). */
export function AssignJobDialog({
  labels,
  timeZone,
  onClose,
}: Readonly<{
  labels: JobLabels
  timeZone: string
  onClose: () => void
}>) {
  const { t } = useLocale()
  const catalog = useGetJobCatalogQuery()
  const features = catalog.currentData ?? []
  const firstOpen = features.find((feature) =>
    feature.jobs.some((job) => !job.isAssigned)
  )
  const [featureKey, setFeatureKey] = useState<string | null>(null)
  const feature =
    features.find((item) => item.key === (featureKey ?? firstOpen?.key)) ?? null
  const open = feature?.jobs.filter((job) => !job.isAssigned) ?? []
  const [jobKey, setJobKey] = useState<string | null>(null)
  const job = open.find((item) => item.key === jobKey) ?? null
  const [draft, setDraft] = useState<ScheduleDraft | null>(null)
  const [error, setError] = useState("")
  const [assign, assignState] = useAssignJobMutation()
  const cron = draft ? draftCron(draft) : null
  const maxDuration = draft ? draftMaxDuration(draft) : null
  const check = useCronCheck(cron)
  const canAssign =
    !!job &&
    !!draft &&
    !!cron &&
    check.valid &&
    maxDuration !== undefined &&
    !assignState.isLoading

  function choose(definition: JobDefinition) {
    setJobKey(definition.key)
    setDraft(draftFromSchedule(definition.defaultCron, true, null))
    setError("")
  }

  async function submit() {
    if (!canAssign || !job || !draft || !cron || maxDuration === undefined)
      return
    setError("")
    try {
      await assign({
        jobKey: job.key,
        cron,
        isEnabled: draft.isEnabled,
        maxDurationMinutes: maxDuration,
      }).unwrap()
      notify.success(
        fillMessage(t("jobs.assignedNotice"), {
          job: labels.jobName(job.key, job.name),
        })
      )
      onClose()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("jobs.assignFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(value) => {
        if (!value && !assignState.isLoading) onClose()
      }}
      open
    >
      <DialogContent className="flex max-h-[92svh] flex-col gap-0 p-0 sm:max-w-2xl">
        <DialogHeader className="border-b border-border/70 px-5 py-4">
          <DialogTitle>{t("jobs.assignTitle")}</DialogTitle>
          <DialogDescription>{t("jobs.assignHint")}</DialogDescription>
        </DialogHeader>
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5">
            {catalog.isLoading ? (
              <div aria-busy="true" className="space-y-3" role="status">
                {[0, 1, 2].map((index) => (
                  <Skeleton className="h-10 w-full" key={index} />
                ))}
              </div>
            ) : catalog.isError ? (
              <p className="text-sm text-destructive" role="alert">
                {getApiErrorMessage(catalog.error, t("jobs.loadFailed"))}
              </p>
            ) : !firstOpen ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                {t("jobs.noUnassigned")}
              </p>
            ) : (
              <>
                <div className="space-y-1.5">
                  <Label htmlFor="assign-job-feature">
                    {t("jobs.feature")}
                  </Label>
                  <Select
                    onValueChange={(value) => {
                      setFeatureKey(String(value))
                      setJobKey(null)
                      setDraft(null)
                    }}
                    value={feature?.key ?? ""}
                  >
                    <SelectTrigger
                      className="h-9 w-full"
                      id="assign-job-feature"
                    >
                      <SelectValue>
                        {feature
                          ? labels.featureName(feature.key, feature.name)
                          : ""}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {features.map((item) => {
                        const unassigned = item.jobs.filter(
                          (entry) => !entry.isAssigned
                        ).length
                        return (
                          <SelectItem key={item.key} value={item.key}>
                            {labels.featureName(item.key, item.name)}
                            <span className="ml-2 text-xs text-muted-foreground">
                              {fillMessage(t("jobs.featureCount"), {
                                open: unassigned,
                                total: item.jobs.length,
                              })}
                            </span>
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </div>
                <fieldset className="space-y-1.5">
                  <legend className="text-sm font-medium">
                    {t("jobs.job")}
                  </legend>
                  {open.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      {t("jobs.featureAllAssigned")}
                    </p>
                  ) : (
                    <RadioGroup
                      aria-label={t("jobs.job")}
                      className="gap-0 divide-y divide-border/70 overflow-hidden rounded-lg border border-border/70"
                      onValueChange={(value) => {
                        const chosen = open.find((item) => item.key === value)
                        if (chosen) choose(chosen)
                      }}
                      value={job?.key ?? ""}
                    >
                      {open.map((definition) => {
                        const description = labels.describe(
                          definition.defaultCron
                        )
                        return (
                          <label
                            className="flex cursor-pointer items-start gap-3 px-3.5 py-2.5 transition-colors hover:bg-muted/50 has-data-checked:bg-primary/5"
                            key={definition.key}
                          >
                            <RadioGroupItem
                              className="mt-0.5"
                              value={definition.key}
                            />
                            <span className="min-w-0">
                              <span className="block text-sm font-medium text-foreground">
                                {labels.jobName(
                                  definition.key,
                                  definition.name
                                )}
                              </span>
                              <span className="block text-xs leading-5 text-muted-foreground">
                                {labels.jobDescription(
                                  definition.key,
                                  definition.description,
                                  definition.descriptionValues
                                )}
                              </span>
                              <span className="block text-xs text-muted-foreground">
                                {fillMessage(t("jobs.defaultSchedule"), {
                                  schedule:
                                    description ?? definition.defaultCron,
                                })}
                              </span>
                            </span>
                          </label>
                        )
                      })}
                    </RadioGroup>
                  )}
                </fieldset>
                {job && draft ? (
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
                ) : null}
              </>
            )}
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
              disabled={assignState.isLoading}
              onClick={onClose}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={!canAssign}
              loading={assignState.isLoading}
              type="submit"
            >
              {t("jobs.assignAction")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
