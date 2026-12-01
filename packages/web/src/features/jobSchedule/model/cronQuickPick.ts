/**
 * The quick pick of a job schedule: the common shapes of a five-field cron ("minute hour day month weekday") as form
 * values, both ways, plus a structured description for lists. Anything else is edited as cron text.
 */

export type QuickPickMode = "minutes" | "hours" | "daily" | "weekly" | "monthly"

export type QuickPick = Readonly<{
  mode: QuickPickMode
  /** Every N minutes (a divisor of 60, at least 5). */
  everyMinutes: number
  /** Every N hours (a divisor of 24), at `minute`. */
  everyHours: number
  minute: number
  /** "HH:MM" for daily, weekly and monthly. */
  time: string
  /** 0 = Sunday … 6 = Saturday. */
  weekdays: readonly number[]
  dayOfMonth: number
}>

export const minuteSteps = [5, 10, 15, 20, 30] as const
export const hourSteps = [1, 2, 3, 4, 6, 8, 12] as const
/** Monday first, as schedules are usually read. */
export const weekdayOrder = [1, 2, 3, 4, 5, 6, 0] as const

export const defaultQuickPick: QuickPick = {
  mode: "daily",
  everyMinutes: 15,
  everyHours: 1,
  minute: 0,
  time: "09:00",
  weekdays: [1, 2, 3, 4, 5],
  dayOfMonth: 1,
}

export type CronDescription =
  | Readonly<{ kind: "minutes"; every: number }>
  | Readonly<{ kind: "hours"; every: number; minute: number }>
  | Readonly<{ kind: "daily"; times: readonly string[] }>
  | Readonly<{ kind: "weekly"; weekdays: readonly number[]; time: string }>
  | Readonly<{ kind: "monthly"; day: number; time: string }>
  | Readonly<{ kind: "custom" }>

const number = (text: string, min: number, max: number): number | null => {
  if (!/^\d{1,2}$/.test(text)) return null
  const value = Number(text)
  return value >= min && value <= max ? value : null
}

const pad = (value: number) => String(value).padStart(2, "0")

export const formatTime = (hour: number, minute: number) =>
  `${pad(hour)}:${pad(minute)}`

/** "HH:MM" → hour and minute, or null. */
export function parseTime(
  time: string
): Readonly<{ hour: number; minute: number }> | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim())
  if (!match) return null
  const hour = number(match[1]!, 0, 23)
  const minute = number(match[2]!, 0, 59)
  return hour === null || minute === null ? null : { hour, minute }
}

/** "1-5", "1,3,5", "0,6" or "*" → sorted weekdays (7 counts as Sunday); null when not a plain list. */
export function parseWeekdays(field: string): number[] | null {
  if (field === "*") return [0, 1, 2, 3, 4, 5, 6]
  const days = new Set<number>()
  for (const part of field.split(",")) {
    const range = /^(\d)-(\d)$/.exec(part)
    if (range) {
      const from = Number(range[1])
      const to = Number(range[2])
      if (from > to || to > 7) return null
      for (let day = from; day <= to; day++) days.add(day % 7)
      continue
    }
    const day = number(part, 0, 7)
    if (day === null) return null
    days.add(day % 7)
  }
  return [...days].sort((left, right) => left - right)
}

/** Sorted weekdays → "1-5" for a run, otherwise a list. */
export function formatWeekdays(weekdays: readonly number[]): string {
  const days = [...new Set(weekdays)].sort((left, right) => left - right)
  const consecutive =
    days.length >= 3 &&
    days.every((day, index) => index === 0 || day === days[index - 1]! + 1)
  return consecutive ? `${days[0]}-${days[days.length - 1]}` : days.join(",")
}

/** Why the quick pick cannot make a schedule yet, as a message key suffix; null when it can. */
export function quickPickProblem(
  pick: QuickPick
): "time" | "weekdays" | "day" | null {
  if (
    (pick.mode === "daily" ||
      pick.mode === "weekly" ||
      pick.mode === "monthly") &&
    !parseTime(pick.time)
  )
    return "time"
  if (pick.mode === "weekly" && pick.weekdays.length === 0) return "weekdays"
  if (
    pick.mode === "monthly" &&
    (!Number.isInteger(pick.dayOfMonth) ||
      pick.dayOfMonth < 1 ||
      pick.dayOfMonth > 31)
  )
    return "day"
  return null
}

export function quickPickToCron(pick: QuickPick): string | null {
  if (quickPickProblem(pick)) return null
  const time = parseTime(pick.time)
  switch (pick.mode) {
    case "minutes":
      return `*/${pick.everyMinutes} * * * *`
    case "hours":
      return pick.everyHours === 1
        ? `${pick.minute} * * * *`
        : `${pick.minute} */${pick.everyHours} * * *`
    case "daily":
      return `${time!.minute} ${time!.hour} * * *`
    case "weekly":
      return pick.weekdays.length === 7
        ? `${time!.minute} ${time!.hour} * * *`
        : `${time!.minute} ${time!.hour} * * ${formatWeekdays(pick.weekdays)}`
    case "monthly":
      return `${time!.minute} ${time!.hour} ${pick.dayOfMonth} * *`
  }
}

/** Reads a cron in one of the shapes the quick pick makes (plus a few equivalents); null for anything else. */
export function describeCron(cron: string): CronDescription {
  const fields = cron.trim().split(/\s+/)
  if (fields.length !== 5) return { kind: "custom" }
  const [minuteField, hourField, dayField, monthField, weekdayField] =
    fields as [string, string, string, string, string]
  if (monthField !== "*") return { kind: "custom" }

  const step = /^\*\/(\d{1,2})$/.exec(minuteField)
  if (step && hourField === "*" && dayField === "*" && weekdayField === "*") {
    const every = Number(step[1])
    return every >= 5 && 60 % every === 0
      ? { kind: "minutes", every }
      : { kind: "custom" }
  }

  const minute = number(minuteField, 0, 59)
  if (minute === null || (dayField !== "*" && weekdayField !== "*"))
    return { kind: "custom" }

  const hourStep = /^\*\/(\d{1,2})$/.exec(hourField)
  if (
    (hourField === "*" || hourStep) &&
    dayField === "*" &&
    weekdayField === "*"
  ) {
    const every = hourStep ? Number(hourStep[1]) : 1
    return every >= 1 && 24 % every === 0
      ? { kind: "hours", every, minute }
      : { kind: "custom" }
  }

  const hours = hourField.split(",").map((part) => number(part, 0, 23))
  if (hours.some((hour) => hour === null)) return { kind: "custom" }
  const times = (hours as number[])
    .sort((left, right) => left - right)
    .map((hour) => formatTime(hour, minute))

  if (dayField !== "*") {
    const day = number(dayField, 1, 31)
    return day !== null && times.length === 1
      ? { kind: "monthly", day, time: times[0]! }
      : { kind: "custom" }
  }
  if (weekdayField !== "*") {
    const weekdays = parseWeekdays(weekdayField)
    if (!weekdays || times.length !== 1) return { kind: "custom" }
    return weekdays.length === 7
      ? { kind: "daily", times }
      : { kind: "weekly", weekdays, time: times[0]! }
  }
  return { kind: "daily", times }
}

/** The quick pick that makes this cron, or null when it needs the cron editor. */
export function cronToQuickPick(cron: string): QuickPick | null {
  const description = describeCron(cron)
  switch (description.kind) {
    case "minutes":
      return (minuteSteps as readonly number[]).includes(description.every)
        ? {
            ...defaultQuickPick,
            mode: "minutes",
            everyMinutes: description.every,
          }
        : null
    case "hours":
      return (hourSteps as readonly number[]).includes(description.every)
        ? {
            ...defaultQuickPick,
            mode: "hours",
            everyHours: description.every,
            minute: description.minute,
          }
        : null
    case "daily":
      return description.times.length === 1
        ? { ...defaultQuickPick, mode: "daily", time: description.times[0]! }
        : null
    case "weekly":
      return {
        ...defaultQuickPick,
        mode: "weekly",
        weekdays: description.weekdays,
        time: description.time,
      }
    case "monthly":
      return {
        ...defaultQuickPick,
        mode: "monthly",
        dayOfMonth: description.day,
        time: description.time,
      }
    default:
      return null
  }
}

/** The quick pick whose schedule is closest to a cron that needs the cron editor (to start from). */
export function quickPickOrDefault(cron: string): QuickPick {
  return cronToQuickPick(cron) ?? defaultQuickPick
}
