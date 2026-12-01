import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import {
  SubscriptionTier,
  type UsageResponse,
  type UsageWindow,
} from "./billingContracts"

/** From this share of an allowance on, chat shows a warning above the message box. */
export const USAGE_WARNING_PERCENT = 80

export type UsageNotice =
  | { kind: "none" }
  | { kind: "limit"; resetsAt: string | null }
  | { kind: "nearSession"; percent: number; resetsAt: string | null }
  | { kind: "nearWeek"; percent: number; resetsAt: string | null }

/**
 * What chat should tell the user about their usage now: nothing, a warning, or that the limit is reached. Every tier,
 * Free included, has the same session and weekly windows.
 */
export function describeUsageNotice(
  usage: UsageResponse | undefined
): UsageNotice {
  if (!usage) return { kind: "none" }
  if (usage.limitReached)
    return { kind: "limit", resetsAt: usage.availableAgainAt }
  const week = usage.weekly
  const session = usage.session
  if (
    week.usedPercent >= USAGE_WARNING_PERCENT &&
    week.usedPercent >= session.usedPercent
  )
    return {
      kind: "nearWeek",
      percent: Math.round(week.usedPercent),
      resetsAt: week.resetsAt,
    }
  if (session.usedPercent >= USAGE_WARNING_PERCENT)
    return {
      kind: "nearSession",
      percent: Math.round(session.usedPercent),
      resetsAt: session.resetsAt,
    }
  return { kind: "none" }
}

/** A bar's fill, capped to the track. */
export function meterWidth(window: UsageWindow | null | undefined) {
  return `${Math.min(100, Math.max(0, window?.usedPercent ?? 0))}%`
}

export const tierNames: Record<SubscriptionTier, MessageKey> = {
  [SubscriptionTier.Free]: "billing.free",
  [SubscriptionTier.Pro]: "billing.tier.pro",
  [SubscriptionTier.Max]: "billing.tier.max",
  [SubscriptionTier.Ultra]: "billing.tier.ultra",
}

/**
 * A reset time people can read: the time alone when it is today, otherwise the weekday and time
 * ("Resets at 19:10", "Resets Sun 07:00").
 */
export function formatResetTime(
  value: string,
  locale: string,
  now = new Date()
) {
  const at = new Date(value)
  const sameDay = at.toDateString() === now.toDateString()
  return new Intl.DateTimeFormat(
    locale,
    sameDay
      ? { hour: "2-digit", minute: "2-digit" }
      : { weekday: "short", hour: "2-digit", minute: "2-digit" }
  ).format(at)
}
