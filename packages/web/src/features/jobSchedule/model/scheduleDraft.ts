import {
  cronToQuickPick,
  defaultQuickPick,
  quickPickProblem,
  quickPickToCron,
  type QuickPick,
} from "@trungpq15/lumora-core-web/features/jobSchedule/model/cronQuickPick"
import { jobLimits } from "@trungpq15/lumora-core-web/features/jobSchedule/model/jobScheduleContracts"

/** The schedule form of the Edit and Assign dialogs. */
export type ScheduleDraft = Readonly<{
  mode: "quick" | "cron"
  pick: QuickPick
  cronText: string
  isEnabled: boolean
  /** Minutes as typed; empty uses the job's default. */
  maxDuration: string
}>

export const normalizeCron = (cron: string) =>
  cron.trim().split(/\s+/).filter(Boolean).join(" ")

/** Opens a schedule in the quick pick when it can show it, otherwise as cron text. */
export function draftFromSchedule(
  cron: string,
  isEnabled: boolean,
  maxDurationMinutes: number | null
): ScheduleDraft {
  const pick = cronToQuickPick(cron)
  return {
    mode: pick ? "quick" : "cron",
    pick: pick ?? defaultQuickPick,
    cronText: normalizeCron(cron),
    isEnabled,
    maxDuration: maxDurationMinutes === null ? "" : String(maxDurationMinutes),
  }
}

/** The cron the draft saves; null while the quick pick is incomplete or the cron text is empty. */
export function draftCron(draft: ScheduleDraft): string | null {
  if (draft.mode === "quick") return quickPickToCron(draft.pick)
  const cron = normalizeCron(draft.cronText)
  return cron && cron.length <= jobLimits.cron ? cron : null
}

/** Null uses the default; undefined means the typed value is not allowed. */
export function draftMaxDuration(
  draft: ScheduleDraft
): number | null | undefined {
  const text = draft.maxDuration.trim()
  if (!text) return null
  if (!/^\d+$/.test(text)) return undefined
  const minutes = Number(text)
  return minutes >= jobLimits.minMaxDuration &&
    minutes <= jobLimits.maxMaxDuration
    ? minutes
    : undefined
}

/** Switching to cron text keeps the quick pick's schedule; switching back reads the text when it can. */
export function switchMode(
  draft: ScheduleDraft,
  mode: ScheduleDraft["mode"]
): ScheduleDraft {
  if (mode === draft.mode) return draft
  if (mode === "cron")
    return {
      ...draft,
      mode,
      cronText: quickPickToCron(draft.pick) ?? draft.cronText,
    }
  return { ...draft, mode, pick: cronToQuickPick(draft.cronText) ?? draft.pick }
}

export const quickPickProblemKey = (draft: ScheduleDraft) =>
  draft.mode === "quick" ? quickPickProblem(draft.pick) : null
