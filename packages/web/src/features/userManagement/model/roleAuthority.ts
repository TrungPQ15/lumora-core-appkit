/** A role as far as authority goes: whether it is on and which permissions it carries. */
export type RoleAuthorityInput = Readonly<{
  id: number
  isActive: boolean
  permissions?: ReadonlyArray<Readonly<{ code: string }>> | null
}>

/**
 * The rule the server applies (IAuthorityGuard), so the role dialog never offers what it would refuse: a role is given
 * or taken only by someone holding every one of its permissions, and a person's roles change only when the caller
 * holds every permission of that person's active roles. Everyone may manage themselves within what they hold. Roles
 * the caller cannot see (platform roles without the permission to manage them) are left to the server.
 */
export function roleAuthority(
  heldPermissionCodes: Iterable<string>,
  roles: readonly RoleAuthorityInput[],
  assignedRoleIds: readonly number[],
  isSelf: boolean
): Readonly<{
  isAboveCaller: boolean
  holdsRole: (role: RoleAuthorityInput) => boolean
  canChangeRole: (role: RoleAuthorityInput) => boolean
}> {
  const held = new Set(heldPermissionCodes)
  const holdsRole = (role: RoleAuthorityInput) =>
    (role.permissions ?? []).every((permission) => held.has(permission.code))
  const isAboveCaller =
    !isSelf &&
    assignedRoleIds.some((roleId) => {
      const role = roles.find((candidate) => candidate.id === roleId)
      return role ? role.isActive && !holdsRole(role) : false
    })
  return {
    isAboveCaller,
    holdsRole,
    canChangeRole: (role) => !isAboveCaller && holdsRole(role),
  }
}
