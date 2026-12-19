"use client"

import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { useState } from "react"
import { AlertCircle, Lock, RefreshCw, Search, ShieldCheck } from "lucide-react"
import {
  Badge,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  allRolesQuery,
  useListRolesQuery,
  type RoleResponse,
} from "@trungpq15/lumora-core-web/features/accessControl"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { useLumoraProduct } from "@trungpq15/lumora-core-web/features/product/lumoraProductContext"
import type { UserResponse } from "@trungpq15/lumora-core-web/shared/api/identityContracts"
import {
  useAssignUserRoleMutation,
  useListUserRolesQuery,
  useListUsersQuery,
  useRemoveUserRoleMutation,
} from "@trungpq15/lumora-core-web/features/userManagement/api/userManagementApi"
import type {
  ManagedUserResponse,
  RoleId,
  UserListQuery,
} from "@trungpq15/lumora-core-web/features/userManagement/model/userManagementContracts"
import { roleAuthority } from "@trungpq15/lumora-core-web/features/userManagement/model/roleAuthority"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { UserRowActions } from "./userRowActions"
import { InviteUserDialog } from "./inviteUserDialog"

type RetryStateProps = Readonly<{
  message: string
  retryLabel: string
  onRetry: () => void
  isRetrying: boolean
}>

function ErrorState({
  message,
  retryLabel,
  onRetry,
  isRetrying,
}: RetryStateProps) {
  return (
    <div
      className="grid min-h-52 place-items-center rounded-lg border border-border bg-card px-6 py-10 text-center"
      role="alert"
    >
      <div className="max-w-md">
        <AlertCircle
          aria-hidden="true"
          className="mx-auto size-5 text-destructive"
        />
        <p className="mt-3 text-sm text-foreground">{message}</p>
        <Button
          className="mt-4"
          disabled={isRetrying}
          onClick={onRetry}
          type="button"
          variant="outline"
        >
          <RefreshCw
            aria-hidden="true"
            className={isRetrying ? "animate-spin" : undefined}
          />
          {retryLabel}
        </Button>
      </div>
    </div>
  )
}

function LoadingState({ message }: Readonly<{ message: string }>) {
  return (
    <div
      aria-busy="true"
      className="rounded-lg border border-border bg-card px-4 py-3 sm:px-5"
      role="status"
    >
      <span className="sr-only">{message}</span>
      <div aria-hidden="true" className="divide-y divide-border/70">
        {Array.from({ length: 5 }, (_, index) => (
          <div className="flex items-center gap-3 py-3" key={index}>
            <Skeleton className="size-8 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <Skeleton className="h-3.5 w-40" />
              <Skeleton className="h-3 w-56" />
            </div>
            <Skeleton className="hidden h-5 w-20 rounded-full sm:block" />
            <Skeleton className="size-7" />
          </div>
        ))}
      </div>
    </div>
  )
}

/** Status in this tenant: unverified, invited, suspended here, account deactivated, or active. */
function memberStatus(
  user: ManagedUserResponse
): Readonly<{ label: MessageKey; variant: "warning" | "success" | "muted" }> {
  if (!user.isVerified)
    return { label: "lifecycle.unverified", variant: "warning" }
  if (user.membershipStatus === "Invited")
    return { label: "lifecycle.invited", variant: "warning" }
  if (user.membershipStatus === "Suspended")
    return { label: "lifecycle.suspended", variant: "muted" }
  return user.isActive
    ? { label: "common.active", variant: "success" }
    : { label: "common.disabled", variant: "muted" }
}

function userDisplayName(user: UserResponse): string {
  return (
    [user.firstName, user.lastName]
      .filter((name): name is string => Boolean(name?.trim()))
      .join(" ") || user.email
  )
}

type UserRoleSummaryProps = Readonly<{
  user: UserResponse
  roles: RoleResponse[]
  canViewRoles: boolean
  loadingLabel: string
  noRolesLabel: string
  unavailableLabel: string
}>

function UserRoleSummary({
  user,
  roles,
  canViewRoles,
  loadingLabel,
  noRolesLabel,
  unavailableLabel,
}: UserRoleSummaryProps) {
  const roleQuery = useListUserRolesQuery(user.id, { skip: !canViewRoles })
  const roleNames = (roleQuery.data ?? []).map(
    (assignment) =>
      roles.find((role) => role.id === assignment.roleId)?.name ??
      assignment.roleId.toString()
  )

  if (!canViewRoles) {
    return (
      <span className="text-[11px] text-muted-foreground">
        {unavailableLabel}
      </span>
    )
  }

  if (roleQuery.isLoading) {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
        <RefreshCw aria-hidden="true" className="size-3 animate-spin" />
        {loadingLabel}
      </span>
    )
  }

  if (roleQuery.isError) {
    return (
      <span className="text-[11px] text-destructive" role="alert">
        {unavailableLabel}
      </span>
    )
  }

  if (roleNames.length === 0) {
    return (
      <span className="text-[11px] text-muted-foreground">{noRolesLabel}</span>
    )
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {roleNames.map((roleName, index) => (
        <Badge key={`${roleName}-${index}`} variant="outline">
          {roleName}
        </Badge>
      ))}
    </div>
  )
}

type UserRoleAssignmentDialogProps = Readonly<{
  user: UserResponse
  roles: RoleResponse[]
  open: boolean
  onOpenChange: (open: boolean) => void
}>

function UserRoleAssignmentDialog({
  user,
  roles,
  open,
  onOpenChange,
}: UserRoleAssignmentDialogProps) {
  const { t } = useLocale()
  const session = useAuthSession()
  const roleQuery = useListUserRolesQuery(user.id, { skip: !open })
  const [assignUserRole, assignState] = useAssignUserRoleMutation()
  const [removeUserRole, removeState] = useRemoveUserRoleMutation()
  const [draftRoleIds, setDraftRoleIds] = useState<RoleId[] | null>(null)
  const serverRoleIds =
    roleQuery.data?.map((assignment) => assignment.roleId) ?? []
  const selectedRoleIds = draftRoleIds ?? serverRoleIds

  const isSaving = assignState.isLoading || removeState.isLoading
  // The server's rule (IAuthorityGuard) applied before anyone tries; the server still decides.
  const { isAboveCaller, holdsRole, canChangeRole } = roleAuthority(
    session?.permissions ?? [],
    roles,
    serverRoleIds,
    user.id === session?.id
  )
  const hasChanges =
    selectedRoleIds.length !== serverRoleIds.length ||
    selectedRoleIds.some((roleId) => !serverRoleIds.includes(roleId))
  const roleSections = [
    {
      key: "tenant",
      label: "users.tenantRoles" as const,
      roles: roles.filter((role) => role.scope !== "Platform"),
    },
    {
      key: "platform",
      label: "users.platformRoles" as const,
      roles: roles.filter((role) => role.scope === "Platform"),
    },
  ].filter((section) => section.roles.length > 0)

  function toggleRole(roleId: RoleId, checked: boolean) {
    setDraftRoleIds((currentRoleIds) => {
      const roleIds = currentRoleIds ?? serverRoleIds
      if (checked && !roleIds.includes(roleId)) return [...roleIds, roleId]
      if (!checked)
        return roleIds.filter((currentRoleId) => currentRoleId !== roleId)
      return roleIds
    })
  }

  async function saveRoles() {
    if (!roleQuery.data) return

    const assignedRoleIds = new Set(
      roleQuery.data.map((assignment) => assignment.roleId)
    )
    const roleIdsToAssign = selectedRoleIds.filter(
      (roleId) => !assignedRoleIds.has(roleId)
    )
    const roleIdsToRemove = [...assignedRoleIds].filter(
      (roleId) => !selectedRoleIds.includes(roleId)
    )

    try {
      for (const roleId of roleIdsToAssign) {
        await assignUserRole({
          userId: user.id,
          roleId,
          metadata: null,
        }).unwrap()
      }
      for (const roleId of roleIdsToRemove) {
        await removeUserRole({ userId: user.id, roleId }).unwrap()
      }
      setDraftRoleIds(null)
      await roleQuery.refetch()
      notify.success(t("users.rolesSaved"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("users.rolesSaveFailed")))
      // Changes are sent one by one, so show what the server now holds before the next try.
      setDraftRoleIds(null)
      void roleQuery.refetch()
    }
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("users.manageRolesTitle")}</DialogTitle>
          <DialogDescription>
            {t("users.manageRolesDescription").replace(
              "{user}",
              userDisplayName(user)
            )}
          </DialogDescription>
        </DialogHeader>

        {roleQuery.isLoading ? (
          <LoadingState message={t("users.loadingRoles")} />
        ) : null}
        {roleQuery.isError ? (
          <ErrorState
            isRetrying={roleQuery.isFetching}
            message={getApiErrorMessage(
              roleQuery.error,
              t("users.rolesLoadFailed")
            )}
            onRetry={() => {
              void roleQuery.refetch()
            }}
            retryLabel={t("users.retry")}
          />
        ) : null}
        {!roleQuery.isLoading && !roleQuery.isError ? (
          <div className="space-y-4">
            {isAboveCaller ? (
              <p
                className="flex items-start gap-2 rounded-md border border-border bg-muted/40 px-3 py-2.5 text-xs leading-5 text-muted-foreground"
                role="note"
              >
                <Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                {t("users.personAboveYou")}
              </p>
            ) : null}
            {/* Roles in this tenant first; platform roles (whole account) only for those who manage them. */}
            {roleSections.map((section) => (
              <section className="space-y-2" key={section.key}>
                {roleSections.length > 1 ? (
                  <h3 className="text-xs font-medium text-muted-foreground">
                    {t(section.label)}
                  </h3>
                ) : null}
                {section.roles.map((role) => {
                  const changeable = canChangeRole(role)
                  // Only the role's own reason; when the person is above the caller the note above says why.
                  const roleAboveCaller = !isAboveCaller && !holdsRole(role)
                  return (
                    <label
                      className={`flex items-start gap-3 rounded-md border border-border px-3 py-3 ${changeable ? "" : "cursor-not-allowed opacity-70"}`}
                      key={role.id}
                    >
                      <Checkbox
                        aria-describedby={
                          roleAboveCaller ? `role-${role.id}-locked` : undefined
                        }
                        checked={selectedRoleIds.includes(role.id)}
                        disabled={!changeable || isSaving}
                        onCheckedChange={(checked) =>
                          toggleRole(role.id, checked === true)
                        }
                      />
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-foreground">
                          {role.name}
                          {!role.isActive ? (
                            <Badge variant="muted">
                              {t("common.disabled")}
                            </Badge>
                          ) : null}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                          {role.description}
                        </span>
                        {roleAboveCaller ? (
                          <span
                            className="mt-1.5 flex items-center gap-1.5 text-xs leading-5 text-muted-foreground"
                            id={`role-${role.id}-locked`}
                          >
                            <Lock
                              aria-hidden="true"
                              className="size-3 shrink-0"
                            />
                            {t("users.roleAboveYou")}
                          </span>
                        ) : null}
                      </span>
                    </label>
                  )
                })}
              </section>
            ))}
            {roles.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                {t("users.noRoles")}
              </p>
            ) : null}
          </div>
        ) : null}
        <DialogFooter>
          <Button
            onClick={() => onOpenChange(false)}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            disabled={
              isSaving ||
              roleQuery.isLoading ||
              roleQuery.isError ||
              isAboveCaller ||
              !hasChanges
            }
            onClick={() => {
              void saveRoles()
            }}
            type="button"
          >
            {isSaving ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : (
              <ShieldCheck aria-hidden="true" />
            )}
            {isSaving ? t("users.savingRoles") : t("users.saveRoles")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/**
 * The people of the current tenant with their status here and their roles here (roles per tenant); product views may
 * show the same people another way.
 */
export function AllUsersPanel() {
  const { t } = useLocale()
  const session = useAuthSession()
  const canViewRoles = hasPermission(session, PermissionCode.RoleView)
  const canAssignRoles = hasPermission(session, PermissionCode.RoleAssign)
  const canInvite =
    hasPermission(session, PermissionCode.UserManage) &&
    Boolean(session?.tenantId)
  const rowActions = useLumoraProduct().userManagement?.rowActions ?? []
  const [query, setQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedUser, setSelectedUser] = useState<UserResponse | null>(null)
  const userListQuery: UserListQuery = {
    page: currentPage,
    pageSize,
    searchTerm: query.trim() || undefined,
  }
  const usersQuery = useListUsersQuery(userListQuery)
  const rolesQuery = useListRolesQuery(allRolesQuery, { skip: !canViewRoles })
  const users = usersQuery.data?.data ?? []
  const roles = rolesQuery.data?.data ?? []
  const isLoading = usersQuery.isLoading || rolesQuery.isLoading
  const hasError = usersQuery.isError || rolesQuery.isError
  const isRetrying = usersQuery.isFetching || rolesQuery.isFetching

  function retryRequests() {
    void usersQuery.refetch()
    if (canViewRoles) void rolesQuery.refetch()
  }

  return (
    <>
      {isLoading ? <LoadingState message={t("users.loading")} /> : null}
      {hasError ? (
        <ErrorState
          isRetrying={isRetrying}
          message={getApiErrorMessage(
            usersQuery.error ?? rolesQuery.error,
            t("users.loadFailed")
          )}
          onRetry={retryRequests}
          retryLabel={t("users.retry")}
        />
      ) : null}

      {!isLoading && !hasError ? (
        <section className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="flex flex-col gap-3 border-b border-border/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-sm font-medium text-foreground">
              <span className="tabular-nums">
                {usersQuery.data?.totalItems ?? 0}
              </span>{" "}
              <span className="text-muted-foreground">{t("common.users")}</span>
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-[260px]">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  aria-label={t("common.search")}
                  className="h-9 pl-9 text-sm"
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setCurrentPage(1)
                  }}
                  placeholder={t("common.search")}
                  type="search"
                  value={query}
                />
              </div>
              {canInvite ? <InviteUserDialog /> : null}
            </div>
          </div>

          <Table
            aria-busy={usersQuery.isFetching}
            className={`transition-opacity duration-150 ${usersQuery.isFetching ? "opacity-60" : ""}`}
          >
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-4 sm:pl-5">
                  {t("users.name")}
                </TableHead>
                <TableHead className="hidden sm:table-cell">
                  {t("lifecycle.status")}
                </TableHead>
                <TableHead className="hidden sm:table-cell">
                  {t("users.roles")}
                </TableHead>
                <TableHead className="w-24 pr-4 text-right sm:pr-5">
                  <span className="sr-only">{t("users.actions")}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => {
                const status = memberStatus(user)
                const statusBadge = (
                  <Badge variant={status.variant}>{t(status.label)}</Badge>
                )
                const roleSummary = (
                  <UserRoleSummary
                    canViewRoles={canViewRoles}
                    loadingLabel={t("users.loadingRoles")}
                    noRolesLabel={t("users.noRoles")}
                    roles={roles}
                    unavailableLabel={t("users.rolesUnavailable")}
                    user={user}
                  />
                )
                return (
                  <TableRow key={user.id}>
                    <TableCell className="w-full max-w-0 py-3 pl-4 sm:w-auto sm:max-w-none sm:min-w-[240px] sm:pl-5">
                      <PersonIdentity
                        avatarUrl={
                          "avatarUrl" in user
                            ? (user.avatarUrl as string | null | undefined)
                            : null
                        }
                        email={user.email}
                        name={userDisplayName(user)}
                        userId={user.id}
                      />
                      {/* On a phone the status and roles sit under the name instead of in columns that scroll away. */}
                      <div className="mt-2 flex flex-wrap items-center gap-1.5 sm:hidden">
                        {statusBadge}
                        {roleSummary}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {statusBadge}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {roleSummary}
                    </TableCell>
                    <TableCell className="pr-4 text-right sm:pr-5">
                      <div className="flex items-center justify-end gap-0.5">
                        {rowActions.map(({ id, Action }) => (
                          <Action
                            isActive={user.isActive}
                            key={id}
                            name={userDisplayName(user)}
                            userId={user.id}
                          />
                        ))}
                        <UserRowActions
                          name={userDisplayName(user)}
                          onManageRoles={
                            canViewRoles && canAssignRoles
                              ? () => setSelectedUser(user)
                              : undefined
                          }
                          user={user}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
              {users.length === 0 ? (
                <TableRow>
                  <TableCell
                    className="py-10 text-center text-sm text-muted-foreground"
                    colSpan={4}
                  >
                    {t("users.empty")}
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>

          <TablePagination
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onPageSizeChange={(value) => {
              setPageSize(value)
              setCurrentPage(1)
            }}
            pageSize={pageSize}
            totalItems={usersQuery.data?.totalItems ?? 0}
          />
        </section>
      ) : null}

      {selectedUser ? (
        <UserRoleAssignmentDialog
          key={selectedUser.id}
          onOpenChange={(open) => {
            if (!open) setSelectedUser(null)
          }}
          open={Boolean(selectedUser)}
          roles={roles}
          user={selectedUser}
        />
      ) : null}
    </>
  )
}
