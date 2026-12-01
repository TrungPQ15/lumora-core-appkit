"use client"

import { useState, type ReactNode, type SubmitEvent } from "react"
import {
  BookOpen,
  LayoutGrid,
  MoreHorizontal,
  Pencil,
  Plug,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react"
import { SkillImportDialog } from "@trungpq15/lumora-core-web/features/agentManagement/components/skillImportDialog"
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
  Checkbox,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Switch,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  AgentConnectorApprovalMode,
  AgentConnectorAuthMode,
  type AgentConnector,
  type AgentPluginCatalogEntry,
} from "@trungpq15/lumora-ai-sdk"
import { SkillsEditor } from "@trungpq15/lumora-core-web/features/agentManagement/components/agentConversationFields"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import {
  useCreateAgentConnectorMutation,
  useDeleteAgentConnectorMutation,
  useGetPluginCatalogQuery,
  useListAgentConnectorsQuery,
  useUpdateAgentConnectorMutation,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import {
  catalogForm,
  connectorForm,
  connectorRequest,
  emptyConnectorForm,
  suggestConnectorLabel,
  type ConnectorForm,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentConnectorForm"

// The Select item that lets Lumora register itself (no configured app).
const autoApp = "__auto"

/** Phase 20: a plugin's icon: the administrator's image, else its first letter (no logos are bundled). */
export function PluginIcon({
  name,
  iconUrl,
  size = "md",
}: Readonly<{ name: string; iconUrl?: string | null; size?: "sm" | "md" }>) {
  const box = size === "sm" ? "size-6 text-xs" : "size-8 text-sm"
  // eslint-disable-next-line @next/next/no-img-element -- an administrator's external icon address, shown as it is
  return iconUrl ? (
    <img
      alt=""
      className={`${box} shrink-0 rounded-md border border-border bg-background object-contain`}
      src={iconUrl}
    />
  ) : (
    <span
      aria-hidden="true"
      className={`${box} grid shrink-0 place-items-center rounded-md bg-muted font-semibold text-muted-foreground`}
    >
      {name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  )
}

// Phase 19: how calls wait for the person, as a coding assistant's permission modes.
const approvalModes = [
  AgentConnectorApprovalMode.Assisted,
  AgentConnectorApprovalMode.Ask,
  AgentConnectorApprovalMode.AllowAll,
]
const approvalLabels: Readonly<
  Record<
    AgentConnectorApprovalMode,
    Readonly<{ name: MessageKey; description: MessageKey }>
  >
> = {
  [AgentConnectorApprovalMode.Assisted]: {
    name: "connectors.approvalAssisted",
    description: "connectors.approvalAssistedHint",
  },
  [AgentConnectorApprovalMode.Ask]: {
    name: "connectors.approvalAsk",
    description: "connectors.approvalAskHint",
  },
  [AgentConnectorApprovalMode.AllowAll]: {
    name: "connectors.approvalAllowAll",
    description: "connectors.approvalAllowAllHint",
  },
}

/** The API's limit on connectors per agent. */
export const MAX_AGENT_CONNECTORS = 5

/**
 * Settings > Agents: the workspace's MCP connectors as a list with a ⋯ menu per row; people who manage agent tools add,
 * change and remove them in a dialog. Tokens are never shown again once saved.
 */
export function AgentConnectorsCard({
  canManage,
  limitSetting,
}: Readonly<{
  canManage: boolean
  /** The workspace's limit on each person's own plugins, shown above the list. */
  limitSetting?: ReactNode
}>) {
  const { t } = useLocale()
  const connectors = useListAgentConnectorsQuery()
  // Phase 20: a stored plugin, or a new one (empty or prefilled from the catalog).
  const [editing, setEditing] = useState<{
    connector: AgentConnector | null
    initial?: ConnectorForm
    key: string
  } | null>(null)
  const [browsing, setBrowsing] = useState(false)
  const [importingSkills, setImportingSkills] = useState(false)
  const [removing, setRemoving] = useState<AgentConnector | null>(null)
  const [remove, removeState] = useDeleteAgentConnectorMutation()
  const items = connectors.data ?? []

  async function confirmRemove() {
    if (!removing) return
    try {
      await remove(removing.id).unwrap()
      notify.success(t("connectors.deleted"))
      setRemoving(null)
    } catch (error) {
      notify.error(getApiErrorMessage(error, t("connectors.saveFailed")))
    }
  }

  return (
    <section
      aria-labelledby="agent-connectors-title"
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground"
          >
            <Plug className="size-4" />
          </span>
          <div className="min-w-0">
            <h2
              className="text-sm font-semibold text-foreground"
              id="agent-connectors-title"
            >
              {t("connectors.title")}
            </h2>
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
              {t("connectors.description")}
            </p>
          </div>
        </div>
        {canManage ? (
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => setBrowsing(true)} size="sm" type="button">
              <LayoutGrid aria-hidden="true" />
              {t("plugins.fromCatalog")}
            </Button>
            <Button
              onClick={() => setImportingSkills(true)}
              size="sm"
              type="button"
              variant="outline"
            >
              <BookOpen aria-hidden="true" />
              {t("skills.importButton")}
            </Button>
            <Button
              onClick={() => setEditing({ connector: null, key: "new" })}
              size="sm"
              type="button"
              variant="outline"
            >
              <Plus aria-hidden="true" />
              {t("connectors.add")}
            </Button>
          </div>
        ) : null}
      </header>
      {limitSetting}
      {connectors.isLoading ? (
        <div aria-busy="true" className="space-y-2 p-4 sm:p-5" role="status">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : connectors.isError ? (
        <div
          className="flex flex-wrap items-center gap-3 px-4 py-4 text-sm text-destructive sm:px-5"
          role="alert"
        >
          {getApiErrorMessage(connectors.error, t("connectors.loadFailed"))}
          <Button
            onClick={() => void connectors.refetch()}
            size="sm"
            type="button"
            variant="outline"
          >
            {t("agents.retry")}
          </Button>
        </div>
      ) : items.length === 0 ? (
        <p className="px-4 py-5 text-sm text-muted-foreground sm:px-5">
          {t("connectors.empty")}
        </p>
      ) : (
        <ul className="divide-y divide-border/70">
          {items.map((connector) => (
            <li
              className="flex items-start justify-between gap-3 px-4 py-3 sm:px-5"
              key={connector.id}
            >
              <PluginIcon iconUrl={connector.iconUrl} name={connector.name} />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate text-sm font-medium text-foreground">
                    {connector.name}
                  </span>
                  {connector.publisher ? (
                    <span className="text-xs text-muted-foreground">
                      {fillMessage(t("plugins.by"), {
                        publisher: connector.publisher,
                      })}
                    </span>
                  ) : null}
                  {connector.authMode === AgentConnectorAuthMode.Personal ? (
                    <Badge variant="secondary">
                      {t("plugins.personalBadge")}
                    </Badge>
                  ) : null}
                  {connector.skills?.length ? (
                    <Badge variant="outline">
                      {fillMessage(t("plugins.skillsBadge"), {
                        count: connector.skills.length,
                      })}
                    </Badge>
                  ) : null}
                  {connector.skills?.[0]?.license ? (
                    <Badge
                      variant="secondary"
                      title={connector.skills[0].license}
                    >
                      {t("skills.licensed")}
                    </Badge>
                  ) : null}
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
                    {connector.label}
                  </code>
                  {!connector.isEnabled ? (
                    <Badge variant="outline">{t("connectors.off")}</Badge>
                  ) : null}
                  <Badge variant="secondary">
                    {connector.readOnlyOnly
                      ? t("connectors.readOnlyBadge")
                      : // No list means every tool the server has.
                        connector.allowedTools.length === 0
                        ? t("connectors.allToolsBadge")
                        : fillMessage(t("connectors.toolsBadge"), {
                            count: connector.allowedTools.length,
                          })}
                  </Badge>
                  {connector.hasToken ? (
                    <Badge variant="outline">
                      {t("connectors.tokenBadge")}
                    </Badge>
                  ) : null}
                  <Badge
                    variant={
                      connector.approvalMode ===
                      AgentConnectorApprovalMode.AllowAll
                        ? "warning"
                        : "outline"
                    }
                  >
                    {t(approvalLabels[connector.approvalMode].name)}
                  </Badge>
                </div>
                {connector.description ? (
                  <p className="text-xs leading-5 text-muted-foreground">
                    {connector.description}
                  </p>
                ) : null}
              </div>
              {canManage ? (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        aria-label={`${t("common.moreActions")}: ${connector.name}`}
                        className="text-muted-foreground hover:text-foreground data-popup-open:bg-muted"
                        size="icon-sm"
                        type="button"
                        variant="ghost"
                      />
                    }
                  >
                    <MoreHorizontal aria-hidden="true" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44 p-1">
                    <DropdownMenuItem
                      className="gap-2 px-2 py-1.5"
                      onClick={() =>
                        setEditing({ connector, key: connector.id })
                      }
                    >
                      <Pencil aria-hidden="true" />
                      {t("common.edit")}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="gap-2 px-2 py-1.5"
                      onClick={() => setRemoving(connector)}
                      variant="destructive"
                    >
                      <Trash2 aria-hidden="true" />
                      {t("common.delete")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : null}
            </li>
          ))}
        </ul>
      )}
      {editing ? (
        <ConnectorDialog
          connector={editing.connector}
          initial={editing.initial}
          key={editing.key}
          onClose={() => setEditing(null)}
        />
      ) : null}
      {importingSkills ? (
        <SkillImportDialog onClose={() => setImportingSkills(false)} />
      ) : null}
      {browsing ? (
        <PluginCatalogDialog
          added={items}
          onClose={() => setBrowsing(false)}
          onPick={(entry) => {
            setBrowsing(false)
            setEditing({
              connector: null,
              initial: catalogForm(
                entry,
                items.map((item) => item.label)
              ),
              key: `catalog-${entry.key}`,
            })
          }}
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
            <AlertDialogTitle>{t("connectors.deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>
              {fillMessage(t("connectors.deleteConfirm"), {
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
    </section>
  )
}

/** Phase 20: the catalog of known public MCP servers, searchable and filtered by category; picking one opens the form prefilled. */
function PluginCatalogDialog({
  added,
  onClose,
  onPick,
}: Readonly<{
  added: readonly AgentConnector[]
  onClose: () => void
  onPick: (entry: AgentPluginCatalogEntry) => void
}>) {
  const { t } = useLocale()
  const catalog = useGetPluginCatalogQuery()
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string | null>(null)
  const entries = catalog.data?.entries ?? []
  const categories = [...new Set(entries.map((entry) => entry.category))].sort()
  const words = query.trim().toLowerCase()
  const shown = entries.filter(
    (entry) =>
      (!category || entry.category === category) &&
      (!words ||
        `${entry.name} ${entry.publisher} ${entry.description}`
          .toLowerCase()
          .includes(words))
  )

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("plugins.catalogTitle")}</DialogTitle>
          <DialogDescription>
            {t("plugins.catalogDescription")}
          </DialogDescription>
        </DialogHeader>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={t("common.search")}
            className="pl-8"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("common.search")}
            value={query}
          />
        </div>
        <div
          aria-label={t("plugins.category")}
          className="flex flex-wrap gap-1.5"
          role="group"
        >
          <Button
            aria-pressed={category === null}
            onClick={() => setCategory(null)}
            size="sm"
            type="button"
            variant={category === null ? "default" : "outline"}
          >
            {t("common.all")}
          </Button>
          {categories.map((name) => (
            <Button
              aria-pressed={category === name}
              key={name}
              onClick={() => setCategory(name)}
              size="sm"
              type="button"
              variant={category === name ? "default" : "outline"}
            >
              {name}
            </Button>
          ))}
        </div>
        {catalog.isLoading ? (
          <Skeleton className="h-24 w-full" />
        ) : catalog.isError ? (
          <p className="text-sm text-destructive" role="alert">
            {getApiErrorMessage(catalog.error, t("connectors.loadFailed"))}
          </p>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2">
            {shown.map((entry) => {
              const isAdded = added.some(
                (item) => item.serverUrl === entry.serverUrl
              )
              // Phase 22: a service without self-registration needs its app in the server configuration first.
              const appMissing =
                Boolean(entry.appName) &&
                !(catalog.data?.apps ?? []).includes(entry.appName!)
              return (
                <li
                  className="flex items-start gap-3 rounded-lg border border-border p-3"
                  key={entry.key}
                >
                  <PluginIcon iconUrl={entry.iconUrl} name={entry.name} />
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      {entry.name}
                    </p>
                    <p className="text-xs leading-5 text-muted-foreground">
                      {entry.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {fillMessage(t("plugins.by"), {
                        publisher: entry.publisher,
                      })}{" "}
                      ·{" "}
                      {entry.authMode === AgentConnectorAuthMode.Personal
                        ? entry.needsRegisteredApp
                          ? t("plugins.needsApp")
                          : t("plugins.personalBadge")
                        : t("plugins.noSignIn")}
                    </p>
                    {appMissing ? (
                      <p className="text-xs leading-5 text-warning-foreground">
                        {fillMessage(t("plugins.appMissing"), {
                          name: entry.appName ?? "",
                        })}
                      </p>
                    ) : null}
                  </div>
                  <Button
                    aria-label={`${t("plugins.add")}: ${entry.name}`}
                    disabled={isAdded || appMissing}
                    onClick={() => onPick(entry)}
                    size="sm"
                    type="button"
                    variant="outline"
                  >
                    {isAdded ? (
                      t("plugins.added")
                    ) : (
                      <>
                        <Plus aria-hidden="true" />
                        {t("plugins.add")}
                      </>
                    )}
                  </Button>
                </li>
              )
            })}
          </ul>
        )}
        {catalog.data?.redirectUri ? (
          <p className="text-xs leading-5 text-muted-foreground">
            {t("plugins.redirectHint")}{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono break-all">
              {catalog.data.redirectUri}
            </code>
          </p>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

function ConnectorDialog({
  connector,
  initial,
  onClose,
}: Readonly<{
  connector: AgentConnector | null
  initial?: ConnectorForm
  onClose: () => void
}>) {
  const { t } = useLocale()
  const [create, createState] = useCreateAgentConnectorMutation()
  const [update, updateState] = useUpdateAgentConnectorMutation()
  const catalog = useGetPluginCatalogQuery()
  const [labelTouched, setLabelTouched] = useState(
    connector !== null || initial !== undefined
  )
  const [form, setForm] = useState<ConnectorForm>(() =>
    connector ? connectorForm(connector) : (initial ?? emptyConnectorForm)
  )
  const personal = form.authMode === AgentConnectorAuthMode.Personal
  // Phase 22: sign-in apps live in the server configuration; the form only names one.
  const configuredApps = catalog.data?.apps ?? []
  const appChoices = [
    ...new Set([...configuredApps, ...(form.appName ? [form.appName] : [])]),
  ].sort()
  const appLabel = (name: string) =>
    configuredApps.includes(name)
      ? name
      : fillMessage(t("plugins.appMissingShort"), { name })
  const [error, setError] = useState<string | null>(null)
  const busy = createState.isLoading || updateState.isLoading
  const set = <Key extends keyof ConnectorForm>(
    key: Key,
    value: ConnectorForm[Key]
  ) => setForm((current) => ({ ...current, [key]: value }))

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    const request = connectorRequest(form, connector !== null)
    try {
      if (connector) await update({ id: connector.id, body: request }).unwrap()
      else await create(request).unwrap()
      notify.success(t("connectors.saved"))
      onClose()
    } catch (failure) {
      setError(getApiErrorMessage(failure, t("connectors.saveFailed")))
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
            {connector ? t("connectors.editTitle") : t("connectors.addTitle")}
          </DialogTitle>
          <DialogDescription>
            {t("connectors.dialogDescription")}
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
              <Label htmlFor="connector-name">{t("connectors.name")}</Label>
              <Input
                id="connector-name"
                maxLength={100}
                onChange={(event) => {
                  set("name", event.target.value)
                  if (!labelTouched)
                    set("label", suggestConnectorLabel(event.target.value))
                }}
                required
                value={form.name}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="connector-label">{t("connectors.label")}</Label>
              <Input
                aria-describedby="connector-label-hint"
                className="font-mono"
                id="connector-label"
                maxLength={40}
                onChange={(event) => {
                  setLabelTouched(true)
                  set("label", event.target.value.toLowerCase())
                }}
                pattern="[a-z][a-z0-9_]{0,39}"
                required
                value={form.label}
              />
              <p
                className="text-xs leading-5 text-muted-foreground"
                id="connector-label-hint"
              >
                {t("connectors.labelHint")}
              </p>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="connector-url">{t("connectors.url")}</Label>
            <Input
              aria-describedby="connector-url-hint"
              className="font-mono"
              id="connector-url"
              maxLength={500}
              onChange={(event) => set("serverUrl", event.target.value)}
              placeholder="https://example.com/mcp"
              required={personal || form.skills.length === 0}
              type="url"
              value={form.serverUrl}
            />
            <p
              className="text-xs leading-5 text-muted-foreground"
              id="connector-url-hint"
            >
              {t("connectors.urlHint")}
            </p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="connector-description">
              {t("connectors.purpose")}
            </Label>
            <Textarea
              aria-describedby="connector-description-hint"
              id="connector-description"
              maxLength={500}
              onChange={(event) => set("description", event.target.value)}
              rows={2}
              value={form.description}
            />
            <p
              className="text-xs leading-5 text-muted-foreground"
              id="connector-description-hint"
            >
              {t("connectors.purposeHint")}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="plugin-publisher">{t("plugins.publisher")}</Label>
              <Input
                id="plugin-publisher"
                maxLength={100}
                onChange={(event) => set("publisher", event.target.value)}
                value={form.publisher}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="plugin-category">{t("plugins.category")}</Label>
              <Input
                id="plugin-category"
                maxLength={40}
                onChange={(event) => set("category", event.target.value)}
                value={form.category}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="plugin-icon">{t("plugins.icon")}</Label>
              <Input
                className="font-mono"
                id="plugin-icon"
                maxLength={500}
                onChange={(event) => set("iconUrl", event.target.value)}
                placeholder="https://…"
                type="url"
                value={form.iconUrl}
              />
            </div>
          </div>
          <fieldset className="space-y-2 rounded-md border border-border p-3">
            <legend className="px-1 text-sm font-medium">
              {t("plugins.signIn")}
            </legend>
            <RadioGroup
              className="gap-2"
              onValueChange={(value) => {
                if (
                  value === AgentConnectorAuthMode.Shared ||
                  value === AgentConnectorAuthMode.Personal
                )
                  set("authMode", value)
              }}
              value={form.authMode}
            >
              {[
                AgentConnectorAuthMode.Personal,
                AgentConnectorAuthMode.Shared,
              ].map((mode) => (
                <label
                  className="flex cursor-pointer items-start gap-2.5 rounded-md border border-border px-3 py-2 has-data-checked:border-primary has-data-checked:bg-primary/5"
                  key={mode}
                >
                  <RadioGroupItem className="mt-0.5" value={mode} />
                  <span className="min-w-0 space-y-0.5">
                    <span className="block text-sm font-medium">
                      {mode === AgentConnectorAuthMode.Personal
                        ? t("plugins.signInPersonal")
                        : t("plugins.signInShared")}
                    </span>
                    <span className="block text-xs leading-5 text-muted-foreground">
                      {mode === AgentConnectorAuthMode.Personal
                        ? t("plugins.signInPersonalHint")
                        : t("plugins.signInSharedHint")}
                    </span>
                  </span>
                </label>
              ))}
            </RadioGroup>
            {personal ? (
              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="plugin-app">{t("plugins.app")}</Label>
                  <Select
                    onValueChange={(value) =>
                      set("appName", value === autoApp ? "" : String(value))
                    }
                    value={form.appName || autoApp}
                  >
                    <SelectTrigger className="h-9 w-full" id="plugin-app">
                      <SelectValue>
                        {form.appName
                          ? appLabel(form.appName)
                          : t("plugins.appAuto")}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={autoApp}>
                        {t("plugins.appAuto")}
                      </SelectItem>
                      {appChoices.map((name) => (
                        <SelectItem key={name} value={name}>
                          {appLabel(name)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs leading-5 text-muted-foreground">
                    {t("plugins.appHint")}
                    {catalog.data?.redirectUri ? (
                      <>
                        {" "}
                        <code className="rounded bg-muted px-1 py-0.5 font-mono break-all">
                          {catalog.data.redirectUri}
                        </code>
                      </>
                    ) : null}
                  </p>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="plugin-scopes">{t("plugins.scopes")}</Label>
                  <Textarea
                    className="min-h-16 font-mono text-xs"
                    id="plugin-scopes"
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
          </fieldset>
          <div className={`space-y-1.5 ${personal ? "hidden" : ""}`}>
            <Label htmlFor="connector-token">{t("connectors.token")}</Label>
            <Input
              autoComplete="off"
              disabled={form.removeToken}
              id="connector-token"
              maxLength={4000}
              onChange={(event) => set("token", event.target.value)}
              placeholder={connector?.hasToken ? t("connectors.tokenKeep") : ""}
              type="password"
              value={form.token}
            />
            {connector?.hasToken ? (
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                <Checkbox
                  checked={form.removeToken}
                  onCheckedChange={(checked) =>
                    set("removeToken", checked === true)
                  }
                />
                {t("connectors.tokenRemove")}
              </label>
            ) : null}
          </div>
          <fieldset className="space-y-2 rounded-md border border-border p-3">
            <legend className="px-1 text-sm font-medium">
              {t("connectors.approval")}
            </legend>
            <RadioGroup
              className="gap-2"
              onValueChange={(value) => {
                if (approvalModes.includes(value as AgentConnectorApprovalMode))
                  set("approvalMode", value as AgentConnectorApprovalMode)
              }}
              value={form.approvalMode}
            >
              {approvalModes.map((mode) => (
                <label
                  className="flex cursor-pointer items-start gap-2.5 rounded-md border border-border px-3 py-2 has-data-checked:border-primary has-data-checked:bg-primary/5"
                  key={mode}
                >
                  <RadioGroupItem className="mt-0.5" value={mode} />
                  <span className="min-w-0 space-y-0.5">
                    <span className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                      {t(approvalLabels[mode].name)}
                      {mode === AgentConnectorApprovalMode.Assisted ? (
                        <Badge variant="secondary">
                          {t("connectors.recommended")}
                        </Badge>
                      ) : null}
                    </span>
                    <span
                      className={`block text-xs leading-5 ${mode === AgentConnectorApprovalMode.AllowAll ? "text-destructive" : "text-muted-foreground"}`}
                    >
                      {t(approvalLabels[mode].description)}
                    </span>
                  </span>
                </label>
              ))}
            </RadioGroup>
          </fieldset>
          <div className="space-y-2 rounded-md border border-border bg-muted/40 p-3">
            <div className="flex items-center justify-between gap-3">
              <Label className="text-sm" htmlFor="connector-read-only">
                {t("connectors.readOnly")}
              </Label>
              <Switch
                checked={form.readOnlyOnly}
                id="connector-read-only"
                onCheckedChange={(checked) => set("readOnlyOnly", checked)}
              />
            </div>
            <p className="text-xs leading-5 text-muted-foreground">
              {t("connectors.readOnlyHint")}
            </p>
            <div className="space-y-1.5 pt-1">
              <Label htmlFor="connector-tools">
                {form.readOnlyOnly
                  ? t("connectors.toolsOptional")
                  : t("connectors.tools")}
              </Label>
              <Textarea
                className="font-mono text-xs"
                id="connector-tools"
                onChange={(event) => set("tools", event.target.value)}
                placeholder={"search_docs\nget_page"}
                rows={3}
                value={form.tools}
              />
              <p className="text-xs leading-5 text-muted-foreground">
                {t("connectors.toolsHint")}
              </p>
            </div>
          </div>
          <section className="space-y-2 rounded-md border border-border p-3">
            <h3 className="text-sm font-medium">{t("plugins.skills")}</h3>
            <p className="text-xs leading-5 text-muted-foreground">
              {t("plugins.skillsHint")}
            </p>
            <SkillsEditor
              disabled={busy}
              onChange={(skills) => set("skills", skills ?? [])}
              skills={form.skills}
            />
          </section>
          <div className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2.5">
            <Label className="text-sm" htmlFor="connector-enabled">
              {t("connectors.enabled")}
            </Label>
            <Switch
              checked={form.isEnabled}
              id="connector-enabled"
              onCheckedChange={(checked) => set("isEnabled", checked)}
            />
          </div>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <DialogFooter>
            <Button onClick={onClose} type="button" variant="outline">
              {t("common.cancel")}
            </Button>
            <Button disabled={busy} type="submit">
              {busy ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {connector ? t("common.save") : t("connectors.add")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/**
 * Functions tab: the workspace plugins built into this agent (stored in its session setup, at most five) and whether
 * direct chats also get each person's own plugins.
 */
export function AgentConnectorsField({
  value,
  personal,
  disabled,
  onChange,
  onPersonalChange,
}: Readonly<{
  value: readonly string[]
  personal: boolean
  disabled: boolean
  onChange: (connectorIds: string[]) => void
  onPersonalChange: (personal: boolean) => void
}>) {
  const { t } = useLocale()
  const connectors = useListAgentConnectorsQuery()
  const items = connectors.data ?? []
  // Connectors removed from the workspace stay listed by ID so they can be cleared.
  const missing = connectors.isSuccess
    ? value.filter((id) => !items.some((item) => item.id === id))
    : []

  function toggle(id: string, checked: boolean) {
    onChange(
      checked
        ? [...new Set([...value, id])]
        : value.filter((item) => item !== id)
    )
  }

  return (
    <section
      aria-labelledby="agent-connectors-heading"
      className="space-y-4 rounded-xl border border-border bg-card p-5 sm:p-6"
    >
      <div>
        <h3
          className="text-base font-semibold text-foreground"
          id="agent-connectors-heading"
        >
          {t("connectors.fieldTitle")}
        </h3>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">
          {t("connectors.fieldDescription")}
        </p>
      </div>
      {connectors.isLoading ? (
        <p className="text-xs text-muted-foreground" role="status">
          {t("agents.functionsLoading")}
        </p>
      ) : null}
      {connectors.isError ? (
        <div
          className="flex items-center justify-between gap-3 text-xs text-destructive"
          role="alert"
        >
          <span>
            {getApiErrorMessage(connectors.error, t("connectors.loadFailed"))}
          </span>
          <Button
            onClick={() => {
              void connectors.refetch()
            }}
            size="sm"
            type="button"
            variant="outline"
          >
            {t("agents.retry")}
          </Button>
        </div>
      ) : null}
      {connectors.isSuccess && items.length === 0 && missing.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          {t("connectors.fieldNone")}
        </p>
      ) : null}
      {items.length > 0 || missing.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((connector) => {
            const checked = value.includes(connector.id)
            return (
              <label
                className="flex items-start gap-3 rounded-lg border border-border p-3.5 text-sm has-data-checked:border-primary has-data-checked:bg-primary/5 has-[:disabled]:opacity-60"
                key={connector.id}
              >
                <Checkbox
                  checked={checked}
                  className="mt-0.5"
                  disabled={
                    disabled ||
                    (!checked && value.length >= MAX_AGENT_CONNECTORS)
                  }
                  onCheckedChange={(next) =>
                    toggle(connector.id, next === true)
                  }
                />
                <PluginIcon
                  iconUrl={connector.iconUrl}
                  name={connector.name}
                  size="sm"
                />
                <span className="min-w-0 space-y-0.5">
                  <span className="flex flex-wrap items-center gap-1.5">
                    <span className="font-medium text-foreground">
                      {connector.name}
                    </span>
                    {!connector.isEnabled ? (
                      <Badge variant="outline">{t("connectors.off")}</Badge>
                    ) : null}
                    {connector.authMode === AgentConnectorAuthMode.Personal ? (
                      <Badge variant="secondary">
                        {t("plugins.personalBadge")}
                      </Badge>
                    ) : null}
                  </span>
                  <span
                    className="line-clamp-3 text-xs leading-5 text-muted-foreground"
                    title={
                      connector.description || connector.serverUrl || undefined
                    }
                  >
                    {connector.description || connector.serverUrl}
                  </span>
                </span>
              </label>
            )
          })}
          {missing.map((id) => (
            <label
              className="flex items-center gap-2.5 rounded-md border border-dashed border-border px-3 py-2.5 text-sm text-muted-foreground"
              key={id}
            >
              <Checkbox
                checked
                disabled={disabled}
                onCheckedChange={() => toggle(id, false)}
              />
              {t("connectors.removed")}
            </label>
          ))}
        </div>
      ) : null}
      {value.length >= MAX_AGENT_CONNECTORS ? (
        <p className="text-xs text-muted-foreground">
          {t("connectors.fieldMax")}
        </p>
      ) : null}
      <label className="flex items-start justify-between gap-3 rounded-md border border-border px-3 py-2.5 has-[:disabled]:opacity-60">
        <span className="min-w-0 space-y-0.5">
          <span className="block text-sm font-medium text-foreground">
            {t("connectors.personalSwitch")}
          </span>
          <span className="block text-xs leading-5 text-muted-foreground">
            {t("connectors.personalSwitchHint")}
          </span>
        </span>
        <Switch
          aria-label={t("connectors.personalSwitch")}
          checked={personal}
          disabled={disabled}
          onCheckedChange={onPersonalChange}
        />
      </label>
    </section>
  )
}
