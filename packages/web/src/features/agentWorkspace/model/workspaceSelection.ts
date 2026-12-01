export enum WorkspaceSelectionKind {
  Agent = "agent",
  Group = "group",
}

/** `id` is null for the agent chat without an explicit agent, which opens the first ready agent. */
export type WorkspaceSelection = Readonly<{
  kind: WorkspaceSelectionKind
  id: string | null
}>
export type WorkspaceView = Readonly<{
  selection: WorkspaceSelection
  conversationOpen: boolean
}>

function decodeSegment(segment: string): string | null {
  try {
    return decodeURIComponent(segment)
  } catch {
    return null
  }
}

/**
 * Maps the route to the highlighted inbox item. `conversationOpen` decides what narrow screens show:
 * `/chat` without an agent is the inbox; an agent, a thread or a group is the conversation.
 */
export function resolveWorkspaceView(
  pathname: string,
  agentId: string | null
): WorkspaceView {
  const group = /^\/g\/([^/?#]+)/.exec(pathname)
  const groupId = group?.[1] ? decodeSegment(group[1]) : null
  if (groupId)
    return {
      selection: { kind: WorkspaceSelectionKind.Group, id: groupId },
      conversationOpen: true,
    }
  return {
    selection: { kind: WorkspaceSelectionKind.Agent, id: agentId || null },
    conversationOpen: pathname.startsWith("/c/") || Boolean(agentId),
  }
}
