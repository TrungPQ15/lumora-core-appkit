"use client"

import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { useEffect, useState } from "react"
import {
  ArrowRightLeft,
  ChevronRight,
  FolderTree,
  Pencil,
  Plus,
  Search,
  Trash2,
  UserMinus,
  UserPlus,
} from "lucide-react"
import {
  Badge,
  Button,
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
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  useDeleteDepartmentMutation,
  useListDepartmentMembersQuery,
  useListDepartmentsQuery,
  useRemoveDepartmentMemberMutation,
} from "@trungpq15/lumora-core-web/features/departments/api/departmentApi"
import {
  AddDepartmentMembersDialog,
  DepartmentEditorDialog,
  TransferDepartmentMemberDialog,
} from "@trungpq15/lumora-core-web/features/departments/components/departmentDialogs"
import {
  personName,
  type Department,
  type DepartmentMember,
} from "@trungpq15/lumora-core-web/features/departments/model/departmentContracts"
import {
  flattenTree,
  pathOf,
} from "@trungpq15/lumora-core-web/features/departments/model/departmentTree"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { RowActionsMenu } from "@trungpq15/lumora-core-web/shared/components/rowActionsMenu"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type Editor = { department: Department | null; parentId: string | null } | null

/** The workspace's departments as a tree, and the selected department's members. */
export function DepartmentsPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  const canManage = hasPermission(session, PermissionCode.DepartmentManage)
  const departmentsQuery = useListDepartmentsQuery()
  const departments = departmentsQuery.data ?? []
  const tree = flattenTree(departments)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected =
    departments.find((department) => department.id === selectedId) ??
    tree[0] ??
    null
  const [editor, setEditor] = useState<Editor>(null)
  const [adding, setAdding] = useState(false)
  const [deleting, setDeleting] = useState<Department | null>(null)

  return (
    <div className="w-full">
      <PageHeading
        description={t("departments.subtitle")}
        title={t("nav.departments")}
      />
      <div className="grid gap-4 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)] xl:h-[calc(100svh-7.75rem)]">
        <section className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-card">
          <div className="flex items-center justify-between gap-2 border-b border-border/70 px-4 py-3">
            <p className="text-sm font-medium text-foreground">
              {t("nav.departments")}{" "}
              <span className="ml-1 font-normal tabular-nums text-muted-foreground">
                {departmentsQuery.data ? departments.length : "—"}
              </span>
            </p>
            {canManage ? (
              <Button
                onClick={() => setEditor({ department: null, parentId: null })}
                size="sm"
                type="button"
              >
                <Plus aria-hidden="true" />
                {t("departments.create")}
              </Button>
            ) : null}
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-2">
            {departmentsQuery.isLoading ? (
              <div aria-busy="true" className="space-y-2 p-2" role="status">
                {Array.from({ length: 5 }, (_, index) => (
                  <Skeleton className="h-8 w-full" key={index} />
                ))}
              </div>
            ) : departmentsQuery.isError ? (
              <div
                className="space-y-2 p-3 text-sm text-destructive"
                role="alert"
              >
                <p>
                  {getApiErrorMessage(
                    departmentsQuery.error,
                    t("departments.loadFailed")
                  )}
                </p>
                <Button
                  onClick={() => void departmentsQuery.refetch()}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  {t("departments.retry")}
                </Button>
              </div>
            ) : tree.length === 0 ? (
              <div className="grid place-items-center gap-2 px-4 py-12 text-center">
                <FolderTree
                  aria-hidden="true"
                  className="size-6 text-muted-foreground"
                />
                <p className="text-sm text-muted-foreground">
                  {t("departments.empty")}
                </p>
              </div>
            ) : (
              <ul
                aria-label={t("nav.departments")}
                className="space-y-0.5"
                role="tree"
              >
                {tree.map((node) => {
                  const active = node.id === selected?.id
                  return (
                    <li
                      aria-level={node.depth + 1}
                      aria-selected={active}
                      key={node.id}
                      role="treeitem"
                    >
                      <Button
                        className={`h-auto w-full justify-between gap-2 py-2 pr-2 font-normal ${active ? "bg-muted text-foreground hover:bg-muted" : "text-foreground/90"}`}
                        onClick={() => setSelectedId(node.id)}
                        style={{ paddingLeft: `${8 + node.depth * 16}px` }}
                        type="button"
                        variant="ghost"
                      >
                        <span className="flex min-w-0 items-center gap-1.5">
                          {node.depth > 0 ? (
                            <ChevronRight
                              aria-hidden="true"
                              className="size-3 shrink-0 text-muted-foreground/60"
                            />
                          ) : null}
                          <span className="truncate text-sm">{node.name}</span>
                        </span>
                        <span className="shrink-0 rounded-full bg-muted px-1.5 text-xs tabular-nums text-muted-foreground">
                          {node.memberCount}
                        </span>
                      </Button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </section>

        {selected ? (
          <DepartmentDetails
            canManage={canManage}
            department={selected}
            departments={departments}
            key={selected.id}
            onAddMembers={() => setAdding(true)}
            onAddChild={() =>
              setEditor({ department: null, parentId: selected.id })
            }
            onDelete={() => setDeleting(selected)}
            onEdit={() =>
              setEditor({ department: selected, parentId: selected.parentId })
            }
          />
        ) : (
          <section className="hidden place-items-center rounded-lg border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground lg:grid">
            {departmentsQuery.isLoading
              ? null
              : t(canManage ? "departments.startHint" : "departments.empty")}
          </section>
        )}
      </div>

      {editor ? (
        <DepartmentEditorDialog
          defaultParentId={editor.parentId}
          department={editor.department}
          departments={departments}
          onClose={() => setEditor(null)}
          onSaved={(saved) => {
            setEditor(null)
            setSelectedId(saved.id)
            notify.success(t("departments.saved"))
          }}
        />
      ) : null}
      {adding && selected ? (
        <AddDepartmentMembersDialog
          department={selected}
          onAdded={(added, movedCount) => {
            setAdding(false)
            notify.success(
              movedCount > 0
                ? t("departments.membersAddedMoved")
                    .replace("{count}", String(added))
                    .replace("{moved}", String(movedCount))
                : t("departments.membersAdded").replace(
                    "{count}",
                    String(added)
                  )
            )
          }}
          onClose={() => setAdding(false)}
        />
      ) : null}
      {deleting ? (
        <DeleteDepartmentDialog
          department={deleting}
          onClose={() => setDeleting(null)}
          onDeleted={() => {
            setDeleting(null)
            setSelectedId(null)
            notify.success(t("departments.deleted"))
          }}
        />
      ) : null}
    </div>
  )
}

function DepartmentDetails({
  department,
  departments,
  canManage,
  onEdit,
  onAddChild,
  onDelete,
  onAddMembers,
}: Readonly<{
  department: Department
  departments: readonly Department[]
  canManage: boolean
  onEdit: () => void
  onAddChild: () => void
  onDelete: () => void
  onAddMembers: () => void
}>) {
  const { locale, t } = useLocale()
  const [query, setQuery] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [removing, setRemoving] = useState<DepartmentMember | null>(null)
  const [transferring, setTransferring] = useState<DepartmentMember | null>(
    null
  )
  const [remove, removeState] = useRemoveDepartmentMemberMutation()
  const [error, setError] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query.trim())
      setPage(1)
    }, 250)
    return () => clearTimeout(timer)
  }, [query])

  const members = useListDepartmentMembersQuery({
    id: department.id,
    searchTerm: search || undefined,
    page,
    pageSize,
  })
  const data = members.data
  const path = pathOf(departments, department.id)
  const childCount = departments.filter(
    (item) => item.parentId === department.id
  ).length
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
      new Date(value)
    )

  async function confirmRemove() {
    if (!removing) return
    setError("")
    try {
      await remove({ id: department.id, userId: removing.userId }).unwrap()
      setRemoving(null)
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("departments.removeFailed")))
    }
  }

  return (
    <section className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border/70 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:px-5">
        <div className="min-w-0">
          {path.length > 1 ? (
            <p className="truncate text-xs text-muted-foreground">
              {path.slice(0, -1).join(" / ")}
            </p>
          ) : null}
          <h2 className="truncate text-base font-semibold text-foreground">
            {department.name}
          </h2>
          {department.description ? (
            <p className="mt-0.5 max-w-prose text-sm text-muted-foreground">
              {department.description}
            </p>
          ) : null}
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Badge variant="muted">
              {t("departments.memberCount").replace(
                "{count}",
                String(department.memberCount)
              )}
            </Badge>
            {childCount > 0 ? (
              <Badge variant="muted">
                {t("departments.childCount").replace(
                  "{count}",
                  String(childCount)
                )}
              </Badge>
            ) : null}
          </div>
        </div>
        {canManage ? (
          <div className="flex shrink-0 items-center gap-2">
            <Button onClick={onAddMembers} size="sm" type="button">
              <UserPlus aria-hidden="true" />
              {t("departments.addMembers")}
            </Button>
            <RowActionsMenu
              actions={[
                {
                  id: "edit",
                  label: t("departments.edit"),
                  icon: <Pencil aria-hidden="true" />,
                  onSelect: onEdit,
                },
                {
                  id: "child",
                  label: t("departments.addChild"),
                  icon: <Plus aria-hidden="true" />,
                  onSelect: onAddChild,
                },
                {
                  id: "delete",
                  label: t("common.delete"),
                  icon: <Trash2 aria-hidden="true" />,
                  destructive: true,
                  separatorBefore: true,
                  disabledReason:
                    childCount > 0
                      ? t("departments.deleteHasChildren")
                      : undefined,
                  onSelect: onDelete,
                },
              ]}
              label={`${t("common.moreActions")}: ${department.name}`}
            />
          </div>
        ) : null}
      </div>
      <div className="border-b border-border/70 px-4 py-2.5 sm:px-5">
        <div className="relative max-w-sm">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={t("departments.searchMembers")}
            className="h-9 pl-9"
            maxLength={100}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("departments.searchMembers")}
            type="search"
            value={query}
          />
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        {members.isLoading ? (
          <div aria-busy="true" className="space-y-3 p-4" role="status">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton className="h-9 w-full" key={index} />
            ))}
          </div>
        ) : members.isError ? (
          <p className="p-4 text-sm text-destructive" role="alert">
            {getApiErrorMessage(members.error, t("departments.loadFailed"))}
          </p>
        ) : data && data.data.length === 0 ? (
          <p className="px-6 py-14 text-center text-sm text-muted-foreground">
            {t(search ? "departments.noMatches" : "departments.noMembers")}
          </p>
        ) : data ? (
          <Table
            aria-busy={members.isFetching}
            className={`sm:min-w-[520px] transition-opacity ${members.isFetching ? "opacity-60" : ""}`}
          >
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-4 sm:pl-5">
                  {t("departments.person")}
                </TableHead>
                <TableHead className="hidden sm:table-cell">
                  {t("departments.addedAt")}
                </TableHead>
                <TableHead className="w-14 pr-4 sm:pr-5">
                  <span className="sr-only">{t("common.actions")}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.data.map((member) => (
                <TableRow key={member.userId}>
                  <TableCell className="py-2.5 pl-4 sm:pl-5">
                    <PersonIdentity
                      avatarUrl={member.avatarUrl}
                      email={member.email}
                      name={personName(member)}
                      userId={member.userId}
                    />
                    <span className="mt-1 block text-xs tabular-nums text-muted-foreground sm:hidden">
                      {t("departments.addedAt")}: {date(member.addedAt)}
                    </span>
                  </TableCell>
                  <TableCell className="hidden text-xs tabular-nums text-muted-foreground sm:table-cell">
                    {date(member.addedAt)}
                  </TableCell>
                  <TableCell className="pr-4 text-right sm:pr-5">
                    {canManage ? (
                      <RowActionsMenu
                        actions={[
                          {
                            id: "transfer",
                            label: t("departments.transfer"),
                            icon: <ArrowRightLeft aria-hidden="true" />,
                            onSelect: () => setTransferring(member),
                          },
                          {
                            id: "remove",
                            label: t("departments.removeMember"),
                            icon: <UserMinus aria-hidden="true" />,
                            destructive: true,
                            separatorBefore: true,
                            onSelect: () => {
                              setError("")
                              setRemoving(member)
                            },
                          },
                        ]}
                        label={`${t("common.moreActions")}: ${personName(member)}`}
                      />
                    ) : null}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : null}
      </div>
      {data && data.totalItems > 0 ? (
        <TablePagination
          currentPage={page}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size)
            setPage(1)
          }}
          pageSize={pageSize}
          totalItems={data.totalItems}
        />
      ) : null}

      {transferring ? (
        <TransferDepartmentMemberDialog
          departments={departments}
          from={department}
          member={{
            userId: transferring.userId,
            name: personName(transferring),
          }}
          onClose={() => setTransferring(null)}
          onMoved={(to) => {
            notify.success(
              t("departments.transferred")
                .replace("{person}", personName(transferring))
                .replace("{name}", to.name)
            )
            setTransferring(null)
          }}
        />
      ) : null}
      <Dialog
        onOpenChange={(open) => {
          if (!open && !removeState.isLoading) setRemoving(null)
        }}
        open={removing !== null}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{t("departments.removeMember")}</DialogTitle>
            <DialogDescription>
              {removing
                ? t("departments.removeConfirm")
                    .replace("{person}", personName(removing))
                    .replace("{name}", department.name)
                : null}
            </DialogDescription>
          </DialogHeader>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={removeState.isLoading}
              onClick={() => setRemoving(null)}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={removeState.isLoading}
              onClick={() => void confirmRemove()}
              type="button"
              variant="destructive"
            >
              {t("departments.remove")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}

function DeleteDepartmentDialog({
  department,
  onClose,
  onDeleted,
}: Readonly<{
  department: Department
  onClose: () => void
  onDeleted: () => void
}>) {
  const { t } = useLocale()
  const [remove, state] = useDeleteDepartmentMutation()
  const [error, setError] = useState("")

  async function confirm() {
    setError("")
    try {
      await remove(department.id).unwrap()
      onDeleted()
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("departments.deleteFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !state.isLoading) onClose()
      }}
      open
    >
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>
            {t("common.delete")}: {department.name}
          </DialogTitle>
          <DialogDescription>
            {t("departments.deleteHint").replace(
              "{count}",
              String(department.memberCount)
            )}
          </DialogDescription>
        </DialogHeader>
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={state.isLoading}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={state.isLoading}
            onClick={() => void confirm()}
            type="button"
            variant="destructive"
          >
            {t("common.delete")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
