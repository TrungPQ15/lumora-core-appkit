"use client"

import { useState } from "react"
import {
  FolderPlus,
  PanelLeft,
  Pencil,
  RotateCcw,
  Trash2,
  X,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useGetNavigationLayoutQuery,
  useUpdateNavigationLayoutMutation,
} from "@trungpq15/lumora-core-web/features/navigation/api/navigationApi"
import {
  useNavigationCatalog,
  type NavigationLink,
} from "@trungpq15/lumora-core-web/features/navigation/model/navigationCatalog"
import {
  defaultNavigationGroups,
  navigationLimits,
  type NavigationGroup,
} from "@trungpq15/lumora-core-web/features/navigation/model/navigationLayout"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type DraftGroup = Readonly<{
  id: string
  name: string
  labelKey?: string | null
  hrefs: readonly string[]
}>

/**
 * Settings > Workspace > Menu: the groups of the side menu for everyone in this workspace, as a summary, with an editor
 * in a centred dialog for people with CAN_MANAGE_NAVIGATION.
 */
export function NavigationSettingsCard({
  canManage,
}: Readonly<{ canManage: boolean }>) {
  const { t } = useLocale()
  const layout = useGetNavigationLayoutQuery()
  const pages = useNavigationCatalog().filter(
    (link) => link.section !== "account"
  )
  const [editing, setEditing] = useState(false)
  const isDefault = layout.data ? layout.data.groups === null : true
  const groups = layout.data?.groups ?? defaultNavigationGroups
  const groupName = (group: NavigationGroup) =>
    group.label ?? (group.labelKey ? t(group.labelKey as MessageKey) : group.id)
  const pageName = (href: string) => {
    const page = pages.find((item) => item.href === href)
    return page ? t(page.label) : href
  }

  return (
    <section
      aria-labelledby="navigation-settings-title"
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <header className="flex items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground"
          >
            <PanelLeft className="size-4" />
          </span>
          <div className="min-w-0">
            <h2
              className="flex flex-wrap items-center gap-2 text-sm font-semibold text-foreground"
              id="navigation-settings-title"
            >
              {t("navigation.title")}
              {layout.data ? (
                <Badge variant="muted">
                  {t(isDefault ? "navigation.default" : "navigation.custom")}
                </Badge>
              ) : null}
            </h2>
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
              {t("navigation.description")}
            </p>
          </div>
        </div>
        {canManage && layout.data ? (
          <Button
            onClick={() => setEditing(true)}
            size="sm"
            type="button"
            variant="outline"
          >
            <Pencil aria-hidden="true" />
            {t("common.edit")}
          </Button>
        ) : null}
      </header>
      {layout.isLoading ? (
        <div aria-busy="true" className="space-y-3 p-4 sm:p-5" role="status">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      ) : layout.isError ? (
        <div
          className="flex flex-wrap items-center gap-3 px-4 py-4 text-sm text-destructive sm:px-5"
          role="alert"
        >
          {getApiErrorMessage(layout.error, t("navigation.loadFailed"))}
          <Button
            onClick={() => void layout.refetch()}
            size="sm"
            type="button"
            variant="outline"
          >
            {t("tenants.retry")}
          </Button>
        </div>
      ) : groups.length === 0 ? (
        <p className="px-4 py-4 text-sm text-muted-foreground sm:px-5">
          {t("navigation.noGroups")}
        </p>
      ) : (
        <ul className="divide-y divide-border/70">
          {groups.map((group) => (
            <li
              className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-start sm:px-5"
              key={group.id}
            >
              <span className="w-44 shrink-0 text-sm font-medium text-foreground">
                {groupName(group)}
              </span>
              <span className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                {group.hrefs.map((href) => (
                  <Badge key={href} variant="muted">
                    {pageName(href)}
                  </Badge>
                ))}
              </span>
            </li>
          ))}
        </ul>
      )}

      {canManage && layout.data ? (
        <Dialog onOpenChange={setEditing} open={editing}>
          <DialogContent className="flex max-h-[90vh] flex-col gap-0 p-0 sm:max-w-2xl">
            <DialogHeader className="border-b border-border/70 px-5 py-4">
              <DialogTitle>{t("navigation.editTitle")}</DialogTitle>
              <DialogDescription>
                {t("navigation.editDescription")}
              </DialogDescription>
            </DialogHeader>
            {editing ? (
              <NavigationGroupsEditor
                groups={groups.map((group) => ({
                  id: group.id,
                  name: groupName(group),
                  labelKey: group.label ? null : group.labelKey,
                  hrefs: group.hrefs,
                }))}
                isDefault={isDefault}
                onDone={() => setEditing(false)}
                pages={pages}
              />
            ) : null}
          </DialogContent>
        </Dialog>
      ) : null}
    </section>
  )
}

function NavigationGroupsEditor({
  groups: initial,
  pages,
  isDefault,
  onDone,
}: Readonly<{
  groups: readonly DraftGroup[]
  pages: readonly NavigationLink[]
  isDefault: boolean
  onDone: () => void
}>) {
  const { t } = useLocale()
  const [groups, setGroups] = useState<readonly DraftGroup[]>(initial)
  const [error, setError] = useState("")
  const [save, saveState] = useUpdateNavigationLayoutMutation()
  const placed = new Set(groups.flatMap((group) => group.hrefs))
  const free = pages.filter((page) => !placed.has(page.href))
  const pageName = (href: string) => {
    const page = pages.find((item) => item.href === href)
    return page ? t(page.label) : href
  }
  // Pages in menu order inside each group, as the menu shows them.
  const ordered = (hrefs: readonly string[]) =>
    [...hrefs].sort(
      (left, right) =>
        pages.findIndex((page) => page.href === left) -
        pages.findIndex((page) => page.href === right)
    )

  function change(id: string, update: (group: DraftGroup) => DraftGroup) {
    setGroups((current) =>
      current.map((group) => (group.id === id ? update(group) : group))
    )
    setError("")
  }

  async function submit(next: readonly NavigationGroup[] | null) {
    try {
      await save(next).unwrap()
      notify.success(
        t(next === null ? "navigation.restored" : "navigation.saved")
      )
      onDone()
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("navigation.saveFailed")))
    }
  }

  function saveGroups() {
    if (groups.some((group) => !group.name.trim()))
      return setError(t("navigation.needName"))
    if (groups.some((group) => group.hrefs.length === 0))
      return setError(t("navigation.needPages"))
    void submit(
      groups.map((group) =>
        group.labelKey
          ? {
              id: group.id,
              labelKey: group.labelKey,
              label: null,
              hrefs: ordered(group.hrefs),
            }
          : {
              id: group.id,
              label: group.name.trim(),
              labelKey: null,
              hrefs: ordered(group.hrefs),
            }
      )
    )
  }

  return (
    <>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-5">
        {groups.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
            {t("navigation.noGroups")}
          </p>
        ) : null}
        {groups.map((group, index) => (
          <section
            aria-label={
              group.name ||
              fillMessage(t("navigation.groupNumber"), { number: index + 1 })
            }
            className="rounded-lg border border-border p-3"
            key={group.id}
          >
            <div className="flex items-center gap-2">
              <Input
                aria-label={t("navigation.groupName")}
                className="h-9 flex-1"
                maxLength={navigationLimits.label}
                onChange={(event) =>
                  change(group.id, (current) => ({
                    ...current,
                    name: event.target.value,
                    labelKey: null,
                  }))
                }
                placeholder={t("navigation.groupName")}
                value={group.name}
              />
              <Button
                aria-label={fillMessage(t("navigation.removeGroup"), {
                  name: group.name || String(index + 1),
                })}
                onClick={() =>
                  setGroups((current) =>
                    current.filter((item) => item.id !== group.id)
                  )
                }
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {ordered(group.hrefs).map((href) => (
                <Badge className="gap-1 pr-0.5" key={href} variant="muted">
                  {pageName(href)}
                  <Button
                    aria-label={fillMessage(t("navigation.removePage"), {
                      name: pageName(href),
                    })}
                    className="size-5 rounded-sm"
                    onClick={() =>
                      change(group.id, (current) => ({
                        ...current,
                        hrefs: current.hrefs.filter((item) => item !== href),
                      }))
                    }
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  >
                    <X aria-hidden="true" className="size-3" />
                  </Button>
                </Badge>
              ))}
              {free.length > 0 &&
              group.hrefs.length < navigationLimits.pagesPerGroup ? (
                <Select
                  onValueChange={(value) => {
                    if (typeof value === "string")
                      change(group.id, (current) => ({
                        ...current,
                        hrefs: [...current.hrefs, value],
                      }))
                  }}
                  value={null}
                >
                  <SelectTrigger
                    aria-label={fillMessage(t("navigation.addPageTo"), {
                      name: group.name || String(index + 1),
                    })}
                    className="h-7 w-auto gap-1 border-dashed text-xs"
                    size="sm"
                  >
                    <SelectValue placeholder={t("navigation.addPage")} />
                  </SelectTrigger>
                  <SelectContent>
                    {free.map((page) => (
                      <SelectItem key={page.href} value={page.href}>
                        {t(page.label)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : null}
            </div>
          </section>
        ))}
        {groups.length < navigationLimits.groups ? (
          <Button
            onClick={() =>
              setGroups((current) => [
                ...current,
                {
                  id: `g${Date.now().toString(36)}`,
                  name: "",
                  labelKey: null,
                  hrefs: [],
                },
              ])
            }
            size="sm"
            type="button"
            variant="outline"
          >
            <FolderPlus aria-hidden="true" />
            {t("navigation.addGroup")}
          </Button>
        ) : null}
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
      </div>
      <DialogFooter className="m-0 flex-row items-center justify-between gap-2 border-t border-border/70 px-5 py-3 sm:justify-between">
        <Button
          disabled={isDefault || saveState.isLoading}
          onClick={() => void submit(null)}
          size="sm"
          type="button"
          variant="ghost"
        >
          <RotateCcw aria-hidden="true" />
          {t("navigation.restoreDefault")}
        </Button>
        <div className="flex gap-2">
          <Button onClick={onDone} size="sm" type="button" variant="outline">
            {t("common.cancel")}
          </Button>
          <Button
            disabled={saveState.isLoading}
            onClick={saveGroups}
            size="sm"
            type="button"
          >
            {t("common.save")}
          </Button>
        </div>
      </DialogFooter>
    </>
  )
}
