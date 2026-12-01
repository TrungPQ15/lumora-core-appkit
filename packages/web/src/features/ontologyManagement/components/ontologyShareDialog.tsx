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
import { Crown, RefreshCw, Trash2, UserPlus } from "lucide-react"
import {
  Badge,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Label,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useGetOntologySharesQuery,
  useListOntologyDepartmentShareCandidatesQuery,
  useListOntologyShareCandidatesQuery,
  useRemoveOntologyDepartmentShareMutation,
  useRemoveOntologyShareMutation,
  useSetOntologyDepartmentShareMutation,
  useSetOntologyShareMutation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import { OntologyPackPermission } from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const permissionLabels: readonly (readonly [
  OntologyPackPermission,
  MessageKey,
])[] = [
  [OntologyPackPermission.View, "ontology.share.view"],
  [OntologyPackPermission.Manage, "ontology.share.manage"],
  [OntologyPackPermission.Publish, "ontology.share.publish"],
  [OntologyPackPermission.Delete, "ontology.share.delete"],
  [OntologyPackPermission.Share, "ontology.share.share"],
]

/**
 * Share one ontology with people and departments (Phase 13; departments 2026-11-27), with the earlier product's
 * permissions. One box picks several people and departments at once; each gets View, then the table sets the rest. A
 * department's direct members hold what it is given (people who join later too). Only permissions the caller holds can
 * be given.
 */
export function OntologyShareDialog({
  packId,
  open,
  onOpenChange,
  ownPermissions,
}: Readonly<{
  packId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  ownPermissions: readonly string[]
}>) {
  const { t } = useLocale()
  const sharesQuery = useGetOntologySharesQuery(packId, { skip: !open })
  const [search, setSearch] = useState("")
  const deferredSearch = useDeferredValue(search.trim())
  const [selected, setSelected] = useState<PeoplePickerOption[]>([])
  const [adding, setAdding] = useState(false)
  const candidatesQuery = useListOntologyShareCandidatesQuery(
    { packId, search: deferredSearch },
    { skip: !open }
  )
  const departmentCandidatesQuery =
    useListOntologyDepartmentShareCandidatesQuery(
      { packId, search: deferredSearch },
      { skip: !open }
    )
  const [setShare, setState] = useSetOntologyShareMutation()
  const [removeShare, removeState] = useRemoveOntologyShareMutation()
  const [setDepartmentShare, setDepartmentState] =
    useSetOntologyDepartmentShareMutation()
  const [removeDepartmentShare, removeDepartmentState] =
    useRemoveOntologyDepartmentShareMutation()
  const [notice, setNotice] = useState<string | null>(null)
  const busy =
    adding ||
    setState.isLoading ||
    removeState.isLoading ||
    setDepartmentState.isLoading ||
    removeDepartmentState.isLoading
  const data = sharesQuery.data
  const departments = data?.departments ?? []
  const memberCount = (count: number) =>
    count === 1
      ? t("ontology.share.memberOne")
      : fillMessage(t("ontology.share.memberCount"), { count })
  const options: PeoplePickerOption[] = [
    ...(departmentCandidatesQuery.data ?? []).map((department) =>
      departmentOption(department, memberCount(department.memberCount))
    ),
    ...(candidatesQuery.data ?? []).map((person) => personOption(person)),
  ]

  async function attempt(action: () => Promise<unknown>) {
    try {
      await action()
      setNotice(null)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("ontology.saveFailed")))
    }
  }

  // Adds every chosen person and department with View; those that fail stay selected.
  async function addSelected() {
    if (selected.length === 0) return
    setAdding(true)
    const failed: PeoplePickerOption[] = []
    let lastError: unknown = null
    for (const option of selected) {
      try {
        if (option.kind === "department")
          await setDepartmentShare({
            packId,
            departmentId: option.id,
            permissions: [OntologyPackPermission.View],
          }).unwrap()
        else
          await setShare({
            packId,
            userId: option.id,
            permissions: [OntologyPackPermission.View],
          }).unwrap()
      } catch (error: unknown) {
        failed.push(option)
        lastError = error
      }
    }
    setAdding(false)
    setNotice(
      lastError ? getApiErrorMessage(lastError, t("ontology.saveFailed")) : null
    )
    setSelected(failed)
    setSearch("")
  }

  // The permission checkboxes of one row (a person or a department).
  const permissionCells = (
    granted: readonly string[],
    name: string,
    save: (permissions: string[]) => void
  ) =>
    permissionLabels.map(([permission, label]) => {
      const has = granted.includes(permission)
      // View comes with every share; a permission the caller lacks cannot be given.
      const locked =
        permission === OntologyPackPermission.View ||
        (!has && !ownPermissions.includes(permission))
      return (
        <TableCell className="px-2 py-2 text-center" key={permission}>
          <Checkbox
            aria-label={`${t(label)}: ${name}`}
            checked={has}
            disabled={busy || locked}
            onCheckedChange={(checked) =>
              save(
                checked === true
                  ? [...granted, permission]
                  : granted.filter((item) => item !== permission)
              )
            }
          />
        </TableCell>
      )
    })

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("ontology.share.title")}</DialogTitle>
          <DialogDescription>
            {t("ontology.share.description")}
          </DialogDescription>
        </DialogHeader>
        {notice ? (
          <p className="text-sm text-destructive" role="alert">
            {notice}
          </p>
        ) : null}
        <div className="space-y-1.5">
          <Label htmlFor="share-search">{t("ontology.share.add")}</Label>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
            <PeoplePicker
              className="flex-1"
              emptyLabel={
                candidatesQuery.isFetching ||
                departmentCandidatesQuery.isFetching
                  ? t("common.loading")
                  : t("ontology.share.noPeople")
              }
              id="share-search"
              onSearchChange={setSearch}
              onSelectedChange={setSelected}
              options={options}
              placeholder={t("ontology.share.searchPeople")}
              search={search}
              selected={selected}
            />
            <Button
              className="h-10 shrink-0"
              disabled={selected.length === 0 || busy}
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
                ? fillMessage(t("ontology.share.addCount"), {
                    count: selected.length,
                  })
                : t("ontology.share.addPerson")}
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("ontology.share.person")}</TableHead>
                {permissionLabels.map(([permission, label]) => (
                  <TableHead key={permission}>{t(label)}</TableHead>
                ))}
                <TableHead>
                  <span className="sr-only">
                    {t("ontology.column.actions")}
                  </span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.owner ? (
                <TableRow>
                  <TableCell className="px-3 py-2">
                    <span className="flex items-center gap-1.5">
                      <Crown
                        aria-hidden="true"
                        className="size-3.5 text-warning"
                      />
                      {data.owner.fullName ?? data.owner.email}
                      <Badge variant="secondary">
                        {t("ontology.share.owner")}
                      </Badge>
                    </span>
                  </TableCell>
                  {permissionLabels.map(([permission, label]) => (
                    <TableCell
                      className="px-2 py-2 text-center"
                      key={permission}
                    >
                      <Checkbox
                        aria-label={`${t(label)}: ${data.owner!.email}`}
                        checked
                        disabled
                      />
                    </TableCell>
                  ))}
                  <TableCell />
                </TableRow>
              ) : null}
              {departments.map((department) => (
                <TableRow key={`d:${department.departmentId}`}>
                  <TableCell className="px-3 py-2">
                    <DepartmentIdentity
                      detail={memberCount(department.memberCount)}
                      name={department.name}
                    />
                  </TableCell>
                  {permissionCells(
                    department.permissions,
                    department.name,
                    (permissions) =>
                      void attempt(() =>
                        setDepartmentShare({
                          packId,
                          departmentId: department.departmentId,
                          permissions,
                        }).unwrap()
                      )
                  )}
                  <TableCell className="px-2 py-2">
                    <Button
                      aria-label={`${t("ontology.share.remove")}: ${department.name}`}
                      disabled={busy}
                      onClick={() =>
                        void attempt(() =>
                          removeDepartmentShare({
                            packId,
                            departmentId: department.departmentId,
                          }).unwrap()
                        )
                      }
                      size="icon-sm"
                      type="button"
                      variant="ghost"
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {(data?.shares ?? []).map((share) => (
                <TableRow key={share.userId}>
                  <TableCell className="px-3 py-2">
                    <PersonIdentity
                      avatar={false}
                      email={share.email}
                      name={share.fullName ?? share.email}
                      userId={share.userId}
                    />
                  </TableCell>
                  {permissionCells(
                    share.permissions,
                    share.email,
                    (permissions) =>
                      void attempt(() =>
                        setShare({
                          packId,
                          userId: share.userId,
                          permissions,
                        }).unwrap()
                      )
                  )}
                  <TableCell className="px-2 py-2">
                    <Button
                      aria-label={`${t("ontology.share.remove")}: ${share.email}`}
                      disabled={busy}
                      onClick={() =>
                        void attempt(() =>
                          removeShare({ packId, userId: share.userId }).unwrap()
                        )
                      }
                      size="icon-sm"
                      type="button"
                      variant="ghost"
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {data && data.shares.length === 0 && departments.length === 0 ? (
                <TableRow>
                  <TableCell
                    className="text-sm text-muted-foreground"
                    colSpan={7}
                  >
                    {t("ontology.share.empty")}
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        </div>
        {sharesQuery.isError ? (
          <p className="text-sm text-destructive" role="alert">
            {getApiErrorMessage(sharesQuery.error, t("ontology.loadFailed"))}
          </p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {t("ontology.share.hint")}
        </p>
      </DialogContent>
    </Dialog>
  )
}
