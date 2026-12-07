"use client"

import { useId, useState, type FormEvent } from "react"
import {
  ArrowDown,
  ArrowUp,
  Plus,
  RefreshCw,
  Search,
  Tag,
  Trash2,
  Wrench,
} from "lucide-react"
import {
  Badge,
  Button,
  Checkbox,
  Input,
  Label,
  Skeleton,
  Switch,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useGetTenantAgentSettingsQuery,
  useUpdateTenantAgentCategoriesMutation,
  useUpdateTenantAgentFunctionsMutation,
} from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"
import {
  agentCategoryLimits,
  type TenantAgentSettings,
  type UpdateTenantAgentCategories,
  type UpdateTenantAgentFunctions,
} from "@trungpq15/lumora-core-web/features/tenantManagement/model/tenantContracts"
import {
  categoryDraftError,
  moveDraft,
  removedAgentCount,
  type CategoryDraft,
} from "@trungpq15/lumora-core-web/features/tenantManagement/model/tenantAgentCategories"
import { functionLabels } from "@trungpq15/lumora-core-web/features/agentManagement/model/agentFunctionLabels"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** A tenant's agent categories and the function tools its agents may call. */
export function TenantAgentSettingsPanel({
  tenantId,
  canManage,
}: Readonly<{ tenantId: string; canManage: boolean }>) {
  const { t } = useLocale()
  const settings = useGetTenantAgentSettingsQuery(tenantId)
  const [saveCategories] = useUpdateTenantAgentCategoriesMutation()
  const [saveFunctions] = useUpdateTenantAgentFunctionsMutation()

  if (settings.isLoading) {
    return (
      <div aria-busy="true" className="space-y-4" role="status">
        <span className="sr-only">{t("tenants.agentLoading")}</span>
        {Array.from({ length: 2 }, (_, index) => (
          <Skeleton className="h-40 w-full rounded-lg" key={index} />
        ))}
      </div>
    )
  }
  if (settings.isError || !settings.data) {
    return (
      <div
        className="flex flex-wrap items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        role="alert"
      >
        {getApiErrorMessage(settings.error, t("tenants.agentLoadFailed"))}
        <Button
          onClick={() => void settings.refetch()}
          size="sm"
          type="button"
          variant="outline"
        >
          {t("tenants.agentRetry")}
        </Button>
      </div>
    )
  }

  return (
    <AgentSettingsEditors
      canManage={canManage}
      saveCategories={(body) => saveCategories({ tenantId, body }).unwrap()}
      saveFunctions={(body) => saveFunctions({ tenantId, body }).unwrap()}
      settings={settings.data}
    />
  )
}

/**
 * The category list and tool picker for any target: a tenant (platform admin) or the current workspace (Settings).
 * Each editor remounts with the saved values after a save.
 */
export function AgentSettingsEditors({
  settings,
  canManage,
  saveCategories,
  saveFunctions,
  only,
}: Readonly<{
  settings: TenantAgentSettings
  canManage: boolean
  saveCategories: (body: UpdateTenantAgentCategories) => Promise<unknown>
  saveFunctions: (body: UpdateTenantAgentFunctions) => Promise<unknown>
  /** One editor alone, for a tab that shows only categories or only tools. */
  only?: "categories" | "functions"
}>) {
  const categoriesKey = settings.categories
    .map((category) => `${category.id}:${category.name}`)
    .join("|")
  const functionsKey =
    settings.allowedFunctions === null
      ? "all"
      : settings.allowedFunctions.join("|")
  return (
    <div className="space-y-4">
      {only !== "functions" ? (
        <CategoriesEditor
          canManage={canManage}
          key={categoriesKey}
          onSave={saveCategories}
          settings={settings}
        />
      ) : null}
      {only !== "categories" ? (
        <FunctionsEditor
          canManage={canManage}
          key={functionsKey}
          onSave={saveFunctions}
          settings={settings}
        />
      ) : null}
    </div>
  )
}

function SectionHeader({
  title,
  description,
  meta,
}: Readonly<{
  icon?: React.ReactNode
  title: string
  description: string
  meta?: React.ReactNode
}>) {
  return (
    // 2026-12-07: no icon tile; every agent settings panel has the same plain header (the icon stays in the
    // signature for callers and is not drawn).
    <div className="flex items-start gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-medium text-foreground">{title}</h3>
        <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
          {description}
        </p>
      </div>
      {meta}
    </div>
  )
}

function CategoriesEditor({
  settings,
  canManage,
  onSave,
}: Readonly<{
  settings: TenantAgentSettings
  canManage: boolean
  onSave: (body: UpdateTenantAgentCategories) => Promise<unknown>
}>) {
  const { t } = useLocale()
  const newId = useId()
  const initial: CategoryDraft[] = settings.categories.map((category) => ({
    key: category.id,
    id: category.id,
    name: category.name,
  }))
  const [drafts, setDrafts] = useState(initial)
  const [newName, setNewName] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const dirty =
    JSON.stringify(drafts.map(({ id, name }) => [id, name.trim()])) !==
    JSON.stringify(initial.map(({ id, name }) => [id, name]))
  const orphaned = removedAgentCount(settings.categories, drafts)
  const full = drafts.length >= agentCategoryLimits.maxCategories

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = newName.trim()
    if (!name || full) return
    setDrafts((current) => [
      ...current,
      { key: `new-${crypto.randomUUID()}`, id: null, name },
    ])
    setNewName("")
    setError("")
  }

  async function submit() {
    const problem = categoryDraftError(drafts)
    if (problem) {
      setError(t(problem))
      return
    }
    setError("")
    setSaving(true)
    try {
      await onSave({
        categories: drafts.map(({ id, name }) => ({ id, name: name.trim() })),
      })
    } catch (saveError: unknown) {
      setError(getApiErrorMessage(saveError, t("tenants.agentSaveFailed")))
    } finally {
      setSaving(false)
    }
  }

  if (!canManage) {
    return (
      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <SectionHeader
          description={t("tenants.agentCategoriesHint")}
          icon={<Tag />}
          title={t("tenants.agentCategories")}
        />
        <div className="flex flex-wrap gap-1.5 px-4 py-4 sm:px-5">
          {settings.categories.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("tenants.agentNoCategories")}
            </p>
          ) : (
            settings.categories.map((category) => (
              <Badge key={category.id} variant="muted">
                {category.name}
              </Badge>
            ))
          )}
        </div>
      </section>
    )
  }

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <SectionHeader
        description={t("tenants.agentCategoriesHint")}
        icon={<Tag />}
        meta={
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
            {drafts.length}/{agentCategoryLimits.maxCategories}
          </span>
        }
        title={t("tenants.agentCategories")}
      />
      <ol className="divide-y divide-border/60 px-4 sm:px-5">
        {drafts.length === 0 ? (
          <li className="py-4 text-sm text-muted-foreground">
            {t("tenants.agentNoCategories")}
          </li>
        ) : null}
        {drafts.map((draft, index) => {
          const saved = settings.categories.find(
            (category) => category.id === draft.id
          )
          const label = draft.name.trim() || t("tenants.agentCategoryName")
          return (
            <li className="flex items-center gap-2 py-2" key={draft.key}>
              <Input
                aria-label={`${t("tenants.agentCategoryName")} ${index + 1}`}
                className="h-9 min-w-0 flex-1"
                maxLength={agentCategoryLimits.maxNameLength}
                onChange={(event) => {
                  const name = event.target.value
                  setDrafts((current) =>
                    current.map((item) =>
                      item.key === draft.key ? { ...item, name } : item
                    )
                  )
                }}
                value={draft.name}
              />
              {saved && saved.agentCount > 0 ? (
                <span className="hidden shrink-0 text-xs tabular-nums text-muted-foreground sm:inline">
                  {t("tenants.agentCount").replace(
                    "{count}",
                    String(saved.agentCount)
                  )}
                </span>
              ) : null}
              {draft.id === null ? (
                <Badge className="shrink-0" variant="info">
                  {t("tenants.agentNew")}
                </Badge>
              ) : null}
              <div className="flex shrink-0 items-center">
                <Button
                  aria-label={`${t("tenants.agentMoveUp")}: ${label}`}
                  disabled={index === 0}
                  onClick={() =>
                    setDrafts((current) => moveDraft(current, index, -1))
                  }
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <ArrowUp aria-hidden="true" />
                </Button>
                <Button
                  aria-label={`${t("tenants.agentMoveDown")}: ${label}`}
                  disabled={index === drafts.length - 1}
                  onClick={() =>
                    setDrafts((current) => moveDraft(current, index, 1))
                  }
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <ArrowDown aria-hidden="true" />
                </Button>
                <Button
                  aria-label={`${t("common.delete")}: ${label}`}
                  className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  onClick={() =>
                    setDrafts((current) =>
                      current.filter((item) => item.key !== draft.key)
                    )
                  }
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </div>
            </li>
          )
        })}
      </ol>
      <form
        className="flex items-center gap-2 border-t border-border/60 px-4 py-3 sm:px-5"
        onSubmit={add}
      >
        <Label className="sr-only" htmlFor={`${newId}-new`}>
          {t("tenants.agentNewCategory")}
        </Label>
        <Input
          className="h-9 min-w-0 flex-1"
          disabled={full}
          id={`${newId}-new`}
          maxLength={agentCategoryLimits.maxNameLength}
          onChange={(event) => setNewName(event.target.value)}
          placeholder={t("tenants.agentNewCategory")}
          value={newName}
        />
        <Button
          disabled={!newName.trim() || full}
          type="submit"
          variant="outline"
        >
          <Plus aria-hidden="true" />
          {t("tenants.agentAdd")}
        </Button>
      </form>
      {dirty || error ? (
        <div className="flex flex-col gap-2 border-t border-border/70 bg-muted/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p
            className={`text-xs leading-5 ${error ? "text-destructive" : "text-muted-foreground"}`}
            role={error ? "alert" : undefined}
          >
            {error ||
              (orphaned > 0
                ? t("tenants.agentRemovedWarning").replace(
                    "{count}",
                    String(orphaned)
                  )
                : t("tenants.agentUnsaved"))}
          </p>
          <div className="flex shrink-0 gap-2">
            <Button
              disabled={saving}
              onClick={() => {
                setDrafts(initial)
                setError("")
              }}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("tenants.agentDiscard")}
            </Button>
            <Button
              disabled={saving || !dirty}
              onClick={() => void submit()}
              size="sm"
              type="button"
            >
              {saving ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {t("tenants.agentSaveCategories")}
            </Button>
          </div>
        </div>
      ) : null}
    </section>
  )
}

function FunctionsEditor({
  settings,
  canManage,
  onSave,
}: Readonly<{
  settings: TenantAgentSettings
  canManage: boolean
  onSave: (body: UpdateTenantAgentFunctions) => Promise<unknown>
}>) {
  const { t } = useLocale()
  const id = useId()
  const [allowAll, setAllowAll] = useState(settings.allowedFunctions === null)
  const [selected, setSelected] = useState<readonly string[]>(
    settings.allowedFunctions ?? settings.functions.map((tool) => tool.apiName)
  )
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const [query, setQuery] = useState("")
  const savedAllowed = settings.allowedFunctions
  const nameOf = (tool: TenantAgentSettings["functions"][number]) =>
    functionLabels[tool.apiName]
      ? t(functionLabels[tool.apiName]!.name)
      : tool.displayName
  const term = query.trim().toLowerCase()
  const shown = settings.functions.filter(
    (tool) =>
      !term ||
      nameOf(tool).toLowerCase().includes(term) ||
      tool.apiName.toLowerCase().includes(term)
  )
  const dirty = allowAll
    ? savedAllowed !== null
    : savedAllowed === null ||
      [...selected].sort().join("|") !== [...savedAllowed].sort().join("|")
  const offered = allowAll ? settings.functions.length : selected.length
  const offeredTools = settings.functions.filter(
    (tool) => savedAllowed === null || savedAllowed.includes(tool.apiName)
  )

  async function submit() {
    setError("")
    setSaving(true)
    try {
      await onSave({ allowedFunctions: allowAll ? null : [...selected] })
    } catch (saveError: unknown) {
      setError(getApiErrorMessage(saveError, t("tenants.agentSaveFailed")))
    } finally {
      setSaving(false)
    }
  }

  const meta = (
    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
      {offered}/{settings.functions.length}
    </span>
  )
  if (!canManage) {
    return (
      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <SectionHeader
          description={t("tenants.agentFunctionsHint")}
          icon={<Wrench />}
          meta={meta}
          title={t("tenants.agentFunctions")}
        />
        <div className="flex flex-wrap gap-1.5 px-4 py-4 sm:px-5">
          {offeredTools.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("tenants.agentNoFunctions")}
            </p>
          ) : (
            offeredTools.map((tool) => (
              <Badge key={tool.apiName} variant="muted">
                {functionLabels[tool.apiName]
                  ? t(functionLabels[tool.apiName]!.name)
                  : tool.displayName}
              </Badge>
            ))
          )}
        </div>
      </section>
    )
  }

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <SectionHeader
        description={t("tenants.agentFunctionsHint")}
        icon={<Wrench />}
        meta={meta}
        title={t("tenants.agentFunctions")}
      />
      <div className="flex items-center justify-between gap-3 border-b border-border/60 px-4 py-3 sm:px-5">
        <Label className="text-sm" htmlFor={`${id}-all`}>
          {t("tenants.agentAllowAll")}
        </Label>
        <Switch
          checked={allowAll}
          id={`${id}-all`}
          onCheckedChange={(checked) => {
            setAllowAll(checked)
            setError("")
          }}
        />
      </div>
      {settings.functions.length > 5 ? (
        <div className="relative border-b border-border/60 px-4 py-2.5 sm:px-5">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-7 size-3.5 -translate-y-1/2 text-muted-foreground sm:left-8"
          />
          <Input
            aria-label={t("tenants.agentSearchTools")}
            className="h-9 pl-9"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("tenants.agentSearchTools")}
            type="search"
            value={query}
          />
        </div>
      ) : null}
      <ul className="divide-y divide-border/60 px-4 sm:px-5">
        {shown.length === 0 ? (
          <li className="py-4 text-sm text-muted-foreground">
            {t("tenants.agentNoToolMatches")}
          </li>
        ) : null}
        {shown.map((tool) => {
          const checked = allowAll || selected.includes(tool.apiName)
          const checkboxId = `${id}-${tool.apiName}`
          return (
            <li className="flex items-start gap-3 py-2.5" key={tool.apiName}>
              <Checkbox
                checked={checked}
                className="mt-0.5"
                disabled={allowAll}
                id={checkboxId}
                onCheckedChange={(value) =>
                  setSelected((current) =>
                    value === true
                      ? [
                          ...current.filter((name) => name !== tool.apiName),
                          tool.apiName,
                        ]
                      : current.filter((name) => name !== tool.apiName)
                  )
                }
              />
              <Label
                className={`grid min-w-0 flex-1 gap-0.5 font-normal ${allowAll ? "opacity-70" : ""}`}
                htmlFor={checkboxId}
              >
                <span className="flex flex-wrap items-baseline gap-x-2 text-sm font-medium text-foreground">
                  {functionLabels[tool.apiName]
                    ? t(functionLabels[tool.apiName]!.name)
                    : tool.displayName}
                  <span className="font-mono text-xs font-normal text-muted-foreground">
                    {tool.apiName}
                  </span>
                </span>
                <span className="line-clamp-2 text-xs leading-5 text-muted-foreground">
                  {functionLabels[tool.apiName]
                    ? t(functionLabels[tool.apiName]!.description)
                    : tool.description}
                </span>
              </Label>
            </li>
          )
        })}
      </ul>
      {dirty || error ? (
        <div className="flex flex-col gap-2 border-t border-border/70 bg-muted/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p
            className={`text-xs leading-5 ${error ? "text-destructive" : "text-muted-foreground"}`}
            role={error ? "alert" : undefined}
          >
            {error ||
              t(
                (!allowAll && selected.length === 0
                  ? "tenants.agentNoToolsWarning"
                  : "tenants.agentFunctionsUnsaved") satisfies MessageKey
              )}
          </p>
          <div className="flex shrink-0 gap-2">
            <Button
              disabled={saving}
              onClick={() => {
                setAllowAll(savedAllowed === null)
                setSelected(
                  savedAllowed ?? settings.functions.map((tool) => tool.apiName)
                )
                setError("")
              }}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("tenants.agentDiscard")}
            </Button>
            <Button
              disabled={saving || !dirty}
              onClick={() => void submit()}
              size="sm"
              type="button"
            >
              {saving ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {t("tenants.agentSaveFunctions")}
            </Button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
