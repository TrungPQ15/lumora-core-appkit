"use client"

import { useMemo, useState, type ReactNode, type SubmitEvent } from "react"
import {
  AlertCircle,
  ChevronDown,
  Lock,
  Minus,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react"
import {
  Badge,
  Button,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Skeleton,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  useDeleteRoleMutation,
  useCreateRoleMutation,
  useListPermissionsQuery,
  useListRolesQuery,
  useSetRolePermissionsMutation,
  useUpdateRoleMutation,
} from "@trungpq15/lumora-core-web/features/accessControl/api/accessControlApi"
import type {
  PermissionGroupResponse,
  RoleResponse,
} from "@trungpq15/lumora-core-web/features/accessControl/model/accessControlContracts"
import { allRolesQuery } from "@trungpq15/lumora-core-web/features/accessControl/model/accessControlContracts"
import { permissionLabel } from "@trungpq15/lumora-core-web/features/accessControl/model/permissionHelpers"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { RoleLifecycleAction } from "./roleLifecycleAction"

type DataStateProps = Readonly<{
  message: string
  retryLabel: string
  onRetry: () => void
  isRetrying: boolean
}>

function DataState({
  message,
  retryLabel,
  onRetry,
  isRetrying,
}: DataStateProps) {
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
      className="grid gap-4 xl:grid-cols-[minmax(260px,.6fr)_minmax(0,1.6fr)]"
      role="status"
    >
      <span className="sr-only">{message}</span>
      {[3, 6].map((rows, panel) => (
        <div
          aria-hidden="true"
          className="space-y-3 rounded-lg border border-border bg-card p-4 sm:p-5"
          key={panel}
        >
          <Skeleton className="h-4 w-32" />
          {Array.from({ length: rows }, (_, index) => (
            <Skeleton className="h-9 w-full" key={index} />
          ))}
        </div>
      ))}
    </div>
  )
}

/** Seeded roles (SuperAdmin, Member, Owner, Admin); the backend refuses to delete them. */
const builtInRoleIds: ReadonlySet<number> = new Set([1, 2, 3, 4])

// Both panels fill the viewport below the top bar (68px) and the page padding, then scroll inside.
const permissionPanelHeight = "xl:h-[calc(100svh-7.75rem)] xl:min-h-[30rem]"

function permissionGroupKey(group: PermissionGroupResponse): string {
  return (
    group.type || group.permissions.map((permission) => permission.id).join("-")
  )
}

function PermissionSelectionCheckbox({
  checked,
  indeterminate = false,
  disabled,
  label,
  onCheckedChange,
}: Readonly<{
  checked: boolean
  indeterminate?: boolean
  disabled: boolean
  label: string
  onCheckedChange: (checked: boolean) => void
}>) {
  return (
    <span className="relative inline-grid size-4 shrink-0">
      <Checkbox
        aria-label={label}
        checked={checked}
        className={
          indeterminate
            ? "data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-primary-foreground [&_[data-slot=checkbox-indicator]>svg]:hidden"
            : undefined
        }
        disabled={disabled}
        indeterminate={indeterminate}
        onCheckedChange={onCheckedChange}
      />
      {indeterminate ? (
        <Minus
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-auto size-3 text-primary-foreground"
        />
      ) : null}
    </span>
  )
}

function RoleList({
  roles,
  selectedRole,
  roleQuery,
  onRoleQueryChange,
  onSelectRole,
  headingLabel,
  searchLabel,
  noRolesLabel,
  permissionCountLabel,
  createAction,
  disabledLabel,
  builtInLabel,
  platformLabel,
}: Readonly<{
  roles: RoleResponse[]
  selectedRole: RoleResponse | undefined
  roleQuery: string
  onRoleQueryChange: (value: string) => void
  onSelectRole: (roleId: number) => void
  headingLabel: string
  searchLabel: string
  noRolesLabel: string
  permissionCountLabel: string
  createAction?: ReactNode
  disabledLabel: string
  builtInLabel: string
  platformLabel: string
}>) {
  return (
    <section
      className={`flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-card ${permissionPanelHeight}`}
    >
      <header className="shrink-0 border-b border-border/70 p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-medium text-foreground">
            {headingLabel}{" "}
            <span className="ml-1 font-normal tabular-nums text-muted-foreground">
              {roles.length}
            </span>
          </h2>
          {createAction}
        </div>
        <div className="relative mt-3">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={searchLabel}
            className="h-9 pl-9 text-sm"
            onChange={(event) => onRoleQueryChange(event.target.value)}
            placeholder={searchLabel}
            value={roleQuery}
          />
        </div>
      </header>
      <div className="min-h-0 flex-1 space-y-0.5 overflow-y-auto p-2">
        {roles.map((role) => {
          const isSelected = selectedRole?.id === role.id
          const assignedPermissionCount = role.permissions?.length ?? 0

          return (
            <Button
              aria-current={isSelected ? "true" : undefined}
              className={`h-auto w-full justify-start rounded-md px-3 py-2.5 text-left transition-colors ${isSelected ? "bg-muted text-foreground hover:bg-muted" : "text-foreground hover:bg-muted/50"}`}
              key={role.id}
              onClick={() => onSelectRole(role.id)}
              type="button"
              variant="ghost"
            >
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium">
                    {role.name}
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    {role.scope === "Platform" ? (
                      <Badge variant="outline">{platformLabel}</Badge>
                    ) : role.isBuiltIn ? (
                      <Badge variant="outline">{builtInLabel}</Badge>
                    ) : null}
                    {!role.isActive ? (
                      <Badge variant="muted">{disabledLabel}</Badge>
                    ) : null}
                  </span>
                </span>
                <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                  <span className="tabular-nums">
                    {assignedPermissionCount}
                  </span>{" "}
                  {permissionCountLabel.toLowerCase()}
                </span>
              </span>
            </Button>
          )
        })}
        {roles.length === 0 ? (
          <p className="px-3 py-8 text-center text-xs text-muted-foreground">
            {noRolesLabel}
          </p>
        ) : null}
      </div>
    </section>
  )
}

function PermissionGroups({
  groups,
  allGroups,
  selectedRole,
  permissionQuery,
  onPermissionQueryChange,
  headingLabel,
  searchLabel,
  noPermissionsLabel,
  permissionCountLabel,
  editable,
  onTogglePermissions,
  isSaving,
  readOnlyLabel,
  selectAllLabel,
  selectGroupLabel,
  roleActions,
  disabledLabel,
  heldPermissionCodes,
  notHeldLabel,
}: Readonly<{
  groups: PermissionGroupResponse[]
  allGroups: PermissionGroupResponse[]
  selectedRole: RoleResponse | undefined
  permissionQuery: string
  onPermissionQueryChange: (value: string) => void
  headingLabel: string
  searchLabel: string
  noPermissionsLabel: string
  permissionCountLabel: string
  editable: boolean
  onTogglePermissions: (
    permissionIds: readonly number[],
    checked: boolean
  ) => void
  isSaving: boolean
  readOnlyLabel: string
  selectAllLabel: string
  selectGroupLabel: string
  roleActions?: ReactNode
  disabledLabel: string
  /** Codes the caller holds: a role is given only permissions its editor has (the server refuses the rest). */
  heldPermissionCodes: ReadonlySet<string>
  notHeldLabel: string
}>) {
  const assignedPermissionIds = new Set(
    (selectedRole?.permissions ?? []).map((permission) => permission.id)
  )
  const allPermissionIds = allGroups.flatMap((group) =>
    group.permissions.map((permission) => permission.id)
  )
  const assignedCount = allPermissionIds.filter((permissionId) =>
    assignedPermissionIds.has(permissionId)
  ).length
  const allSelected =
    allPermissionIds.length > 0 && assignedCount === allPermissionIds.length
  const partiallySelected = assignedCount > 0 && !allSelected
  const groupsByKey = new Map(
    allGroups.map((group) => [permissionGroupKey(group), group])
  )

  return (
    <section
      className={`flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-card ${permissionPanelHeight}`}
    >
      <header className="flex shrink-0 flex-col gap-3 border-b border-border/70 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-semibold text-foreground">
              {selectedRole?.name ?? headingLabel}
            </h2>
            {selectedRole && !selectedRole.isActive ? (
              <Badge variant="muted">{disabledLabel}</Badge>
            ) : null}
            {!editable ? (
              <Badge variant="outline">{readOnlyLabel}</Badge>
            ) : null}
          </div>
          {selectedRole?.description ? (
            <p className="mt-1 max-w-xl text-sm leading-5 text-muted-foreground">
              {selectedRole.description}
            </p>
          ) : null}
          <p className="mt-1.5 text-xs text-muted-foreground">
            <span className="tabular-nums">
              {assignedCount}/{allPermissionIds.length}
            </span>{" "}
            {permissionCountLabel.toLowerCase()}
          </p>
        </div>
        {roleActions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {roleActions}
          </div>
        ) : null}
      </header>

      <div className="flex shrink-0 flex-col gap-3 border-b border-border/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <label className="flex items-center gap-2.5">
          <PermissionSelectionCheckbox
            checked={allSelected}
            disabled={!editable || isSaving || allPermissionIds.length === 0}
            indeterminate={partiallySelected}
            label={selectAllLabel}
            onCheckedChange={(checked) =>
              onTogglePermissions(allPermissionIds, checked)
            }
          />
          <span className="text-sm text-foreground">{selectAllLabel}</span>
        </label>
        <div className="relative w-full sm:w-[260px]">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={searchLabel}
            className="h-9 pl-9 text-sm"
            onChange={(event) => onPermissionQueryChange(event.target.value)}
            placeholder={searchLabel}
            value={permissionQuery}
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {groups.length > 0 ? (
          <div className="space-y-2.5 p-4 sm:p-5">
            {groups.map((group) => {
              const groupKey = permissionGroupKey(group)
              const sourceGroup = groupsByKey.get(groupKey) ?? group
              const groupAssignedCount = sourceGroup.permissions.filter(
                (permission) => assignedPermissionIds.has(permission.id)
              ).length
              const groupSelected =
                sourceGroup.permissions.length > 0 &&
                groupAssignedCount === sourceGroup.permissions.length
              const groupPartiallySelected =
                groupAssignedCount > 0 && !groupSelected
              const sourcePermissionIds = sourceGroup.permissions.map(
                (permission) => permission.id
              )

              return (
                <Collapsible
                  className="overflow-hidden rounded-md border border-border/70"
                  defaultOpen
                  key={groupKey}
                >
                  <section>
                    <header className="flex min-h-11 items-center gap-2.5 bg-muted/40 px-3.5">
                      <PermissionSelectionCheckbox
                        checked={groupSelected}
                        disabled={
                          !editable ||
                          isSaving ||
                          sourcePermissionIds.length === 0
                        }
                        indeterminate={groupPartiallySelected}
                        label={`${selectGroupLabel}: ${group.type}`}
                        onCheckedChange={(checked) =>
                          onTogglePermissions(sourcePermissionIds, checked)
                        }
                      />
                      <CollapsibleTrigger
                        className="group flex min-h-11 min-w-0 flex-1 items-center justify-between gap-3 rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        type="button"
                      >
                        <span className="min-w-0 text-sm font-medium text-foreground">
                          {group.type || readOnlyLabel}
                          <span className="ml-2 text-xs font-normal tabular-nums text-muted-foreground">
                            {groupAssignedCount}/{sourcePermissionIds.length}
                          </span>
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-aria-expanded:rotate-180"
                        />
                      </CollapsibleTrigger>
                    </header>
                    <CollapsibleContent>
                      <div className="grid gap-x-2 p-1.5 sm:grid-cols-2 2xl:grid-cols-3">
                        {group.permissions.map((permission) => {
                          const isAssigned = assignedPermissionIds.has(
                            permission.id
                          )
                          // Removing is always possible on an editable role; adding needs the permission itself.
                          const grantable =
                            isAssigned ||
                            heldPermissionCodes.has(permission.code)

                          return (
                            <label
                              className={`flex min-h-9 items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors ${grantable ? "cursor-pointer hover:bg-muted/50" : "cursor-not-allowed"}`}
                              key={permission.id}
                              title={
                                grantable
                                  ? permission.code
                                  : `${permission.code}: ${notHeldLabel}`
                              }
                            >
                              <Checkbox
                                aria-label={`${permission.code}: ${group.type}`}
                                checked={isAssigned}
                                disabled={!editable || isSaving || !grantable}
                                onCheckedChange={(checked) =>
                                  onTogglePermissions([permission.id], checked)
                                }
                              />
                              <span
                                className={`min-w-0 text-sm ${isAssigned ? "text-foreground" : "text-muted-foreground"} ${grantable ? "" : "opacity-60"}`}
                              >
                                {permissionLabel(permission.code)}
                              </span>
                              {editable && !grantable ? (
                                <Lock
                                  aria-label={notHeldLabel}
                                  className="ml-auto size-3 shrink-0 text-muted-foreground"
                                  role="img"
                                />
                              ) : null}
                            </label>
                          )
                        })}
                      </div>
                    </CollapsibleContent>
                  </section>
                </Collapsible>
              )
            })}
          </div>
        ) : (
          <div className="grid min-h-52 place-items-center px-6 py-10 text-center text-sm text-muted-foreground">
            {noPermissionsLabel}
          </div>
        )}
      </div>
    </section>
  )
}

export function PermissionsPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  const canCreateRole = hasPermission(session, PermissionCode.RoleCreate)
  const canUpdateRole = hasPermission(session, PermissionCode.RoleUpdate)
  const canDeleteRole = hasPermission(session, PermissionCode.RoleDelete)
  const canAssignRole = hasPermission(session, PermissionCode.RoleAssign)
  const canManagePlatformRoles = hasPermission(
    session,
    PermissionCode.RoleManagePlatformRoles
  )
  const [platformRole, setPlatformRole] = useState(false)
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null)
  const [roleQuery, setRoleQuery] = useState("")
  const [permissionQuery, setPermissionQuery] = useState("")
  const [roleDialogOpen, setRoleDialogOpen] = useState(false)
  const [editingRoleId, setEditingRoleId] = useState<number | null>(null)
  const [roleName, setRoleName] = useState("")
  const [roleDescription, setRoleDescription] = useState("")
  const [deleteTarget, setDeleteTarget] = useState<RoleResponse | null>(null)
  const [deleteError, setDeleteError] = useState("")
  const rolesQuery = useListRolesQuery(allRolesQuery)
  const permissionsQuery = useListPermissionsQuery()
  const [createRole, createRoleState] = useCreateRoleMutation()
  const [updateRole, updateRoleState] = useUpdateRoleMutation()
  const [deleteRole, deleteState] = useDeleteRoleMutation()
  const [setRolePermissions, setRolePermissionsState] =
    useSetRolePermissionsMutation()

  const roles = useMemo(
    () => rolesQuery.data?.data ?? [],
    [rolesQuery.data?.data]
  )
  const heldPermissionCodes = useMemo(
    () => new Set(session?.permissions ?? []),
    [session?.permissions]
  )
  const permissionGroups = useMemo(
    () => permissionsQuery.data ?? [],
    [permissionsQuery.data]
  )
  const selectedRole =
    roles.find((role) => role.id === selectedRoleId) ?? roles[0]
  const filteredRoles = useMemo(() => {
    const query = roleQuery.trim().toLowerCase()
    if (!query) return roles
    return roles.filter((role) =>
      `${role.name} ${role.description}`.toLowerCase().includes(query)
    )
  }, [roleQuery, roles])
  // A role takes only permissions of its own scope: platform roles platform permissions, tenant roles tenant ones.
  const roleScope = selectedRole?.scope ?? "Tenant"
  const scopedPermissionGroups = useMemo(
    () =>
      permissionGroups
        .map((group) => ({
          ...group,
          permissions: group.permissions.filter(
            (permission) => permission.scope === roleScope
          ),
        }))
        .filter((group) => group.permissions.length > 0),
    [permissionGroups, roleScope]
  )
  const roleEditable = Boolean(selectedRole?.isEditable)
  const filteredPermissionGroups = useMemo(() => {
    const query = permissionQuery.trim().toLowerCase()

    return scopedPermissionGroups
      .map((group) => ({
        ...group,
        // A search that names the group shows all of it, so the list matches the group's count.
        permissions:
          !query || group.type.toLowerCase().includes(query)
            ? group.permissions
            : group.permissions.filter((permission) =>
                permission.code.toLowerCase().includes(query)
              ),
      }))
      .filter((group) => group.permissions.length > 0)
  }, [scopedPermissionGroups, permissionQuery])
  const hasError = rolesQuery.isError || permissionsQuery.isError
  const isLoading = rolesQuery.isLoading || permissionsQuery.isLoading
  const isRetrying = rolesQuery.isFetching || permissionsQuery.isFetching

  function retryRequests() {
    void rolesQuery.refetch()
    void permissionsQuery.refetch()
  }

  function openCreateRole() {
    if (!canCreateRole) return
    setEditingRoleId(null)
    setRoleName("")
    setRoleDescription("")
    setPlatformRole(false)
    setRoleDialogOpen(true)
  }

  function openEditRole(role: RoleResponse) {
    if (!canUpdateRole || !role.isEditable) return
    setEditingRoleId(role.id)
    setRoleName(role.name)
    setRoleDescription(role.description)
    setRoleDialogOpen(true)
  }

  async function saveRole(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      if (editingRoleId === null) {
        await createRole({
          name: roleName,
          description: roleDescription || null,
          permissionIds: [],
          scope: platformRole ? "Platform" : "Tenant",
        }).unwrap()
      } else {
        await updateRole({
          roleId: editingRoleId,
          name: roleName,
          description: roleDescription || null,
        }).unwrap()
      }
      setRoleDialogOpen(false)
      notify.success(t("permissions.saved"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("permissions.saveFailed")))
    }
  }

  async function removeRole(role: RoleResponse) {
    if (!canDeleteRole) return
    try {
      await deleteRole(role.id).unwrap()
      setDeleteTarget(null)
      setSelectedRoleId(null)
      notify.success(t("permissions.deleted"))
    } catch (error: unknown) {
      setDeleteError(getApiErrorMessage(error, t("permissions.deleteFailed")))
    }
  }

  async function togglePermissions(
    requestedPermissionIds: readonly number[],
    enabled: boolean
  ) {
    if (
      !selectedRole ||
      !canAssignRole ||
      !selectedRole.isEditable ||
      requestedPermissionIds.length === 0
    )
      return
    const currentIds = new Set(
      (selectedRole.permissions ?? []).map((permission) => permission.id)
    )
    const permissionIds = new Set(currentIds)
    const codes = new Map(
      permissionGroups.flatMap((group) =>
        group.permissions.map((permission) => [permission.id, permission.code])
      )
    )
    for (const permissionId of requestedPermissionIds) {
      // "Select all" and group boxes add only what the caller holds; the server refuses the rest.
      const code = codes.get(permissionId)
      if (enabled && code !== undefined && heldPermissionCodes.has(code))
        permissionIds.add(permissionId)
      else if (!enabled) permissionIds.delete(permissionId)
    }
    if (
      permissionIds.size === currentIds.size &&
      [...permissionIds].every((permissionId) => currentIds.has(permissionId))
    )
      return

    try {
      await setRolePermissions({
        roleId: selectedRole.id,
        permissionIds: [...permissionIds],
      }).unwrap()
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("permissions.saveFailed")))
    }
  }

  return (
    <>
      <PageHeading
        description={t("permissions.subtitle")}
        title={t("permissions.title")}
      />

      {isLoading ? <LoadingState message={t("permissions.loading")} /> : null}
      {hasError ? (
        <DataState
          isRetrying={isRetrying}
          message={getApiErrorMessage(
            rolesQuery.error ?? permissionsQuery.error,
            t("permissions.loadFailed")
          )}
          onRetry={retryRequests}
          retryLabel={t("permissions.retry")}
        />
      ) : null}

      {!isLoading && !hasError ? (
        <div className="grid items-stretch gap-4 xl:grid-cols-[minmax(260px,.6fr)_minmax(0,1.6fr)]">
          <RoleList
            createAction={
              canCreateRole ? (
                <Button
                  onClick={openCreateRole}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  <Plus aria-hidden="true" />
                  {t("permissions.add")}
                </Button>
              ) : undefined
            }
            builtInLabel={t("permissions.builtIn")}
            disabledLabel={t("common.disabled")}
            headingLabel={t("permissions.rolesSummary")}
            platformLabel={t("permissions.platform")}
            noRolesLabel={t("permissions.noRoles")}
            onRoleQueryChange={setRoleQuery}
            onSelectRole={setSelectedRoleId}
            permissionCountLabel={t("permissions.permissionCount")}
            roleQuery={roleQuery}
            roles={filteredRoles}
            searchLabel={t("permissions.searchRole")}
            selectedRole={selectedRole}
          />
          <PermissionGroups
            allGroups={scopedPermissionGroups}
            disabledLabel={t("common.disabled")}
            editable={roleEditable && canAssignRole}
            groups={filteredPermissionGroups}
            headingLabel={t("permissions.permissionSummary")}
            heldPermissionCodes={heldPermissionCodes}
            notHeldLabel={t("permissions.notHeld")}
            isSaving={setRolePermissionsState.isLoading}
            noPermissionsLabel={t("permissions.noPermissions")}
            onPermissionQueryChange={setPermissionQuery}
            onTogglePermissions={togglePermissions}
            permissionCountLabel={t("permissions.permissionCount")}
            permissionQuery={permissionQuery}
            readOnlyLabel={t(
              selectedRole &&
                !roleEditable &&
                (selectedRole.isBuiltIn || selectedRole.scope === "Platform")
                ? "permissions.sharedReadOnly"
                : "permissions.readOnly"
            )}
            roleActions={
              selectedRole ? (
                <>
                  {roleEditable ? (
                    <RoleLifecycleAction role={selectedRole} />
                  ) : null}
                  {canUpdateRole && roleEditable ? (
                    <Button
                      aria-label={`${t("common.edit")}: ${selectedRole.name}`}
                      onClick={() => openEditRole(selectedRole)}
                      size="sm"
                      type="button"
                      variant="outline"
                    >
                      <Pencil aria-hidden="true" />
                      {t("common.edit")}
                    </Button>
                  ) : null}
                  {canDeleteRole &&
                  roleEditable &&
                  !builtInRoleIds.has(selectedRole.id) ? (
                    <Button
                      aria-label={`${t("common.delete")}: ${selectedRole.name}`}
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => {
                        setDeleteError("")
                        setDeleteTarget(selectedRole)
                      }}
                      size="icon-sm"
                      title={t("common.delete")}
                      type="button"
                      variant="ghost"
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  ) : null}
                </>
              ) : undefined
            }
            searchLabel={t("permissions.searchPermissions")}
            selectAllLabel={t("permissions.selectAll")}
            selectGroupLabel={t("permissions.selectGroup")}
            selectedRole={selectedRole}
          />
        </div>
      ) : null}

      <Dialog
        onOpenChange={(open) => {
          if (!open && !deleteState.isLoading) setDeleteTarget(null)
        }}
        open={deleteTarget !== null}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {t("common.delete")}: {deleteTarget?.name}
            </DialogTitle>
            <DialogDescription>
              {t("permissions.deleteConfirm").replace(
                "{role}",
                deleteTarget?.name ?? ""
              )}
            </DialogDescription>
          </DialogHeader>
          {deleteError ? (
            <p className="text-sm text-destructive" role="alert">
              {deleteError}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={deleteState.isLoading}
              onClick={() => setDeleteTarget(null)}
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={deleteState.isLoading}
              onClick={() => {
                if (deleteTarget) void removeRole(deleteTarget)
              }}
              variant="destructive"
            >
              {t("common.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog onOpenChange={setRoleDialogOpen} open={roleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {t(
                editingRoleId === null
                  ? "permissions.newTitle"
                  : "permissions.editTitle"
              )}
            </DialogTitle>
            <DialogDescription>{t("permissions.subtitle")}</DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={saveRole}>
            <div className="space-y-1.5">
              <Label htmlFor="role-name">
                {t("permissions.permissionName")}
              </Label>
              <Input
                id="role-name"
                onChange={(event) => setRoleName(event.target.value)}
                required
                value={roleName}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="role-description">
                {t("common.description")}
              </Label>
              <Textarea
                id="role-description"
                onChange={(event) => setRoleDescription(event.target.value)}
                value={roleDescription}
              />
            </div>
            {/* New roles belong to the current tenant; platform roles (whole account) only for those who manage them. */}
            {editingRoleId === null && canManagePlatformRoles ? (
              <label className="flex items-start gap-3 rounded-md border border-border px-3 py-3">
                <Checkbox
                  checked={platformRole}
                  onCheckedChange={(checked) =>
                    setPlatformRole(checked === true)
                  }
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-foreground">
                    {t("permissions.platformRole")}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                    {t("permissions.platformRoleHelp")}
                  </span>
                </span>
              </label>
            ) : null}
            <DialogFooter>
              <Button
                onClick={() => setRoleDialogOpen(false)}
                type="button"
                variant="outline"
              >
                {t("common.cancel")}
              </Button>
              {(editingRoleId === null ? canCreateRole : canUpdateRole) ? (
                <Button
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={
                    createRoleState.isLoading || updateRoleState.isLoading
                  }
                  type="submit"
                >
                  {editingRoleId === null
                    ? t("permissions.add")
                    : t("common.save")}
                </Button>
              ) : null}
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
