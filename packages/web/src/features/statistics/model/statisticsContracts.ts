import { z } from "zod"

/** The periods the Statistics page offers; the API accepts only these. */
export const statisticsPeriods = [7, 30, 90] as const
export type StatisticsPeriod = (typeof statisticsPeriods)[number]

const money = z.number().nonnegative()
const count = z.number().int().nonnegative()

const totalsSchema = z.object({
  aiRequests: count,
  activeUsers: count,
  costUsd: money,
  tokens: count,
  newMembers: count,
})

export const statisticsSchema = z.object({
  days: z.number().int(),
  from: z.string(),
  to: z.string(),
  current: totalsSchema,
  previous: totalsSchema,
  daily: z.array(
    z.object({
      date: z.string(),
      aiRequests: count,
      activeUsers: count,
      costUsd: money,
    })
  ),
  topAgents: z.array(
    z.object({
      agentId: z.uuid(),
      name: z.string().nullable(),
      aiRequests: count,
      costUsd: money,
    })
  ),
  topPeople: z.array(
    z.object({
      userId: z.uuid(),
      name: z.string().nullable(),
      email: z.string().nullable(),
      aiRequests: count,
      costUsd: money,
    })
  ),
  members: z.object({
    active: count,
    free: count,
    pro: count,
    max: count,
    ultra: count,
  }),
  support: z.object({ waiting: count, opened: count, closed: count }),
})

export type WorkspaceStatistics = z.infer<typeof statisticsSchema>
export type StatisticsTotals = WorkspaceStatistics["current"]

/**
 * The change from the previous period as a whole percent, or null when there is nothing to compare with
 * (the previous period was zero).
 */
export function changePercent(
  current: number,
  previous: number
): number | null {
  if (previous === 0) return null
  return Math.round(((current - previous) / previous) * 100)
}
