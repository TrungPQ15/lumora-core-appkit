"use client"

import { useState, type SubmitEvent } from "react"
import {
  Eye,
  EyeOff,
  KeyRound,
  MoreHorizontal,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react"
import {
  AgentConnectorAuthMode,
  type AgentPluginCatalogItem,
  type SaveAgentPluginCatalogEntryRequest,
} from "@trungpq15/lumora-ai-sdk"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Skeleton,
  Switch,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { PluginIcon } from "@trungpq15/lumora-core-web/features/agentManagement/components/agentConnectorsPanel"
import {
  useDeletePluginCatalogEntryMutation,
  useListPluginCatalogAdminQuery,
  useSavePluginCatalogEntryMutation,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type CatalogForm = Readonly<{
  key: string
  name: string
  publisher: string
  category: string
  serverUrl: string
  description: string
  iconUrl: string
  authMode: AgentConnectorAuthMode
  scopes: string
  appName: string
  isEnabled: boolean
}>

const emptyForm: CatalogForm = {
  key: "",
  name: "",
  publisher: "",
  category: "",
  serverUrl: "",
  description: "",
  iconUrl: "",
  authMode: AgentConnectorAuthMode.Personal,
  scopes: "",
  appName: "",
  isEnabled: true,
}

function formOf(item: AgentPluginCatalogItem): CatalogForm {
  return {
    key: item.key,
    name: item.name,
    publisher: item.publisher,
    category: item.category,
    serverUrl: item.serverUrl,
    description: item.description,
    iconUrl: item.iconUrl ?? "",
    authMode: item.authMode,
    scopes: item.scopes ?? "",
    appName: item.appName ?? "",
    isEnabled: item.isEnabled,
  }
}

/** Scopes and the sign-in app apply only when each person signs in. */
export function catalogRequest(
  form: CatalogForm
): SaveAgentPluginCatalogEntryRequest {
  const personal = form.authMode === AgentConnectorAuthMode.Personal
  return {
    key: form.key.trim(),
    name: form.name.trim(),
    publisher: form.publisher.trim(),
    category: form.category.trim(),
    serverUrl: form.serverUrl.trim(),
    description: form.description.trim(),
    authMode: form.authMode,
    scopes: personal
      ? form.scopes.split(/\s+/).filter(Boolean).join(" ") || null
      : null,
    appName: personal ? form.appName.trim().toLowerCase() || null : null,
    iconUrl: form.iconUrl.trim() || null,
    isEnabled: form.isEnabled,
  }
}

/**
 * Phase 22, Admin › Plugin catalog (platform-wide, CAN_MANAGE_PLUGIN_CATALOG): the plugins every workspace can add. Sign-in
 * apps for services that do not let Lumora register itself live in the server configuration; entries only name them.
 */
export function PluginCatalogPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  const catalog = useListPluginCatalogAdminQuery()
  const [save] = useSavePluginCatalogEntryMutation()
  const [remove, removeState] = useDeletePluginCatalogEntryMutation()
  const [editing, setEditing] = useState<{
    item: AgentPluginCatalogItem | null
    key: string
  } | null>(null)
  const [removing, setRemoving] = useState<AgentPluginCatalogItem | null>(null)
  if (!hasPermission(session, PermissionCode.PluginCatalogManage)) return null
  const items = catalog.data?.items ?? []
  const apps = catalog.data?.apps ?? []

  async function toggle(item: AgentPluginCatalogItem) {
    try {
      await save({
        id: item.id,
        body: catalogRequest({ ...formOf(item), isEnabled: !item.isEnabled }),
      }).unwrap()
      notify.success(
        item.isEnabled ? t("pluginCatalog.hidden") : t("pluginCatalog.shown")
      )
    } catch (error) {
      notify.error(getApiErrorMessage(error, t("pluginCatalog.saveFailed")))
    }
  }

  async function confirmRemove() {
    if (!removing) return
    try {
      await remove(removing.id).unwrap()
      notify.success(t("pluginCatalog.deleted"))
      setRemoving(null)
    } catch (error) {
      notify.error(getApiErrorMessage(error, t("pluginCatalog.saveFailed")))
    }
  }

  return (
    <div className="w-full space-y-4">
      <PageHeading title={t("nav.pluginCatalog")} />
      <section
        aria-labelledby="plugin-apps-title"
        className="rounded-lg border border-border bg-card px-4 py-3 sm:px-5"
      >
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground"
          >
            <KeyRound className="size-4" />
          </span>
          <div className="min-w-0 space-y-1.5">
            <h2
              className="text-sm font-semibold text-foreground"
              id="plugin-apps-title"
            >
              {t("pluginCatalog.appsTitle")}
            </h2>
            <p className="text-xs leading-5 text-muted-foreground">
              {t("pluginCatalog.appsHint")}
            </p>
            <p className="font-mono text-xs break-all text-muted-foreground">
              AgentPlugins:Apps:&lt;name&gt;:ClientId ·
              AgentPlugins:Apps:&lt;name&gt;:ClientSecret
            </p>
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <span>{t("pluginCatalog.appsConfigured")}</span>
              {apps.length ? (
                apps.map((name) => (
                  <Badge key={name} variant="secondary">
                    {name}
                  </Badge>
                ))
              ) : (
                <span>{t("pluginCatalog.appsNone")}</span>
              )}
            </div>
            {catalog.data?.redirectUri ? (
              <p className="text-xs leading-5 text-muted-foreground">
                {t("plugins.redirectHint")}{" "}
                <code className="rounded bg-muted px-1 py-0.5 font-mono break-all">
                  {catalog.data.redirectUri}
                </code>
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="plugin-list-title"
        className="overflow-hidden rounded-lg border border-border bg-card"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h2
              className="text-sm font-medium text-foreground"
              id="plugin-list-title"
            >
              {t("pluginCatalog.listTitle")}
            </h2>
            <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
              {t("pluginCatalog.description")}
            </p>
          </div>
          <Button
            className="shrink-0"
            onClick={() => setEditing({ item: null, key: "new" })}
            size="sm"
            type="button"
          >
            <Plus aria-hidden="true" />
            {t("pluginCatalog.add")}
          </Button>
        </div>
        {catalog.isLoading ? (
          <div aria-busy="true" className="space-y-2 p-4 sm:p-5" role="status">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : catalog.isError ? (
          <div
            className="flex flex-wrap items-center gap-3 px-4 py-4 text-sm text-destructive sm:px-5"
            role="alert"
          >
            {getApiErrorMessage(catalog.error, t("pluginCatalog.loadFailed"))}
            <Button
              onClick={() => void catalog.refetch()}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("agents.retry")}
            </Button>
          </div>
        ) : items.length === 0 ? (
          <p className="px-4 py-5 text-sm text-muted-foreground sm:px-5">
            {t("pluginCatalog.empty")}
          </p>
        ) : (
          <ul className="divide-y divide-border/70">
            {items.map((item) => (
              <li
                className="flex items-start justify-between gap-3 px-4 py-3 sm:px-5"
                key={item.id}
              >
                <PluginIcon iconUrl={item.iconUrl} name={item.name} />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-sm font-medium text-foreground">
                      {item.name}
                    </span>
                    {item.publisher ? (
                      <span className="text-xs text-muted-foreground">
                        {fillMessage(t("plugins.by"), {
                          publisher: item.publisher,
                        })}
                      </span>
                    ) : null}
                    {item.category ? (
                      <Badge variant="outline">{item.category}</Badge>
                    ) : null}
                    <Badge variant="secondary">
                      {item.authMode === AgentConnectorAuthMode.Personal
                        ? t("plugins.personalBadge")
                        : t("plugins.noSignIn")}
                    </Badge>
                    {item.appName ? (
                      <Badge
                        variant={
                          item.appConfigured ? "secondary" : "destructive"
                        }
                      >
                        {fillMessage(
                          t(
                            item.appConfigured
                              ? "pluginCatalog.appBadge"
                              : "pluginCatalog.appMissingBadge"
                          ),
                          { name: item.appName }
                        )}
                      </Badge>
                    ) : null}
                    {!item.isEnabled ? (
                      <Badge variant="outline">
                        {t("pluginCatalog.hiddenBadge")}
                      </Badge>
                    ) : null}
                  </div>
                  <p
                    className="truncate font-mono text-xs text-muted-foreground"
                    title={item.serverUrl}
                  >
                    {item.serverUrl}
                  </p>
                  {item.description ? (
                    <p className="text-xs leading-5 text-muted-foreground">
                      {item.description}
                    </p>
                  ) : null}
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        aria-label={`${t("common.moreActions")}: ${item.name}`}
                        className="text-muted-foreground hover:text-foreground data-popup-open:bg-muted"
                        size="icon-sm"
                        type="button"
                        variant="ghost"
                      />
                    }
                  >
                    <MoreHorizontal aria-hidden="true" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 p-1">
                    <DropdownMenuItem
                      className="gap-2 px-2 py-1.5"
                      onClick={() => setEditing({ item, key: item.id })}
                    >
                      <Pencil aria-hidden="true" />
                      {t("common.edit")}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="gap-2 px-2 py-1.5"
                      onClick={() => void toggle(item)}
                    >
                      {item.isEnabled ? (
                        <>
                          <EyeOff aria-hidden="true" />
                          {t("pluginCatalog.hide")}
                        </>
                      ) : (
                        <>
                          <Eye aria-hidden="true" />
                          {t("pluginCatalog.show")}
                        </>
                      )}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="gap-2 px-2 py-1.5"
                      onClick={() => setRemoving(item)}
                      variant="destructive"
                    >
                      <Trash2 aria-hidden="true" />
                      {t("common.delete")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            ))}
          </ul>
        )}
      </section>

      {editing ? (
        <CatalogEntryDialog
          apps={apps}
          item={editing.item}
          key={editing.key}
          onClose={() => setEditing(null)}
        />
      ) : null}
      <AlertDialog
        onOpenChange={(open) => {
          if (!open) setRemoving(null)
        }}
        open={removing !== null}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("pluginCatalog.deleteTitle")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {fillMessage(t("pluginCatalog.deleteConfirm"), {
                name: removing?.name ?? "",
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              disabled={removeState.isLoading}
              loading={removeState.isLoading}
              onClick={() => {
                void confirmRemove()
              }}
              variant="destructive"
            >
              {t("common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function CatalogEntryDialog({
  item,
  apps,
  onClose,
}: Readonly<{
  item: AgentPluginCatalogItem | null
  apps: readonly string[]
  onClose: () => void
}>) {
  const { t } = useLocale()
  const [save, saveState] = useSavePluginCatalogEntryMutation()
  const [form, setForm] = useState<CatalogForm>(() =>
    item ? formOf(item) : emptyForm
  )
  const [error, setError] = useState<string | null>(null)
  const personal = form.authMode === AgentConnectorAuthMode.Personal
  const set = <Key extends keyof CatalogForm>(
    key: Key,
    value: CatalogForm[Key]
  ) => setForm((current) => ({ ...current, [key]: value }))

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    try {
      await save({ id: item?.id ?? null, body: catalogRequest(form) }).unwrap()
      notify.success(t("pluginCatalog.saved"))
      onClose()
    } catch (failure) {
      setError(getApiErrorMessage(failure, t("pluginCatalog.saveFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {item ? t("pluginCatalog.editTitle") : t("pluginCatalog.addTitle")}
          </DialogTitle>
          <DialogDescription>
            {t("pluginCatalog.dialogDescription")}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            void submit(event)
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="catalog-name">{t("connectors.name")}</Label>
              <Input
                id="catalog-name"
                maxLength={100}
                onChange={(event) => set("name", event.target.value)}
                required
                value={form.name}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="catalog-key">{t("pluginCatalog.key")}</Label>
              <Input
                className="font-mono"
                id="catalog-key"
                maxLength={40}
                onChange={(event) => set("key", event.target.value)}
                pattern="[a-z][a-z0-9_]{0,39}"
                required
                value={form.key}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="catalog-publisher">
                {t("plugins.publisher")}
              </Label>
              <Input
                id="catalog-publisher"
                maxLength={100}
                onChange={(event) => set("publisher", event.target.value)}
                value={form.publisher}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="catalog-category">{t("plugins.category")}</Label>
              <Input
                id="catalog-category"
                maxLength={40}
                onChange={(event) => set("category", event.target.value)}
                value={form.category}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="catalog-url">{t("connectors.url")}</Label>
            <Input
              className="font-mono"
              id="catalog-url"
              maxLength={500}
              onChange={(event) => set("serverUrl", event.target.value)}
              placeholder="https://"
              required
              type="url"
              value={form.serverUrl}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="catalog-description">
              {t("connectors.description")}
            </Label>
            <Textarea
              id="catalog-description"
              maxLength={500}
              onChange={(event) => set("description", event.target.value)}
              rows={2}
              value={form.description}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="catalog-icon">{t("plugins.icon")}</Label>
            <Input
              className="font-mono"
              id="catalog-icon"
              maxLength={500}
              onChange={(event) => set("iconUrl", event.target.value)}
              placeholder="https://"
              type="url"
              value={form.iconUrl}
            />
          </div>
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">
              {t("plugins.signIn")}
            </legend>
            <RadioGroup
              className="grid gap-2"
              onValueChange={(value) =>
                set("authMode", value as AgentConnectorAuthMode)
              }
              value={form.authMode}
            >
              {[
                AgentConnectorAuthMode.Personal,
                AgentConnectorAuthMode.Shared,
              ].map((mode) => (
                <label
                  className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 has-data-checked:border-primary"
                  key={mode}
                >
                  <RadioGroupItem className="mt-0.5" value={mode} />
                  <span className="text-sm">
                    {mode === AgentConnectorAuthMode.Personal
                      ? t("plugins.signInPersonal")
                      : t("plugins.signInShared")}
                  </span>
                </label>
              ))}
            </RadioGroup>
          </fieldset>
          {personal ? (
            <div className="grid gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="catalog-app">{t("plugins.app")}</Label>
                <Input
                  className="font-mono"
                  id="catalog-app"
                  list="catalog-app-names"
                  maxLength={40}
                  onChange={(event) => set("appName", event.target.value)}
                  placeholder={t("plugins.appAuto")}
                  value={form.appName}
                />
                <datalist id="catalog-app-names">
                  {apps.map((name) => (
                    <option key={name} value={name} />
                  ))}
                </datalist>
                <p className="text-xs leading-5 text-muted-foreground">
                  {t("pluginCatalog.appFieldHint")}
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="catalog-scopes">{t("plugins.scopes")}</Label>
                <Textarea
                  className="min-h-16 font-mono text-xs"
                  id="catalog-scopes"
                  maxLength={1000}
                  onChange={(event) => set("scopes", event.target.value)}
                  placeholder={t("plugins.scopesAll")}
                  value={form.scopes}
                />
                <p className="text-xs leading-5 text-muted-foreground">
                  {t("plugins.scopesHint")}
                </p>
              </div>
            </div>
          ) : null}
          <label className="flex items-center justify-between gap-3 rounded-lg border border-border p-3">
            <span className="text-sm">{t("pluginCatalog.visible")}</span>
            <Switch
              checked={form.isEnabled}
              onCheckedChange={(checked) => set("isEnabled", checked)}
            />
          </label>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <DialogFooter>
            <Button onClick={onClose} type="button" variant="outline">
              {t("common.cancel")}
            </Button>
            <Button
              disabled={saveState.isLoading}
              loading={saveState.isLoading}
              type="submit"
            >
              {item ? t("common.save") : t("pluginCatalog.add")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
