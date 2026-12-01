import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import type { ManagedUserResponse } from "./userManagementContracts"

/** The signed-in user: their id and permissions (the auth session, or null before sign-in). */
type Session =
  Readonly<{ id: string; permissions: readonly string[] }> | null | undefined

/** Message keys that explain why a lifecycle action is shown but disabled. */
export type UserLifecycleBlock =
  "lifecycle.selfBlocked" | "lifecycle.deactivateFirst"

/** One lifecycle action for an account row; a reason means it is shown but disabled. */
export type UserLifecycleOption = Readonly<{
  disabledReason?: UserLifecycleBlock
}>

export type UserLifecycleOptions = Readonly<{
  status: (UserLifecycleOption & { action: "activate" | "deactivate" }) | null
  /** Remove the person from the current tenant (the account stays). */
  leave: UserLifecycleOption | null
  /** Delete the account itself (to the trash): a platform action. */
  remove: UserLifecycleOption | null
}>

/**
 * Which actions the signed-in user sees for a person of the current tenant (roles per tenant). Deactivating and
 * reactivating suspend and resume the membership here; the account and its other tenants are unchanged. Invited and
 * unverified people have no status action (they join by verifying). Nobody changes, removes or deletes themselves.
 * Deleting the account moves it to the trash; a running subscription blocks it on the server.
 */
export function userLifecycleOptions(
  user: ManagedUserResponse,
  session: Session
): UserLifecycleOptions {
  const self = session?.id === user.id
  const reason = self ? "lifecycle.selfBlocked" : undefined
  const membershipActive =
    (user.membershipStatus ?? (user.isActive ? "Active" : "Suspended")) ===
    "Active"
  const statusAction = membershipActive ? "deactivate" : "activate"
  const canChangeStatus =
    user.isVerified &&
    user.membershipStatus !== "Invited" &&
    hasPermission(
      session,
      membershipActive
        ? PermissionCode.UserDeactivate
        : PermissionCode.UserActivate
    )

  return {
    status: canChangeStatus
      ? { action: statusAction, disabledReason: reason }
      : null,
    leave: hasPermission(session, PermissionCode.UserManage)
      ? { disabledReason: reason }
      : null,
    remove: hasPermission(session, PermissionCode.UserDelete)
      ? { disabledReason: reason }
      : null,
  }
}
