import {
  AgentGroupRunStatus,
  type AgentGroupMessage,
  type AgentGroupRun,
} from "@trungpq15/lumora-ai-sdk"

export const groupPollIntervalMs = 1_500
/** Poll interval while a member is speaking, so its reply grows almost live (the server saves it every 0.4 s). */
export const groupLivePollIntervalMs = 600
export const groupPollMaxBackoffMs = 15_000
export const groupMessagePageSize = 50

/** Merges messages by id (later copies win), keeps ascending sequence order and preserves the array when nothing changed. */
export function mergeGroupMessages(
  current: readonly AgentGroupMessage[],
  incoming: readonly AgentGroupMessage[]
): readonly AgentGroupMessage[] {
  if (incoming.length === 0) return current
  const byId = new Map(current.map((message) => [message.id, message]))
  let changed = false
  for (const message of incoming) {
    const existing = byId.get(message.id)
    if (
      existing &&
      existing.sequence === message.sequence &&
      existing.content === message.content &&
      existing.kind === message.kind
    )
      continue
    byId.set(message.id, message)
    changed = true
  }
  if (!changed) return current
  return [...byId.values()].sort(
    (left, right) =>
      left.sequence - right.sequence ||
      left.createdAt.localeCompare(right.createdAt) ||
      left.id.localeCompare(right.id)
  )
}

export function latestGroupSequence(
  messages: readonly AgentGroupMessage[]
): number {
  return messages.reduce(
    (latest, message) => Math.max(latest, message.sequence),
    0
  )
}

/**
 * Display names for agents referenced by a transcript. Current members win, then names saved on earlier messages
 * (so a member removed from the group keeps its name), then other agents the user can access.
 */
export function groupAgentNames(
  memberNames: ReadonlyMap<string, string>,
  messages: readonly AgentGroupMessage[],
  knownAgents: readonly Readonly<{ id: string; name: string }>[] = []
): ReadonlyMap<string, string> {
  const names = new Map(knownAgents.map((agent) => [agent.id, agent.name]))
  for (const message of messages) {
    if (message.agentId && message.agentName)
      names.set(message.agentId, message.agentName)
  }
  for (const [agentId, name] of memberNames) names.set(agentId, name)
  return names
}

export function isGroupRunActive(
  run: AgentGroupRun | null | undefined
): boolean {
  return (
    run?.status === AgentGroupRunStatus.Queued ||
    run?.status === AgentGroupRunStatus.Running
  )
}

export function canRetryGroupRun(
  run: AgentGroupRun | null | undefined
): boolean {
  return (
    run?.status === AgentGroupRunStatus.Failed ||
    run?.status === AgentGroupRunStatus.Stopped
  )
}

/** Exponential backoff for polling after failures, capped so live updates resume quickly once the API recovers. */
export function groupPollDelay(consecutiveFailures: number): number {
  if (consecutiveFailures <= 0) return groupPollIntervalMs
  return Math.min(
    groupPollIntervalMs * 2 ** consecutiveFailures,
    groupPollMaxBackoffMs
  )
}
