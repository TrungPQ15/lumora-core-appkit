"use client"

import { skipToken } from "@reduxjs/toolkit/query"
import { useDeferredValue, useState } from "react"
import {
  MoreHorizontal,
  RefreshCw,
  Search,
  Star,
  Trash2,
  UserCheck,
  UserPlus,
  UserX,
} from "lucide-react"
import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import {
  PeoplePicker,
  personOption,
  type PeoplePickerOption,
} from "@trungpq15/lumora-core-web/features/people/components/peoplePicker"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import {
  useAddTenantMemberMutation,
  useListTenantMemberCandidatesQuery,
  useListTenantMembershipsQuery,
  useListTenantMembersQuery,
  useRemoveTenantMemberMutation,
  useUpdateTenantMemberMutation,
} from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"
import {
  TenantUserStatus,
  type TenantManagementMemberResponse,
} from "@trungpq15/lumora-core-web/features/tenantManagement/model/tenantContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type TenantMembersPanelProps = Readonly<{
  tenantId: string
  canManage: boolean
  onChanged: () => void
}>

export function TenantMembersPanel({
  tenantId,
  canManage,
  onChanged,
}: TenantMembersPanelProps) {
  const { t } = useLocale()
  const session = useAuthSession()
  const canViewMemberships = hasPermission(session, PermissionCode.SettingsView)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [searchTerm, setSearchTerm] = useState("")
  const [pickSearch, setPickSearch] = useState("")
  const deferredPickSearch = useDeferredValue(pickSearch.trim())
  const [selected, setSelected] = useState<PeoplePickerOption[]>([])
  const [adding, setAdding] = useState(false)
  const candidatesQuery = useListTenantMemberCandidatesQuery(
    canManage ? { tenantId, search: deferredPickSearch } : skipToken
  )
  const candidateOptions = (candidatesQuery.data ?? []).map((person) =>
    personOption(person)
  )
  const membersQuery = useListTenantMembersQuery(
    canManage
      ? { tenantId, page, pageSize, searchTerm: searchTerm.trim() || undefined }
      : skipToken
  )
  const membershipsQuery = useListTenantMembershipsQuery(
    canViewMemberships ? undefined : skipToken
  )
  const [addMember, addState] = useAddTenantMemberMutation()
  const [updateMember, updateState] = useUpdateTenantMemberMutation()
  const [removeMember, removeState] = useRemoveTenantMemberMutation()
  const isBusy =
    adding ||
    addState.isLoading ||
    updateState.isLoading ||
    removeState.isLoading
  const membersPage = membersQuery.currentData ?? membersQuery.data
  const members = membersPage?.data ?? []
  const statusLabels: Record<TenantUserStatus, string> = {
    [TenantUserStatus.Invited]: t("tenants.invited"),
    [TenantUserStatus.Active]: t("common.active"),
    [TenantUserStatus.Suspended]: t("tenants.suspended"),
    [TenantUserStatus.Removed]: t("tenants.removed"),
  }

  // Adds every picked account (by its email, as the API takes it); those that fail stay picked.
  async function addSelected() {
    if (selected.length === 0) return
    setAdding(true)
    const failed: PeoplePickerOption[] = []
    let lastError: unknown = null
    for (const person of selected) {
      try {
        await addMember({ tenantId, body: { email: person.detail } }).unwrap()
      } catch (error: unknown) {
        failed.push(person)
        lastError = error
      }
    }
    setAdding(false)
    const added = selected.length - failed.length
    if (added > 0) {
      notify.success(
        added === 1
          ? t("tenants.memberAdded")
          : t("tenants.membersAdded").replace("{count}", String(added))
      )
      setPage(1)
      await membersQuery.refetch()
      onChanged()
      if (canViewMemberships) await membershipsQuery.refetch()
    }
    if (lastError)
      notify.error(getApiErrorMessage(lastError, t("tenants.memberSaveFailed")))
    setSelected(failed)
    setPickSearch("")
  }

  async function changeMember(
    member: TenantManagementMemberResponse,
    status: Exclude<TenantUserStatus, TenantUserStatus.Removed>,
    isDefault: boolean
  ) {
    try {
      await updateMember({
        tenantId,
        userId: member.userId,
        body: { status, isDefault },
      }).unwrap()
      notify.success(t("tenants.memberUpdated"))
      await membersQuery.refetch()
      onChanged()
      if (canViewMemberships) await membershipsQuery.refetch()
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("tenants.memberSaveFailed")))
    }
  }

  async function handleRemove(userId: string) {
    try {
      await removeMember({ tenantId, userId }).unwrap()
      notify.success(t("tenants.memberRemoved"))
      await membersQuery.refetch()
      onChanged()
      if (canViewMemberships) await membershipsQuery.refetch()
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("tenants.memberSaveFailed")))
    }
  }

  return (
    <div className="space-y-4">
      {canManage ? (
        <div className="space-y-1.5">
          <Label htmlFor={`tenant-member-pick-${tenantId}`}>
            {t("tenants.addPeople")}
          </Label>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
            <PeoplePicker
              className="flex-1"
              emptyLabel={
                candidatesQuery.isFetching
                  ? t("common.loading")
                  : t("tenants.noCandidates")
              }
              id={`tenant-member-pick-${tenantId}`}
              onSearchChange={setPickSearch}
              onSelectedChange={setSelected}
              options={candidateOptions}
              placeholder={t("tenants.searchAccounts")}
              search={pickSearch}
              selected={selected}
            />
            <Button
              className="h-10 shrink-0"
              disabled={isBusy || selected.length === 0}
              onClick={() => {
                void addSelected()
              }}
              type="button"
            >
              {adding ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : (
                <UserPlus aria-hidden="true" />
              )}
              {selected.length > 1
                ? t("tenants.addMembersCount").replace(
                    "{count}",
                    String(selected.length)
                  )
                : t("tenants.addMember")}
            </Button>
          </div>
        </div>
      ) : null}

      <div className="overflow-hidden rounded-md border border-border">
        <div className="flex items-center gap-3 border-b border-border/70 px-3 py-2">
          <span className="text-sm text-foreground">
            {t("tenants.members")}{" "}
            <span className="ml-1 tabular-nums text-muted-foreground">
              {membersPage?.totalItems ?? "—"}
            </span>
          </span>
          <div className="relative ml-auto w-full max-w-[220px]">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label={t("common.search")}
              className="h-8 pl-8 text-sm"
              maxLength={100}
              onChange={(event) => {
                setSearchTerm(event.target.value)
                setPage(1)
              }}
              placeholder={t("common.search")}
              type="search"
              value={searchTerm}
            />
          </div>
        </div>

        {membersQuery.isLoading ? (
          <div
            aria-busy="true"
            className="divide-y divide-border/70"
            role="status"
          >
            <span className="sr-only">{t("common.loading")}</span>
            {Array.from({ length: 3 }, (_, index) => (
              <div
                aria-hidden="true"
                className="flex items-center gap-3 px-3 py-3"
                key={index}
              >
                <Skeleton className="size-8 rounded-full" />
                <div className="space-y-1.5">
                  <Skeleton className="h-3.5 w-32" />
                  <Skeleton className="h-3 w-44" />
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {membersQuery.isError ? (
          <div
            className="flex items-center justify-between gap-3 px-3 py-3 text-sm text-destructive"
            role="alert"
          >
            <span>
              {getApiErrorMessage(membersQuery.error, t("tenants.loadFailed"))}
            </span>
            <Button
              disabled={membersQuery.isFetching}
              onClick={() => {
                void membersQuery.refetch()
              }}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("tenants.retry")}
            </Button>
          </div>
        ) : null}

        {membersQuery.isSuccess && (membersPage?.totalItems ?? 0) === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-muted-foreground">
            {t("tenants.memberEmpty")}
          </p>
        ) : null}

        {members.length > 0 ? (
          <ul
            className={`divide-y divide-border/70 transition-opacity duration-150 ${membersQuery.isFetching ? "opacity-60" : ""}`}
          >
            {members.map((member) => {
              const name =
                [member.firstName, member.lastName]
                  .filter((part): part is string => Boolean(part?.trim()))
                  .join(" ") || member.email
              const canActivate = member.isUserActive && member.isVerified
              const isRemoved = member.status === TenantUserStatus.Removed
              const statusVariant =
                member.status === TenantUserStatus.Active
                  ? "success"
                  : member.status === TenantUserStatus.Invited
                    ? "warning"
                    : "muted"

              return (
                <li
                  className="flex items-center gap-3 px-3 py-2.5"
                  key={member.userId}
                >
                  <div className="min-w-0 flex-1">
                    {/* Departments belong to the workspace you are in: shown only for its own members. */}
                    <PersonIdentity
                      email={member.email}
                      name={name}
                      showDepartments={tenantId === session?.tenantId}
                      userId={member.userId}
                    />
                    {member.status === TenantUserStatus.Invited &&
                    !canActivate ? (
                      <p className="mt-0.5 pl-[42px] text-xs text-warning-foreground">
                        {t("tenants.pendingVerification")}
                      </p>
                    ) : null}
                  </div>
                  {/* One status: the account's own state wins over the membership (a deactivated account cannot use any tenant). */}
                  <span className="hidden shrink-0 items-center gap-1.5 sm:flex">
                    {member.isDefault &&
                    member.status === TenantUserStatus.Active &&
                    member.isUserActive ? (
                      <Star
                        aria-label={t("tenants.defaultTenant")}
                        className="size-3.5 text-muted-foreground"
                      />
                    ) : null}
                    {!member.isVerified ? (
                      <Badge variant="warning">{t("tenants.unverified")}</Badge>
                    ) : !member.isUserActive ? (
                      <Badge variant="muted">
                        {t("tenants.accountDeactivated")}
                      </Badge>
                    ) : (
                      <Badge variant={statusVariant}>
                        {statusLabels[member.status]}
                      </Badge>
                    )}
                  </span>
                  {canManage && !isRemoved ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            aria-label={`${t("common.moreActions")}: ${member.email}`}
                            className="text-muted-foreground hover:text-foreground data-popup-open:bg-muted"
                            disabled={isBusy}
                            size="icon-sm"
                            type="button"
                            variant="ghost"
                          />
                        }
                      >
                        <MoreHorizontal aria-hidden="true" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-56 p-1">
                        {member.status !== TenantUserStatus.Active &&
                        canActivate ? (
                          <DropdownMenuItem
                            className="gap-2 px-2 py-1.5"
                            onClick={() => {
                              void changeMember(
                                member,
                                TenantUserStatus.Active,
                                false
                              )
                            }}
                          >
                            <UserCheck aria-hidden="true" />
                            {t("tenants.activateMember")}
                          </DropdownMenuItem>
                        ) : null}
                        {member.status === TenantUserStatus.Active &&
                        !member.isDefault ? (
                          <DropdownMenuItem
                            className="gap-2 px-2 py-1.5"
                            onClick={() => {
                              void changeMember(
                                member,
                                TenantUserStatus.Active,
                                true
                              )
                            }}
                          >
                            <Star aria-hidden="true" />
                            {t("tenants.makeDefault")}
                          </DropdownMenuItem>
                        ) : null}
                        {member.status === TenantUserStatus.Active ? (
                          <DropdownMenuItem
                            className="gap-2 px-2 py-1.5"
                            onClick={() => {
                              void changeMember(
                                member,
                                TenantUserStatus.Suspended,
                                false
                              )
                            }}
                          >
                            <UserX aria-hidden="true" />
                            {t("tenants.suspend")}
                          </DropdownMenuItem>
                        ) : null}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="gap-2 px-2 py-1.5"
                          onClick={() => {
                            void handleRemove(member.userId)
                          }}
                          variant="destructive"
                        >
                          <Trash2 aria-hidden="true" />
                          {t("tenants.removeMember")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : null}
                </li>
              )
            })}
          </ul>
        ) : null}

        {membersPage && membersPage.totalItems > 0 ? (
          <TablePagination
            currentPage={page}
            onPageChange={setPage}
            onPageSizeChange={(nextPageSize) => {
              setPageSize(nextPageSize)
              setPage(1)
            }}
            pageSize={pageSize}
            totalItems={membersPage.totalItems}
          />
        ) : null}
      </div>
    </div>
  )
}
