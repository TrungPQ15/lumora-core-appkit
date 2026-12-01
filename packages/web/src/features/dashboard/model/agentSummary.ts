import {
  AgentStatus,
  type AgentListItemResponse,
} from "@trungpq15/lumora-core-web/features/agentManagement"

/** Healthy statuses first so the chart reads from "in use" to "needs attention". */
export const agentStatusOrder: readonly AgentStatus[] = [
  AgentStatus.Published,
  AgentStatus.Ready,
  AgentStatus.Provisioning,
  AgentStatus.Draft,
  AgentStatus.Failed,
  AgentStatus.Archived,
]

export type AgentStatusSlice = Readonly<{ status: AgentStatus; count: number }>

export type AgentSummary = Readonly<{
  total: number
  chatReady: number
  published: number
  failed: number
  slices: readonly AgentStatusSlice[]
}>

export function summarizeAgents(
  agents: readonly Pick<AgentListItemResponse, "status">[]
): AgentSummary {
  const counts = new Map<AgentStatus, number>()
  for (const agent of agents)
    counts.set(agent.status, (counts.get(agent.status) ?? 0) + 1)

  const countOf = (status: AgentStatus) => counts.get(status) ?? 0
  const slices = agentStatusOrder.flatMap((status) =>
    countOf(status) > 0 ? [{ status, count: countOf(status) }] : []
  )

  return {
    total: agents.length,
    chatReady: countOf(AgentStatus.Ready) + countOf(AgentStatus.Published),
    published: countOf(AgentStatus.Published),
    failed: countOf(AgentStatus.Failed),
    slices,
  }
}

export type ChatAgent = Readonly<{
  id: string
  name: string
  description: string | null
  categoryName: string | null
}>

/** Same eligibility rule as the chat screen: only Ready and Published agents can be chatted with. */
export function selectChatAgents(
  agents: readonly Pick<
    AgentListItemResponse,
    "id" | "name" | "description" | "categoryName" | "status"
  >[]
): ChatAgent[] {
  return agents
    .filter(
      (agent) =>
        agent.status === AgentStatus.Ready ||
        agent.status === AgentStatus.Published
    )
    .map(({ id, name, description, categoryName }) => ({
      id,
      name,
      description,
      categoryName,
    }))
}
