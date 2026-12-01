"use client"

import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import {
  DepartmentIdentity,
  PeoplePicker,
  departmentOption,
  personOption,
  type PeoplePickerOption,
} from "@trungpq15/lumora-core-web/features/people/components/peoplePicker"
import { useDeferredValue, useState } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import { Crown, LogOut, RefreshCw, Trash2, UserPlus } from "lucide-react"
import {
  Button,
  Checkbox,
  Label,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useAddAgentDepartmentMutation,
  useAddAgentMemberMutation,
  useListAgentDepartmentCandidatesQuery,
  useListAgentDepartmentsQuery,
  useListAgentMemberCandidatesQuery,
  useListAgentMembersQuery,
  useRemoveAgentDepartmentMutation,
  useRemoveAgentMemberMutation,
  useUpdateAgentDepartmentRoleMutation,
  useUpdateAgentMemberRoleMutation,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import {
  AgentMemberRole,
  type AgentListItemResponse,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentContracts"
import {
  AgentPermission,
  type AgentDepartmentGrantResponse,
  type AgentMemberResponse,
} from "@trungpq15/lumora-ai-sdk"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

export const agentMemberRoleLabels: Record<AgentMemberRole, MessageKey> = {
  [AgentMemberRole.Use]: "agents.inviteRole.use",
  [AgentMemberRole.Manage]: "agents.inviteRole.manage",
  [AgentMemberRole.Owner]: "agents.inviteRole.owner",
}

// 2026-11-27: each agent permission is its own checkbox column, as on an ontology share.
const permissionColumns: readonly (readonly [AgentPermission, MessageKey])[] = [
  [AgentPermission.Use, "agents.permission.use"],
  [AgentPermission.Manage, "agents.permission.manage"],
  [AgentPermission.Publish, "agents.permission.publish"],
  [AgentPermission.Delete, "agents.permission.delete"],
  [AgentPermission.Share, "agents.permission.share"],
]

type AgentMembersPanelProps = Readonly<{
  agent: AgentListItemResponse
  canManageMembers: boolean
  onLeft: () => void
}>

// One row of the access table: a department or a person.
type AccessRow =
  | Readonly<{
      kind: "department"
      key: string
      department: AgentDepartmentGrantResponse
    }>
  | Readonly<{ kind: "person"; key: string; member: AgentMemberResponse }>

/**
 * Who can use the agent (2026-11-20): one search box picks several people and departments at once, with one role. A
 * department's direct members get its role (people who join later too); a personal invitation can raise it.
 * 2026-11-27: the same look as ontology sharing: the picker on one line, then one table of departments and people.
 */
export function AgentMembersPanel({
  agent,
  canManageMembers,
  onLeft,
}: AgentMembersPanelProps) {
  const { t } = useLocale()
  const session = useAuthSession()
  const [search, setSearch] = useState("")
  const deferredSearch = useDeferredValue(search.trim())
  const [selected, setSelected] = useState<PeoplePickerOption[]>([])
  const [inviting, setInviting] = useState(false)
  const membersQuery = useListAgentMembersQuery(agent.id)
  const departmentsQuery = useListAgentDepartmentsQuery(agent.id)
  const candidateArgs = canManageMembers
    ? { agentId: agent.id, search: deferredSearch || undefined }
    : skipToken
  const candidatesQuery = useListAgentMemberCandidatesQuery(candidateArgs)
  const departmentCandidatesQuery =
    useListAgentDepartmentCandidatesQuery(candidateArgs)
  const [addMember] = useAddAgentMemberMutation()
  const [addDepartment] = useAddAgentDepartmentMutation()
  const [updateRole, updateState] = useUpdateAgentMemberRoleMutation()
  const [updateDepartmentRole, updateDepartmentState] =
    useUpdateAgentDepartmentRoleMutation()
  const [removeMember, removeState] = useRemoveAgentMemberMutation()
  const [removeDepartment, removeDepartmentState] =
    useRemoveAgentDepartmentMutation()
  const isSaving =
    inviting ||
    updateState.isLoading ||
    removeState.isLoading ||
    updateDepartmentState.isLoading ||
    removeDepartmentState.isLoading
  const memberCount = (count: number) =>
    t("agents.members.departmentCount").replace("{count}", String(count))
  const options: PeoplePickerOption[] = [
    ...(departmentCandidatesQuery.data ?? []).map((department) =>
      departmentOption(department, memberCount(department.memberCount))
    ),
    ...(candidatesQuery.data ?? []).map((candidate) => personOption(candidate)),
  ]
  const departments = departmentsQuery.data ?? []
  // The owner first, then departments, then people.
  const members = [...(membersQuery.data ?? [])].sort(
    (a, b) => Number(b.isCreator) - Number(a.isCreator)
  )
  const rows: AccessRow[] = [
    ...members
      .filter((member) => member.isCreator)
      .map((member) => ({
        kind: "person" as const,
        key: `p:${member.userId}`,
        member,
      })),
    ...departments.map((department) => ({
      kind: "department" as const,
      key: `d:${department.departmentId}`,
      department,
    })),
    ...members
      .filter((member) => !member.isCreator)
      .map((member) => ({
        kind: "person" as const,
        key: `p:${member.userId}`,
        member,
      })),
  ]
  const rowPages = useClientPagination(rows)

  async function run(action: () => Promise<unknown>, success: MessageKey) {
    try {
      await action()
      notify.success(t(success))
      return true
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("agents.memberActionFailed")))
      return false
    }
  }

  // Invites every chosen person and department with the chosen role; those that fail stay selected.
  async function invite() {
    if (selected.length === 0) return
    setInviting(true)
    const failed: PeoplePickerOption[] = []
    let lastError: unknown = null
    for (const option of selected) {
      try {
        if (option.kind === "department")
          await addDepartment({
            agentId: agent.id,
            departmentId: option.id,
            permissions: [AgentPermission.Use],
          }).unwrap()
        else
          await addMember({
            agentId: agent.id,
            userId: option.id,
            permissions: [AgentPermission.Use],
          }).unwrap()
      } catch (error: unknown) {
        failed.push(option)
        lastError = error
      }
    }
    setInviting(false)
    const invited = selected.length - failed.length
    if (invited > 0)
      notify.success(
        t("agents.members.invited").replace("{count}", String(invited))
      )
    if (lastError)
      notify.error(
        getApiErrorMessage(lastError, t("agents.memberActionFailed"))
      )
    setSelected(failed)
    setSearch("")
  }

  async function remove(userId: string) {
    const isSelf = userId === session?.id
    if (
      (await run(
        () => removeMember({ agentId: agent.id, userId }).unwrap(),
        "agents.memberRemoved"
      )) &&
      isSelf
    )
      onLeft()
  }

  // What the caller may give: their own agent permissions (all of them for agent administrators).
  const grantable = new Set(
    agent.access?.grantable ?? agent.access?.permissions ?? []
  )
  const permissionCells = (
    granted: readonly string[],
    name: string,
    editable: boolean,
    save: (permissions: AgentPermission[]) => void
  ) =>
    permissionColumns.map(([permission, label]) => {
      const has = granted.includes(permission)
      // Use comes with every share; a permission the caller lacks cannot be given.
      const locked =
        !editable ||
        permission === AgentPermission.Use ||
        (!has && !grantable.has(permission))
      const current = permissionColumns
        .map(([value]) => value)
        .filter((value) => granted.includes(value))
      return (
        <TableCell className="px-2 py-2.5 text-center" key={permission}>
          <Checkbox
            aria-label={`${t(label)}: ${name}`}
            checked={has}
            disabled={isSaving || locked}
            onCheckedChange={(checked) =>
              save(
                checked === true
                  ? [...current, permission]
                  : current.filter((item) => item !== permission)
              )
            }
          />
        </TableCell>
      )
    })

  const removeButton = (label: string, onClick: () => void, leave = false) => (
    <Button
      aria-label={label}
      disabled={isSaving}
      onClick={onClick}
      size="icon-sm"
      type="button"
      variant="ghost"
    >
      {leave ? <LogOut aria-hidden="true" /> : <Trash2 aria-hidden="true" />}
    </Button>
  )

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {t(
          canManageMembers
            ? "agents.members.inviteHint"
            : "agents.membersReadOnly"
        )}
      </p>

      {canManageMembers ? (
        <div className="space-y-1.5">
          <Label htmlFor="agent-invite-search">
            {t("agents.members.whom")}
          </Label>
          <div className="flex flex-col gap-2 lg:flex-row lg:items-start">
            <PeoplePicker
              className="flex-1"
              emptyLabel={
                candidatesQuery.isFetching ||
                departmentCandidatesQuery.isFetching
                  ? t("common.loading")
                  : t("agents.noCandidates")
              }
              id="agent-invite-search"
              onSearchChange={setSearch}
              onSelectedChange={setSelected}
              options={options}
              placeholder={t("agents.members.whomPlaceholder")}
              search={search}
              selected={selected}
            />
            <Button
              className="h-10 shrink-0"
              disabled={selected.length === 0 || isSaving}
              onClick={() => {
                void invite()
              }}
              type="button"
            >
              {inviting ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : (
                <UserPlus aria-hidden="true" />
              )}
              {selected.length > 1
                ? t("agents.members.inviteCount").replace(
                    "{count}",
                    String(selected.length)
                  )
                : t("agents.inviteMember")}
            </Button>
          </div>
          <p className="text-xs leading-5 text-muted-foreground">
            {t("agents.members.departmentHint")}
          </p>
          {candidatesQuery.isError ? (
            <p className="text-xs text-destructive" role="alert">
              {getApiErrorMessage(
                candidatesQuery.error,
                t("agents.membersLoadFailed")
              )}
            </p>
          ) : null}
        </div>
      ) : null}

      {membersQuery.isLoading ? (
        <div
          className="flex items-center gap-2 text-xs text-muted-foreground"
          role="status"
        >
          <RefreshCw aria-hidden="true" className="size-3.5 animate-spin" />
          {t("common.loading")}
        </div>
      ) : null}
      {membersQuery.isError ? (
        <p className="text-xs text-destructive" role="alert">
          {getApiErrorMessage(
            membersQuery.error,
            t("agents.membersLoadFailed")
          )}
        </p>
      ) : null}
      {membersQuery.data ? (
        <div className="overflow-hidden rounded-md border border-border">
          <Table aria-label={t("agents.members")}>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">
                  {t("agents.members.whoColumn")}
                </TableHead>
                {permissionColumns.map(([permission, label]) => (
                  <TableHead className="px-2 text-center" key={permission}>
                    {t(label)}
                  </TableHead>
                ))}
                <TableHead className="w-12 pr-4">
                  <span className="sr-only">{t("users.actions")}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rowPages.pageItems.map((row) => {
                if (row.kind === "department") {
                  const { department } = row
                  return (
                    <TableRow key={row.key}>
                      <TableCell className="py-2.5 pl-4">
                        <DepartmentIdentity
                          detail={memberCount(department.memberCount)}
                          name={department.name}
                        />
                      </TableCell>
                      {permissionCells(
                        department.permissions ?? [],
                        department.name,
                        canManageMembers,
                        (permissions) =>
                          void run(
                            () =>
                              updateDepartmentRole({
                                agentId: agent.id,
                                departmentId: department.departmentId,
                                permissions,
                              }).unwrap(),
                            "agents.memberRoleChanged"
                          )
                      )}
                      <TableCell className="py-2.5 pr-4 text-right">
                        {canManageMembers
                          ? removeButton(
                              `${t("agents.removeMember")}: ${department.name}`,
                              () => {
                                void run(
                                  () =>
                                    removeDepartment({
                                      agentId: agent.id,
                                      departmentId: department.departmentId,
                                    }).unwrap(),
                                  "agents.memberRemoved"
                                )
                              }
                            )
                          : null}
                      </TableCell>
                    </TableRow>
                  )
                }
                const { member } = row
                const isSelf = member.userId === session?.id
                const name = member.fullName ?? member.email
                return (
                  <TableRow key={row.key}>
                    <TableCell className="py-2.5 pl-4">
                      <span className="flex min-w-0 items-center gap-2">
                        <PersonIdentity
                          className="min-w-0"
                          email={member.email}
                          name={name}
                          size="sm"
                          userId={member.userId}
                        />
                        {member.isCreator ? (
                          <Crown
                            aria-label={t("agents.owner")}
                            className="size-3.5 shrink-0 text-warning"
                          />
                        ) : null}
                      </span>
                    </TableCell>
                    {permissionCells(
                      member.isCreator
                        ? permissionColumns.map(([value]) => value)
                        : (member.permissions ?? []),
                      name,
                      canManageMembers && !member.isCreator && !isSelf,
                      (permissions) =>
                        void run(
                          () =>
                            updateRole({
                              agentId: agent.id,
                              userId: member.userId,
                              permissions,
                            }).unwrap(),
                          "agents.memberRoleChanged"
                        )
                    )}
                    <TableCell className="py-2.5 pr-4 text-right">
                      {!member.isCreator && (canManageMembers || isSelf)
                        ? removeButton(
                            `${t(isSelf ? "agents.leaveAgent" : "agents.removeMember")}: ${name}`,
                            () => {
                              void remove(member.userId)
                            },
                            isSelf
                          )
                        : null}
                    </TableCell>
                  </TableRow>
                )
              })}
              {rows.length <= 1 ? (
                <TableRow>
                  <TableCell
                    className="px-4 py-3 text-xs text-muted-foreground"
                    colSpan={permissionColumns.length + 2}
                  >
                    {t("agents.noMembers")}
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
          <p className="border-t border-border/70 px-4 py-2.5 text-xs leading-5 text-muted-foreground">
            {t("agents.permission.hint")}
          </p>
          <TablePagination
            currentPage={rowPages.page}
            onPageChange={rowPages.setPage}
            onPageSizeChange={rowPages.setPageSize}
            pageSize={rowPages.pageSize}
            totalItems={rowPages.totalItems}
          />
        </div>
      ) : null}
    </div>
  )
}
