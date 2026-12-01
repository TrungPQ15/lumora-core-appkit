import {
  assignedOffSuffix,
  JobScheduleChangeKind,
  type JobChangeHistory,
} from "@trungpq15/lumora-core-web/features/jobSchedule/model/jobScheduleContracts"

export type ChangeDetailText = Readonly<{
  describe: (cron: string) => string
  zone: (id: string) => string
  off: string
  on: string
  defaultDuration: string
  minutes: (count: number) => string
  stopped: string
}>

const arrow = " → "

/** One line saying what a schedule change did ("Daily at 09:00 → Every 15 minutes"). */
export function changeDetail(
  change: Pick<JobChangeHistory, "kind" | "before" | "after">,
  text: ChangeDetailText
): string {
  const duration = (value: string | null) =>
    value ? text.minutes(Number(value)) : text.defaultDuration
  switch (change.kind) {
    case JobScheduleChangeKind.Assigned: {
      const value = change.after ?? ""
      const off = value.endsWith(assignedOffSuffix)
      const cron = off ? value.slice(0, -assignedOffSuffix.length) : value
      return off ? `${text.describe(cron)} · ${text.off}` : text.describe(cron)
    }
    case JobScheduleChangeKind.ScheduleChanged:
      return `${text.describe(change.before ?? "")}${arrow}${text.describe(change.after ?? "")}`
    case JobScheduleChangeKind.TurnedOn:
      return `${text.off}${arrow}${text.on}`
    case JobScheduleChangeKind.TurnedOff:
      return `${text.on}${arrow}${text.off}`
    case JobScheduleChangeKind.MaxDurationChanged:
      return `${duration(change.before)}${arrow}${duration(change.after)}`
    case JobScheduleChangeKind.Unassigned:
      return change.before
        ? `${text.describe(change.before)} · ${text.stopped}`
        : text.stopped
    case JobScheduleChangeKind.TimeZoneChanged:
      return `${text.zone(change.before ?? "")}${arrow}${text.zone(change.after ?? "")}`
  }
}
