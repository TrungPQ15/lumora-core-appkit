"use client"

import { useEffect, useId, useState } from "react"
import { CalendarClock } from "lucide-react"
import {
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Switch,
  ToggleGroup,
  ToggleGroupItem,
} from "@trungpq15/lumora-core-web/components/controls"
import { usePreviewJobScheduleQuery } from "@trungpq15/lumora-core-web/features/jobSchedule/api/jobScheduleApi"
import type { JobLabels } from "@trungpq15/lumora-core-web/features/jobSchedule/components/useJobLabels"
import {
  hourSteps,
  minuteSteps,
  weekdayOrder,
  type QuickPick,
  type QuickPickMode,
} from "@trungpq15/lumora-core-web/features/jobSchedule/model/cronQuickPick"
import { jobLimits } from "@trungpq15/lumora-core-web/features/jobSchedule/model/jobScheduleContracts"
import {
  draftCron,
  draftMaxDuration,
  quickPickProblemKey,
  switchMode,
  type ScheduleDraft,
} from "@trungpq15/lumora-core-web/features/jobSchedule/model/scheduleDraft"
import { wordErrorCode } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const modes: readonly QuickPickMode[] = [
  "minutes",
  "hours",
  "daily",
  "weekly",
  "monthly",
]
const minuteChoices = [0, 5, 10, 15, 20, 30, 45]

/** True while the preview has not confirmed the cron (the dialogs keep Save disabled). */
export function useCronCheck(cron: string | null) {
  const [debounced, setDebounced] = useState(cron)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(cron), 300)
    return () => clearTimeout(timer)
  }, [cron])
  const preview = usePreviewJobScheduleQuery(debounced ?? "", {
    skip: !debounced,
  })
  const current =
    debounced === cron && preview.currentData?.cron === cron
      ? preview.currentData
      : undefined
  return {
    preview: current,
    checking: !!cron && !current,
    valid: !!current?.isValid,
  }
}

/**
 * When a job runs: on/off, a quick pick or a cron, the next runs in the jobs' time zone and the maximum duration.
 * Controlled: the dialog owns the draft.
 */
export function JobScheduleFields({
  draft,
  onChange,
  labels,
  timeZone,
  defaultMaxDuration,
  check,
}: Readonly<{
  draft: ScheduleDraft
  onChange: (draft: ScheduleDraft) => void
  labels: JobLabels
  timeZone: string
  defaultMaxDuration: number
  check: ReturnType<typeof useCronCheck>
}>) {
  const { t } = useLocale()
  const id = useId()
  const cron = draftCron(draft)
  const problem = quickPickProblemKey(draft)
  const maxInvalid = draftMaxDuration(draft) === undefined
  const pick = (next: Partial<QuickPick>) =>
    onChange({ ...draft, pick: { ...draft.pick, ...next } })
  const description = cron ? labels.describe(cron) : null

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4 rounded-lg border border-border/70 bg-muted/30 px-3.5 py-3">
        <div className="min-w-0">
          <Label className="text-sm font-medium" htmlFor={`${id}-enabled`}>
            {t("jobs.runOnSchedule")}
          </Label>
          <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
            {t("jobs.runOnScheduleHint")}
          </p>
        </div>
        <Switch
          checked={draft.isEnabled}
          id={`${id}-enabled`}
          onCheckedChange={(checked) =>
            onChange({ ...draft, isEnabled: checked })
          }
        />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-foreground">
          {t("jobs.howToSet")}
        </p>
        <ToggleGroup
          aria-label={t("jobs.howToSet")}
          className="rounded-lg border border-border bg-muted/50 p-0.5"
          onValueChange={(next) => {
            const mode = next[0] as ScheduleDraft["mode"] | undefined
            if (mode) onChange(switchMode(draft, mode))
          }}
          value={[draft.mode]}
        >
          <ToggleGroupItem className="px-3" value="quick">
            {t("jobs.quickPick")}
          </ToggleGroupItem>
          <ToggleGroupItem className="px-3" value="cron">
            {t("jobs.enterCron")}
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {draft.mode === "quick" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor={`${id}-repeat`}>{t("jobs.repeat")}</Label>
            <Select
              onValueChange={(value) => pick({ mode: value as QuickPickMode })}
              value={draft.pick.mode}
            >
              <SelectTrigger className="h-9 w-full" id={`${id}-repeat`}>
                <SelectValue>{t(`jobs.mode.${draft.pick.mode}`)}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {modes.map((mode) => (
                  <SelectItem key={mode} value={mode}>
                    {t(`jobs.mode.${mode}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {draft.pick.mode === "minutes" ? (
            <div className="space-y-1.5">
              <Label htmlFor={`${id}-minutes`}>{t("jobs.interval")}</Label>
              <Select
                onValueChange={(value) => pick({ everyMinutes: Number(value) })}
                value={String(draft.pick.everyMinutes)}
              >
                <SelectTrigger className="h-9 w-full" id={`${id}-minutes`}>
                  <SelectValue>
                    {fillMessage(t("jobs.repeat.everyMinutes"), {
                      count: draft.pick.everyMinutes,
                    })}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {minuteSteps.map((step) => (
                    <SelectItem key={step} value={String(step)}>
                      {fillMessage(t("jobs.repeat.everyMinutes"), {
                        count: step,
                      })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ) : null}
          {draft.pick.mode === "hours" ? (
            <>
              <div className="space-y-1.5">
                <Label htmlFor={`${id}-hours`}>{t("jobs.interval")}</Label>
                <Select
                  onValueChange={(value) => pick({ everyHours: Number(value) })}
                  value={String(draft.pick.everyHours)}
                >
                  <SelectTrigger className="h-9 w-full" id={`${id}-hours`}>
                    <SelectValue>
                      {hoursLabel(t, draft.pick.everyHours)}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {hourSteps.map((step) => (
                      <SelectItem key={step} value={String(step)}>
                        {hoursLabel(t, step)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={`${id}-minute`}>{t("jobs.atMinute")}</Label>
                <Select
                  onValueChange={(value) => pick({ minute: Number(value) })}
                  value={String(draft.pick.minute)}
                >
                  <SelectTrigger className="h-9 w-full" id={`${id}-minute`}>
                    <SelectValue>
                      :{String(draft.pick.minute).padStart(2, "0")}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {minuteChoices.map((minute) => (
                      <SelectItem key={minute} value={String(minute)}>
                        :{String(minute).padStart(2, "0")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          ) : null}
          {draft.pick.mode === "monthly" ? (
            <div className="space-y-1.5">
              <Label htmlFor={`${id}-day`}>{t("jobs.dayOfMonth")}</Label>
              <Input
                className="h-9"
                id={`${id}-day`}
                max={31}
                min={1}
                onChange={(event) =>
                  pick({ dayOfMonth: Number(event.target.value) })
                }
                type="number"
                value={String(draft.pick.dayOfMonth)}
              />
            </div>
          ) : null}
          {draft.pick.mode === "daily" ||
          draft.pick.mode === "weekly" ||
          draft.pick.mode === "monthly" ? (
            <div className="space-y-1.5">
              <Label htmlFor={`${id}-time`}>{t("jobs.time")}</Label>
              <Input
                className="h-9"
                id={`${id}-time`}
                onChange={(event) => pick({ time: event.target.value })}
                step={300}
                type="time"
                value={draft.pick.time}
              />
            </div>
          ) : null}
          {draft.pick.mode === "weekly" ? (
            <fieldset className="space-y-1.5 sm:col-span-2">
              <legend className="text-sm font-medium">{t("jobs.days")}</legend>
              <ToggleGroup
                aria-label={t("jobs.days")}
                className="flex-wrap justify-start"
                multiple
                onValueChange={(next) =>
                  pick({
                    weekdays: (next as string[])
                      .map(Number)
                      .sort((left, right) => left - right),
                  })
                }
                value={draft.pick.weekdays.map(String)}
                variant="outline"
              >
                {weekdayOrder.map((day) => (
                  <ToggleGroupItem
                    className="min-w-12 px-2.5"
                    key={day}
                    value={String(day)}
                  >
                    {labels.weekdayName(day)}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </fieldset>
          ) : null}
          {draft.pick.mode === "monthly" ? (
            <p className="text-xs leading-5 text-muted-foreground sm:col-span-2">
              {t("jobs.dayOfMonthHint")}
            </p>
          ) : null}
          {problem ? (
            <p className="text-xs text-destructive sm:col-span-2" role="alert">
              {t(`jobs.problem.${problem}`)}
            </p>
          ) : null}
        </div>
      ) : (
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-cron`}>{t("jobs.cron")}</Label>
          <Input
            autoComplete="off"
            className="h-9 font-mono"
            id={`${id}-cron`}
            maxLength={jobLimits.cron}
            onChange={(event) =>
              onChange({ ...draft, cronText: event.target.value })
            }
            placeholder="0 9 * * 1-5"
            spellCheck={false}
            value={draft.cronText}
          />
          <p className="text-xs leading-5 text-muted-foreground">
            {fillMessage(t("jobs.cronHint"), {
              zone: labels.zoneLabel(timeZone),
              minutes: jobLimits.minIntervalMinutes,
            })}
          </p>
        </div>
      )}

      <div className="rounded-lg border border-border/70">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-3.5 py-2.5">
          <span className="text-xs text-muted-foreground">
            {t("jobs.cronToSave")}
          </span>
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
            {cron ?? "—"}
          </code>
        </div>
        <div className="px-3.5 py-3">
          <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <CalendarClock
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {description ?? t("jobs.repeat.custom")}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {fillMessage(t("jobs.inZone"), {
              zone: labels.zoneLabel(timeZone),
            })}
          </p>
          {!cron ? null : check.checking ? (
            <div aria-busy="true" className="mt-3 space-y-2" role="status">
              {[0, 1, 2].map((index) => (
                <Skeleton className="h-4 w-full" key={index} />
              ))}
            </div>
          ) : check.preview && !check.preview.isValid ? (
            <div className="mt-3 text-xs" role="alert">
              <p className="text-destructive">
                {fillMessage(t("jobs.cronInvalid"), {
                  minutes: jobLimits.minIntervalMinutes,
                })}
              </p>
              {check.preview.error ? (
                <p className="mt-0.5 text-muted-foreground">
                  {wordErrorCode(
                    check.preview.errorCode,
                    check.preview.errorValues,
                    check.preview.error
                  )}
                </p>
              ) : null}
            </div>
          ) : check.preview ? (
            <div className="mt-3">
              <p className="text-xs font-medium text-muted-foreground">
                {fillMessage(t("jobs.nextRuns"), {
                  count: check.preview.nextRuns.length,
                })}
              </p>
              {check.preview.nextRuns.length === 0 ? (
                <p className="mt-1 text-xs text-muted-foreground">
                  {t("jobs.noNextRuns")}
                </p>
              ) : (
                <ol className="mt-1.5 divide-y divide-border/60 rounded-md border border-border/60">
                  {check.preview.nextRuns.map((run) => {
                    const parts = labels.runParts(run)
                    return (
                      <li
                        className="flex items-center justify-between px-3 py-1.5 text-sm tabular-nums"
                        key={run}
                      >
                        <span className="text-muted-foreground">
                          {parts.day}
                        </span>
                        <span className="font-medium text-foreground">
                          {parts.time}
                        </span>
                      </li>
                    )
                  })}
                </ol>
              )}
              {!draft.isEnabled ? (
                <p className="mt-2 text-xs text-muted-foreground">
                  {t("jobs.offPreviewHint")}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${id}-max`}>{t("jobs.maxDuration")}</Label>
        <Input
          aria-invalid={maxInvalid || undefined}
          className="h-9 max-w-48"
          id={`${id}-max`}
          inputMode="numeric"
          max={jobLimits.maxMaxDuration}
          min={jobLimits.minMaxDuration}
          onChange={(event) =>
            onChange({ ...draft, maxDuration: event.target.value })
          }
          placeholder={fillMessage(t("jobs.maxDurationPlaceholder"), {
            minutes: defaultMaxDuration,
          })}
          type="number"
          value={draft.maxDuration}
        />
        <p
          className={`text-xs leading-5 ${maxInvalid ? "text-destructive" : "text-muted-foreground"}`}
        >
          {maxInvalid
            ? t("jobs.maxDurationInvalid")
            : fillMessage(t("jobs.maxDurationHint"), {
                minutes: defaultMaxDuration,
              })}
        </p>
      </div>
    </div>
  )
}

function hoursLabel(t: ReturnType<typeof useLocale>["t"], hours: number) {
  return hours === 1
    ? t("jobs.everyHourOption")
    : fillMessage(t("jobs.everyHoursOption"), { count: hours })
}
