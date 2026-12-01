import {
  Avatar,
  AvatarFallback,
} from "@trungpq15/lumora-core-web/components/controls"
import { nameInitials } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const avatarTones = [
  "bg-primary/10 text-primary",
  "bg-info/10 text-info",
  "bg-success/10 text-success",
  "bg-warning/10 text-warning",
  "bg-chart-5/15 text-chart-5",
  "bg-destructive/10 text-destructive",
] as const

/** Stable colour per agent so the same speaker is recognisable across the inbox, header and messages. */
export function agentAvatarTone(agentId: string): string {
  let hash = 0
  for (let index = 0; index < agentId.length; index += 1)
    hash = (hash * 31 + agentId.charCodeAt(index)) >>> 0
  return avatarTones[hash % avatarTones.length] ?? avatarTones[0]
}

export function AgentAvatar({
  agentId,
  name,
  size = "default",
  className = "",
}: Readonly<{
  agentId: string
  name: string
  size?: "default" | "sm" | "lg"
  className?: string
}>) {
  return (
    <Avatar aria-hidden="true" className={className} size={size}>
      <AvatarFallback
        className={`text-xs font-semibold ${agentAvatarTone(agentId)}`}
      >
        {nameInitials(name) || "AI"}
      </AvatarFallback>
    </Avatar>
  )
}
