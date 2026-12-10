"use client"

import type { AgentGroupMember } from "@trungpq15/lumora-ai-sdk"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@trungpq15/lumora-core-web/components/controls"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { splitGroupAvatars } from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupForm"
import { apiAssetUrl } from "@trungpq15/lumora-core-web/shared/api/apiAssetUrl"
import { AgentAvatar } from "@trungpq15/lumora-core-web/shared/components/agentAvatar"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  nameInitials,
  personDisplayName,
} from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

/**
 * Everyone in the group: the user first (they take part in every group), then the agents in display order. At most
 * `max` circles are drawn; when there are more participants the last circle becomes "+N" for the rest.
 */
export function GroupAvatarStack({
  members,
  max,
  className = "",
  testId,
}: Readonly<{
  members: readonly Pick<AgentGroupMember, "agentId" | "name">[]
  max: number
  className?: string
  testId?: string
}>) {
  const { t } = useLocale()
  const session = useAuthSession()
  const userName = session ? personDisplayName(session) : t("chat.role.user")
  const userAvatar = apiAssetUrl(session?.avatarUrl)
  const { visible: visibleAgents, hidden } = splitGroupAvatars(members, max)

  // Decorative: the member count and names are shown as text next to the stack.
  return (
    <AvatarGroup
      aria-hidden="true"
      className={className}
      data-participants={members.length + 1}
      data-testid={testId}
    >
      <Avatar
        data-testid="group-avatar-user"
        size="sm"
        title={`${userName} (${t("chat.role.user")})`}
      >
        {userAvatar ? (
          <AvatarImage alt="" className="object-cover" src={userAvatar} />
        ) : null}
        <AvatarFallback className="bg-primary text-[10px] font-semibold text-primary-foreground">
          {nameInitials(userName) || "?"}
        </AvatarFallback>
      </Avatar>
      {visibleAgents.map((member) => (
        <AgentAvatar
          agentId={member.agentId}
          key={member.agentId}
          name={member.name}
          size="sm"
        />
      ))}
      {hidden.length ? (
        <AvatarGroupCount
          className="text-[10px] font-medium"
          data-testid="group-avatar-overflow"
          title={hidden.map((member) => member.name).join(", ")}
        >
          +{hidden.length}
        </AvatarGroupCount>
      ) : null}
    </AvatarGroup>
  )
}
