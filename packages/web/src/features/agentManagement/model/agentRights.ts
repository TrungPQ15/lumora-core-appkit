import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import type { AgentListItemResponse } from "@trungpq15/lumora-core-web/features/agentManagement/model/agentContracts"

export type AgentRights = Readonly<{
  chat: boolean
  update: boolean
  provision: boolean
  publish: boolean
  archive: boolean
  restore: boolean
  knowledge: boolean
  delete: boolean
  viewMembers: boolean
  manageMembers: boolean
}>

/**
 * What the current user may do with an agent: tenant-wide Agent.* permissions apply to every agent; otherwise the
 * caller's role on the agent decides. Shared by the agent list and the agent page.
 */
export function useAgentRights() {
  const session = useAuthSession()
  const allowed = (code: PermissionCode) => hasPermission(session, code)
  const canChat = allowed(PermissionCode.AgentChat)
  const canUpdate = allowed(PermissionCode.AgentUpdate)
  const canProvision = allowed(PermissionCode.AgentProvision)
  const canPublish = allowed(PermissionCode.AgentPublish)
  const canArchive = allowed(PermissionCode.AgentArchive)
  const canRestore = allowed(PermissionCode.AgentRestore)
  const canDelete = allowed(PermissionCode.AgentDelete)
  const canManageKnowledge = allowed(PermissionCode.AgentManageKnowledge)
  const canViewAll = allowed(PermissionCode.AgentView)
  return (agent: AgentListItemResponse | undefined): AgentRights => {
    const manages = agent?.access?.canManage === true
    return {
      chat: canChat && (agent?.access ? agent.access.canChat : true),
      update: canUpdate || manages,
      provision: canProvision || manages,
      publish: canPublish || manages,
      archive: canArchive || manages,
      restore: canRestore || manages,
      knowledge: canManageKnowledge || manages,
      delete: canDelete || agent?.access?.canDelete === true,
      viewMembers: canViewAll || manages || agent?.access?.role != null,
      manageMembers: canUpdate || agent?.access?.canManageMembers === true,
    }
  }
}
