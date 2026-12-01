import type { AgentGroup, AgentGroupRequest } from "@trungpq15/lumora-ai-sdk"
import { normalizeSearchText } from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupMentions"

export const groupNameMaxLength = 120
export const groupDescriptionMaxLength = 1_000
export const groupMinMembers = 2
export const groupMaxMembers = 8

export type GroupAgentOption = Readonly<{
  id: string
  name: string
  description?: string | null
}>
export type GroupFormMember = Readonly<{ agentId: string }>
export type GroupFormValues = Readonly<{
  name: string
  description: string
  coordinatorAgentId: string
  members: readonly GroupFormMember[]
}>

export enum GroupFormError {
  NameRequired = "nameRequired",
  NameTooLong = "nameTooLong",
  DescriptionTooLong = "descriptionTooLong",
  MembersRange = "membersRange",
  CoordinatorMissing = "coordinatorMissing",
}

export type GroupFormErrors = Readonly<{
  name?: GroupFormError
  description?: GroupFormError
  members?: GroupFormError
  coordinator?: GroupFormError
}>

export const emptyGroupForm: GroupFormValues = {
  name: "",
  description: "",
  coordinatorAgentId: "",
  members: [],
}

const coordinatorHints = [
  "coordinator",
  "orchestrator",
  "product manager",
  "project manager",
  "program manager",
  "pm",
  "po",
  "lead",
  "manager",
  "dieu phoi",
  "quan ly",
  "truong nhom",
  "dieu hanh",
]

function mentionsCoordinatorRole(text: string | null | undefined): boolean {
  const normalized = ` ${normalizeSearchText(text ?? "").replace(/[^\p{L}\p{N}]+/gu, " ")} `
  return coordinatorHints.some((hint) => normalized.includes(` ${hint} `))
}

/** Prefers an agent whose name, then description, suggests a PM/coordinator role; otherwise the first agent. */
export function pickDefaultCoordinator(
  agents: readonly GroupAgentOption[]
): string {
  return (
    agents.find((agent) => mentionsCoordinatorRole(agent.name))?.id ??
    agents.find((agent) => mentionsCoordinatorRole(agent.description))?.id ??
    agents[0]?.id ??
    ""
  )
}

export function toggleGroupMember(
  values: GroupFormValues,
  agents: readonly GroupAgentOption[],
  agentId: string
): GroupFormValues {
  const selected = values.members.some((member) => member.agentId === agentId)
  const members = selected
    ? values.members.filter((member) => member.agentId !== agentId)
    : [...values.members, { agentId }]
  const selectedAgents = members.flatMap((member) =>
    agents.filter((agent) => agent.id === member.agentId)
  )
  const coordinatorStillSelected = members.some(
    (member) => member.agentId === values.coordinatorAgentId
  )
  return {
    ...values,
    members,
    coordinatorAgentId: coordinatorStillSelected
      ? values.coordinatorAgentId
      : pickDefaultCoordinator(selectedAgents),
  }
}

export function validateGroupForm(values: GroupFormValues): GroupFormErrors {
  const name = values.name.trim()
  const memberCount = new Set(values.members.map((member) => member.agentId))
    .size
  return {
    name: !name
      ? GroupFormError.NameRequired
      : name.length > groupNameMaxLength
        ? GroupFormError.NameTooLong
        : undefined,
    description:
      values.description.trim().length > groupDescriptionMaxLength
        ? GroupFormError.DescriptionTooLong
        : undefined,
    members:
      memberCount < groupMinMembers || memberCount > groupMaxMembers
        ? GroupFormError.MembersRange
        : undefined,
    coordinator: values.members.some(
      (member) => member.agentId === values.coordinatorAgentId
    )
      ? undefined
      : GroupFormError.CoordinatorMissing,
  }
}

export function hasGroupFormErrors(errors: GroupFormErrors): boolean {
  return Boolean(
    errors.name || errors.description || errors.members || errors.coordinator
  )
}

export function toGroupRequest(values: GroupFormValues): AgentGroupRequest {
  const description = values.description.trim()
  return {
    name: values.name.trim(),
    ...(description ? { description } : {}),
    coordinatorAgentId: values.coordinatorAgentId,
    members: values.members.map((member) => ({ agentId: member.agentId })),
  }
}

/** The user takes part in every group conversation, so they count as a member alongside the agents. */
export function groupParticipantCount(
  group: Pick<AgentGroup, "members">
): number {
  return group.members.length + 1
}

/**
 * Splits agents for an avatar stack of at most `max` circles that always starts with the user. When everyone fits, all
 * agents are shown; otherwise the last circle becomes "+N" for the `hidden` agents.
 */
export function splitGroupAvatars<T>(
  members: readonly T[],
  max: number
): Readonly<{ visible: readonly T[]; hidden: readonly T[] }> {
  if (members.length + 1 <= max) return { visible: members, hidden: [] }
  const shown = Math.max(0, max - 2)
  return { visible: members.slice(0, shown), hidden: members.slice(shown) }
}

export function groupToFormValues(group: AgentGroup): GroupFormValues {
  return {
    name: group.name,
    description: group.description ?? "",
    coordinatorAgentId: group.coordinatorAgentId,
    members: [...group.members]
      .sort((left, right) => left.sortOrder - right.sortOrder)
      .map((member) => ({ agentId: member.agentId })),
  }
}
