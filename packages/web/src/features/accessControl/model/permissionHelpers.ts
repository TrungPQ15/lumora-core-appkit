import { PermissionCode } from "@trungpq15/lumora-core-web/features/accessControl/model/permissionCodes"

export type Permission = PermissionCode | string
export type PermissionSubject =
  | { permissions?: readonly string[] | null }
  | ReadonlySet<string>
  | readonly string[]
  | null
  | undefined

function permissionSet(subject: PermissionSubject): ReadonlySet<string> {
  if (subject instanceof Set) return subject
  if (Array.isArray(subject)) return new Set(subject)
  if (subject && "permissions" in subject)
    return new Set(subject.permissions ?? [])
  return new Set()
}

export function hasPermission(
  subject: PermissionSubject,
  permission: Permission
): boolean {
  return permissionSet(subject).has(permission)
}

export function hasAnyPermission(
  subject: PermissionSubject,
  permissions: readonly Permission[]
): boolean {
  const availablePermissions = permissionSet(subject)
  return permissions.some((permission) => availablePermissions.has(permission))
}

export function hasAllPermissions(
  subject: PermissionSubject,
  permissions: readonly Permission[]
): boolean {
  const availablePermissions = permissionSet(subject)
  return permissions.every((permission) => availablePermissions.has(permission))
}
const permissionAcronyms: ReadonlySet<string> = new Set([
  "AI",
  "API",
  "MCP",
  "XP",
  "VAT",
  "SMTP",
  "URL",
  "SSO",
  "ID",
])

/** "CAN_ARCHIVE_AGENT" → "Archive agent": the permission code as a readable phrase (the code stays in the tooltip). */
export function permissionLabel(code: string): string {
  const words = code.replace(/^CAN_/, "").split("_").filter(Boolean)
  if (words.length === 0) return code
  const text = words
    .map((word) => (permissionAcronyms.has(word) ? word : word.toLowerCase()))
    .join(" ")
  return text.charAt(0).toUpperCase() + text.slice(1)
}
