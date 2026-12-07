"use client"

import { useMemo } from "react"
import {
  describeCron,
  weekdayOrder,
} from "@trungpq15/lumora-core-web/features/jobSchedule/model/cronQuickPick"
import {
  JobRunResultFilter,
  JobRunStatus,
  JobRunTrigger,
  JobScheduleChangeKind,
} from "@trungpq15/lumora-core-web/features/jobSchedule/model/jobScheduleContracts"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { useProductMessages } from "@trungpq15/lumora-core-web/shared/i18n/productMessages"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { zoneOffset } from "@trungpq15/lumora-core-web/features/jobSchedule/model/timeZones"

/** Core's own jobs and features; a product's jobs show the names the server sends. */
const jobNames: Readonly<Record<string, readonly [MessageKey, MessageKey]>> = {
  "ontology.expire-action-proposals": [
    "jobs.name.expireActionProposals",
    "jobs.description.expireActionProposals",
  ],
  "agents.release-archived-files": [
    "jobs.name.releaseArchivedFiles",
    "jobs.description.releaseArchivedFiles",
  ],
  "jobs.purge-run-history": [
    "jobs.name.purgeRunHistory",
    "jobs.description.purgeRunHistory",
  ],
  "background.resume": [
    "jobs.name.resumeBackgroundWork",
    "jobs.description.resumeBackgroundWork",
  ],
  "ontology.queue-scheduled-automations": [
    "jobs.name.queueScheduledAutomations",
    "jobs.description.queueScheduledAutomations",
  ],
  "agents.queue-scheduled-evaluations": [
    "jobs.name.queueScheduledEvaluations",
    "jobs.description.queueScheduledEvaluations",
  ],
  "ontology.queue-connector-syncs": [
    "jobs.name.queueConnectorSyncs",
    "jobs.description.queueConnectorSyncs",
  ],
  "billing.send-reminders": [
    "jobs.name.billingReminders",
    "jobs.description.billingReminders",
  ],
}

const featureNames: Readonly<Record<string, MessageKey>> = {
  ontology: "jobs.feature.ontology",
  agents: "jobs.feature.agents",
  jobs: "jobs.feature.jobs",
  background: "jobs.feature.background",
  billing: "jobs.feature.billing",
}

/** The kinds of result Core's jobs report (JobOutputs on the server), each worded with its count. */
const outputKeys: Readonly<Record<string, MessageKey>> = {
  nothing: "jobs.output.nothing",
  expired: "jobs.output.expired",
  deleted: "jobs.output.deleted",
  agentsProcessed: "jobs.output.agents",
  queuesAnnounced: "jobs.output.queues",
  started: "jobs.output.started",
  queued: "jobs.output.queued",
  sent: "jobs.output.sent",
}

export const runStatusLabels: Readonly<Record<JobRunStatus, MessageKey>> = {
  [JobRunStatus.Running]: "jobs.result.Running",
  [JobRunStatus.Succeeded]: "jobs.result.Succeeded",
  [JobRunStatus.Failed]: "jobs.result.Failed",
  [JobRunStatus.Interrupted]: "jobs.result.Interrupted",
}

export const runStatusVariants: Readonly<
  Record<JobRunStatus, "info" | "success" | "destructive" | "warning">
> = {
  [JobRunStatus.Running]: "info",
  [JobRunStatus.Succeeded]: "success",
  [JobRunStatus.Failed]: "destructive",
  [JobRunStatus.Interrupted]: "warning",
}

export const resultFilterLabels: Readonly<
  Record<JobRunResultFilter, MessageKey>
> = {
  [JobRunResultFilter.Running]: "jobs.result.Running",
  [JobRunResultFilter.Succeeded]: "jobs.result.Succeeded",
  [JobRunResultFilter.Failed]: "jobs.result.Failed",
  [JobRunResultFilter.Interrupted]: "jobs.result.Interrupted",
  [JobRunResultFilter.Overtime]: "jobs.result.Overtime",
}

export const triggerLabels: Readonly<Record<JobRunTrigger, MessageKey>> = {
  [JobRunTrigger.Schedule]: "jobs.trigger.Schedule",
  [JobRunTrigger.RunNow]: "jobs.trigger.RunNow",
}

export const changeLabels: Readonly<Record<JobScheduleChangeKind, MessageKey>> =
  {
    [JobScheduleChangeKind.Assigned]: "jobs.change.Assigned",
    [JobScheduleChangeKind.ScheduleChanged]: "jobs.change.ScheduleChanged",
    [JobScheduleChangeKind.TurnedOn]: "jobs.change.TurnedOn",
    [JobScheduleChangeKind.TurnedOff]: "jobs.change.TurnedOff",
    [JobScheduleChangeKind.MaxDurationChanged]:
      "jobs.change.MaxDurationChanged",
    [JobScheduleChangeKind.Unassigned]: "jobs.change.Unassigned",
    [JobScheduleChangeKind.TimeZoneChanged]: "jobs.change.TimeZoneChanged",
  }

export const changeVariants: Readonly<
  Record<
    JobScheduleChangeKind,
    "success" | "info" | "muted" | "destructive" | "warning"
  >
> = {
  [JobScheduleChangeKind.Assigned]: "success",
  [JobScheduleChangeKind.ScheduleChanged]: "info",
  [JobScheduleChangeKind.TurnedOn]: "success",
  [JobScheduleChangeKind.TurnedOff]: "muted",
  [JobScheduleChangeKind.MaxDurationChanged]: "info",
  [JobScheduleChangeKind.Unassigned]: "destructive",
  [JobScheduleChangeKind.TimeZoneChanged]: "warning",
}

/** Names, schedule descriptions, times in the jobs' time zone and durations, in the reader's language. */
export function useJobLabels(timeZone: string | undefined) {
  const { locale, t } = useLocale()
  const productMessages = useProductMessages()
  return useMemo(() => {
    /**
     * A product's own jobs are worded from its message catalog: jobs.job.<job key>.name / .description and
     * jobs.feature.<feature key>. Without those keys the server's English text is shown.
     */
    const productText = (key: string) => productMessages[locale]?.[key]
    const zone = timeZone || undefined
    const safeFormat = (options: Intl.DateTimeFormatOptions) => {
      try {
        return new Intl.DateTimeFormat(locale, { ...options, timeZone: zone })
      } catch {
        return new Intl.DateTimeFormat(locale, options)
      }
    }
    const dateTime = safeFormat({ dateStyle: "medium", timeStyle: "short" })
    const dayKey = safeFormat({
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
    const timeOnly = safeFormat({
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
    const weekdayLong = safeFormat({
      weekday: "short",
      day: "numeric",
      month: "short",
    })
    const weekday = new Intl.DateTimeFormat(locale, {
      weekday: "short",
      timeZone: "UTC",
    })
    // 4 January 2026 is a Sunday: day n of the week is 4 + n.
    const weekdayName = (day: number) =>
      weekday.format(new Date(Date.UTC(2026, 0, 4 + day)))
    const today = () => dayKey.format(new Date())
    const tomorrow = () => dayKey.format(new Date(Date.now() + 86_400_000))
    const yesterday = () => dayKey.format(new Date(Date.now() - 86_400_000))

    return {
      jobName: (key: string, fallback: string) =>
        jobNames[key]
          ? t(jobNames[key]![0])
          : (productText(`jobs.job.${key}.name`) ?? fallback),
      /** Core's description in the reader's language, with the server's settings (such as days) filled in. */
      jobDescription: (
        key: string,
        fallback: string,
        values?: Readonly<Record<string, string>> | null
      ) => {
        const names = jobNames[key]
        const template = names
          ? t(names[1])
          : productText(`jobs.job.${key}.description`)
        if (!template) return fallback
        const text = fillMessage(template, values ?? {})
        return /\{\w+\}/.test(text) ? fallback : text
      },
      featureName: (
        key: string | null | undefined,
        fallback: string | null | undefined
      ) =>
        key && featureNames[key]
          ? t(featureNames[key]!)
          : (key ? productText(`jobs.feature.${key}`) : undefined) ||
            fallback ||
            key ||
            "",
      weekdayName,
      /** A full date and time in the jobs' time zone. */
      time: (iso: string) => dateTime.format(new Date(iso)),
      /** "Today 11:45", "Tomorrow 04:00", "Yesterday 19:02", else the date and time. */
      shortTime: (iso: string) => {
        const date = new Date(iso)
        const day = dayKey.format(date)
        const clock = timeOnly.format(date)
        if (day === today())
          return fillMessage(t("jobs.today"), { time: clock })
        if (day === tomorrow())
          return fillMessage(t("jobs.tomorrow"), { time: clock })
        if (day === yesterday())
          return fillMessage(t("jobs.yesterday"), { time: clock })
        return dateTime.format(date)
      },
      /** "Fri 20 Nov" and "11:45" for a list of upcoming runs. */
      runParts: (iso: string) => ({
        day: weekdayLong.format(new Date(iso)),
        time: timeOnly.format(new Date(iso)),
      }),
      zoneLabel: (id: string) => {
        const offset = zoneOffset(id, "en")
        return offset
          ? `${id.replaceAll("_", " ")} (${offset.replace("GMT", "UTC")})`
          : id.replaceAll("_", " ")
      },
      duration: (ms: number | null) => {
        if (ms === null) return "—"
        if (ms < 1000) return t("jobs.duration.underSecond")
        const seconds = Math.round(ms / 1000)
        if (seconds < 60)
          return fillMessage(t("jobs.duration.seconds"), { count: seconds })
        return fillMessage(t("jobs.duration.minutes"), {
          minutes: Math.floor(seconds / 60),
          seconds: seconds % 60,
        })
      },
      /** A run's result in the reader's language; the job's own text when it reports no known kind. */
      output: (run: {
        output: string | null
        outputKind?: string | null
        outputCount?: number | null
      }) => {
        const key = run.outputKind ? outputKeys[run.outputKind] : undefined
        return key
          ? fillMessage(t(key), { count: run.outputCount ?? 0 })
          : (run.output ?? "")
      },
      /** The schedule in words; null when it is not a shape the quick pick knows (show the cron instead). */
      describe: (cron: string): string | null => {
        const description = describeCron(cron)
        const pad = (value: number) => String(value).padStart(2, "0")
        switch (description.kind) {
          case "minutes":
            return fillMessage(t("jobs.repeat.everyMinutes"), {
              count: description.every,
            })
          case "hours":
            return fillMessage(
              t(
                description.every === 1
                  ? "jobs.repeat.everyHour"
                  : "jobs.repeat.everyHours"
              ),
              { count: description.every, minute: pad(description.minute) }
            )
          case "daily":
            return fillMessage(t("jobs.repeat.daily"), {
              times: description.times.join(", "),
            })
          case "weekly": {
            const weekdays = description.weekdays.join(",") === "1,2,3,4,5"
            if (weekdays)
              return fillMessage(t("jobs.repeat.weekdays"), {
                time: description.time,
              })
            const days = weekdayOrder
              .filter((day) => description.weekdays.includes(day))
              .map(weekdayName)
              .join(", ")
            return fillMessage(t("jobs.repeat.weekly"), {
              days,
              time: description.time,
            })
          }
          case "monthly":
            return fillMessage(t("jobs.repeat.monthly"), {
              day: description.day,
              time: description.time,
            })
          default:
            return null
        }
      },
    }
  }, [locale, productMessages, t, timeZone])
}

export type JobLabels = ReturnType<typeof useJobLabels>
