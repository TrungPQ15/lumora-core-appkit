import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

// These helpers moved to shared so other features can use them without reaching into the dashboard.
export {
  fillMessage,
  formatCount,
  formatRelativeTime,
  lowerFirst,
  nameInitials,
  percentOf,
  personDisplayName,
} from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const roleLabelKeys: Readonly<Partial<Record<string, MessageKey>>> = {
  superadmin: "roles.builtin.superAdmin",
  admin: "roles.builtin.admin",
  member: "roles.builtin.member",
}

export function roleLabelKey(roleName: string): MessageKey | null {
  return roleLabelKeys[roleName.replace(/[\s_-]/g, "").toLowerCase()] ?? null
}

/** Turns code identifiers such as "AgentProviderProvisioningSucceeded" into readable words. */
export function humanizeIdentifier(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/[_.-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

export function humanizeEntityType(value: string): string {
  return humanizeIdentifier(value.replace(/Entity$/, ""))
}
