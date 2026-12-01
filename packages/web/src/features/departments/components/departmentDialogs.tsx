"use client"

import {
  PeoplePicker,
  personOption,
  type PeoplePickerOption,
} from "@trungpq15/lumora-core-web/features/people/components/peoplePicker"
import { useEffect, useState, type FormEvent } from "react"
import { Check, RefreshCw } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useAddDepartmentMembersMutation,
  useCreateDepartmentMutation,
  useListDepartmentCandidatesQuery,
  useTransferDepartmentMemberMutation,
  useUpdateDepartmentMutation,
} from "@trungpq15/lumora-core-web/features/departments/api/departmentApi"
import {
  departmentLimits,
  personName,
  type Department,
} from "@trungpq15/lumora-core-web/features/departments/model/departmentContracts"
import {
  flattenTree,
  selfAndDescendants,
} from "@trungpq15/lumora-core-web/features/departments/model/departmentTree"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const topLevel = "top"

/** Create a department (optionally under a parent) or rename, describe and move one. */
export function DepartmentEditorDialog({
  departments,
  department,
  defaultParentId,
  onClose,
  onSaved,
}: Readonly<{
  departments: readonly Department[]
  department: Department | null
  defaultParentId: string | null
  onClose: () => void
  onSaved: (department: Department) => void
}>) {
  const { t } = useLocale()
  const [name, setName] = useState(department?.name ?? "")
  const [description, setDescription] = useState(department?.description ?? "")
  const [parentId, setParentId] = useState<string | null>(
    department ? department.parentId : defaultParentId
  )
  const [error, setError] = useState("")
  const [create, createState] = useCreateDepartmentMutation()
  const [update, updateState] = useUpdateDepartmentMutation()
  const saving = createState.isLoading || updateState.isLoading
  const blocked = department
    ? selfAndDescendants(departments, department.id)
    : new Set<string>()
  const options = flattenTree(departments).filter(
    (item) => !blocked.has(item.id)
  )
  const parent = departments.find((item) => item.id === parentId) ?? null

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) {
      setError(t("departments.nameRequired"))
      return
    }
    setError("")
    const body = {
      name: name.trim(),
      description: description.trim() || null,
      parentId,
    }
    try {
      const saved = department
        ? await update({ id: department.id, body }).unwrap()
        : await create(body).unwrap()
      onSaved(saved)
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("departments.saveFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !saving) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {t(
              department ? "departments.editTitle" : "departments.createTitle"
            )}
          </DialogTitle>
          <DialogDescription>
            {t("departments.editorDescription")}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          id="department-editor"
          onSubmit={(event) => void submit(event)}
        >
          <div className="space-y-1.5">
            <Label htmlFor="department-name">{t("departments.name")}</Label>
            <Input
              autoFocus
              id="department-name"
              maxLength={departmentLimits.maxNameLength}
              onChange={(event) => setName(event.target.value)}
              required
              value={name}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="department-parent">{t("departments.parent")}</Label>
            <Select
              onValueChange={(value) =>
                setParentId(value === topLevel ? null : String(value))
              }
              value={parentId ?? topLevel}
            >
              <SelectTrigger id="department-parent">
                <SelectValue>
                  {parent?.name ?? t("departments.topLevel")}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={topLevel}>
                  {t("departments.topLevel")}
                </SelectItem>
                {options.map((option) => (
                  <SelectItem key={option.id} value={option.id}>
                    <span style={{ paddingLeft: `${option.depth * 12}px` }}>
                      {option.name}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="department-description">
              {t("departments.description")}
            </Label>
            <Textarea
              id="department-description"
              maxLength={departmentLimits.maxDescriptionLength}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
              value={description}
            />
          </div>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
        </form>
        <DialogFooter>
          <Button
            disabled={saving}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button disabled={saving} form="department-editor" type="submit">
            {saving ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : null}
            {department ? t("common.save") : t("common.create")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/**
 * Pick several of the workspace's people (search as you type) and add them to the department at once. 2026-11-27: the
 * same picker as sharing (chips); people from another department are marked and moved when added.
 */
export function AddDepartmentMembersDialog({
  department,
  onClose,
  onAdded,
}: Readonly<{
  department: Department
  onClose: () => void
  onAdded: (added: number, moved: number) => void
}>) {
  const { t } = useLocale()
  const [query, setQuery] = useState("")
  // People are in one department at a time: those elsewhere are hidden unless the admin wants to transfer them.
  const [includeAssigned, setIncludeAssigned] = useState(false)
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<PeoplePickerOption[]>([])
  const [error, setError] = useState("")
  const [add, addState] = useAddDepartmentMembersMutation()

  useEffect(() => {
    const timer = setTimeout(() => setSearch(query.trim()), 250)
    return () => clearTimeout(timer)
  }, [query])

  const candidates = useListDepartmentCandidatesQuery({
    id: department.id,
    searchTerm: search || undefined,
    includeAssigned,
  })
  const options = (candidates.currentData ?? []).map((person) =>
    personOption(
      {
        userId: person.userId,
        email: person.email,
        fullName: personName(person),
        avatarUrl: person.avatarUrl,
      },
      person.currentDepartment
        ? t("departments.currentlyIn").replace(
            "{name}",
            person.currentDepartment
          )
        : undefined
    )
  )
  const moving = selected.filter((person) => person.note).length

  async function submit() {
    setError("")
    try {
      const result = await add({
        id: department.id,
        userIds: selected.map((person) => person.id),
        moveFromOtherDepartments: moving > 0,
      }).unwrap()
      onAdded(result.added, result.moved)
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("departments.addFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !addState.isLoading) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {t("departments.addMembersTitle").replace(
              "{name}",
              department.name
            )}
          </DialogTitle>
          <DialogDescription>
            {t("departments.addMembersDescription")}
          </DialogDescription>
        </DialogHeader>
        <PeoplePicker
          emptyLabel={
            candidates.isFetching
              ? t("common.loading")
              : t(
                  search ? "departments.noMatches" : "departments.everyoneAdded"
                )
          }
          id="department-add-people"
          onSearchChange={setQuery}
          onSelectedChange={(next) =>
            setSelected(next.slice(0, departmentLimits.maxMembersPerAdd))
          }
          options={options}
          placeholder={t("departments.searchPeople")}
          search={query}
          selected={selected}
        />
        <div className="flex items-center justify-between gap-3">
          <Label
            className="text-xs font-normal text-muted-foreground"
            htmlFor="department-include-assigned"
          >
            {t("departments.includeAssigned")}
          </Label>
          <Switch
            checked={includeAssigned}
            id="department-include-assigned"
            onCheckedChange={setIncludeAssigned}
          />
        </div>
        {moving > 0 ? (
          <p className="text-xs text-warning-foreground" role="status">
            {t("departments.willTransfer")
              .replace("{count}", String(moving))
              .replace("{name}", department.name)}
          </p>
        ) : null}
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={addState.isLoading}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={addState.isLoading || selected.length === 0}
            onClick={() => void submit()}
            type="button"
          >
            {addState.isLoading ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : (
              <Check aria-hidden="true" />
            )}
            {t("departments.addCount").replace(
              "{count}",
              String(selected.length)
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** Moves one person from this department to another one (a person is in one department at a time). */
export function TransferDepartmentMemberDialog({
  departments,
  from,
  member,
  onClose,
  onMoved,
}: Readonly<{
  departments: readonly Department[]
  from: Department
  member: Readonly<{ userId: string; name: string }>
  onClose: () => void
  onMoved: (to: Department) => void
}>) {
  const { t } = useLocale()
  const options = flattenTree(departments).filter((item) => item.id !== from.id)
  const [targetId, setTargetId] = useState<string | null>(null)
  const [error, setError] = useState("")
  const [transfer, state] = useTransferDepartmentMemberMutation()
  const target = departments.find((item) => item.id === targetId) ?? null

  async function submit() {
    if (!target) return
    setError("")
    try {
      await transfer({
        id: from.id,
        userId: member.userId,
        departmentId: target.id,
      }).unwrap()
      onMoved(target)
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("departments.transferFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !state.isLoading) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {t("departments.transferTitle").replace("{person}", member.name)}
          </DialogTitle>
          <DialogDescription>
            {t("departments.transferDescription").replace("{name}", from.name)}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label htmlFor="department-transfer-target">
            {t("departments.transferTo")}
          </Label>
          <Select
            onValueChange={(value) => setTargetId(String(value))}
            value={targetId ?? ""}
          >
            <SelectTrigger id="department-transfer-target">
              <SelectValue>
                {target?.name ?? (
                  <span className="text-muted-foreground">
                    {t("departments.chooseDepartment")}
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  <span style={{ paddingLeft: `${option.depth * 12}px` }}>
                    {option.name}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {options.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              {t("departments.noOtherDepartments")}
            </p>
          ) : null}
        </div>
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
            disabled={state.isLoading || !target}
            onClick={() => void submit()}
            type="button"
          >
            {state.isLoading ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : null}
            {t("departments.transfer")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
