"use client"

import { useEffect, useState } from "react"
import {
  Link2,
  MoreHorizontal,
  Plug,
  Plus,
  Search,
  Trash2,
  Unlink,
} from "lucide-react"
import type { AgentPersonalPlugin } from "@trungpq15/lumora-ai-sdk"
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
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Skeleton,
  Switch,
} from "@trungpq15/lumora-core-web/components/controls"
import { PluginIcon } from "@trungpq15/lumora-core-web/features/agentManagement/components/agentConnectorsPanel"
import {
  useAddPersonalPluginMutation,
  useConnectPluginMutation,
  useDisconnectPluginMutation,
  useListPersonalPluginsQuery,
  useRemovePersonalPluginMutation,
  useSetPersonalPluginMutation,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** Sends the browser to the plugin's sign-in page; it comes back to this page. */
function useConnectPlugin() {
  const { t } = useLocale()
  const [connect, state] = useConnectPluginMutation()
  async function start(plugin: AgentPersonalPlugin) {
    try {
      const returnPath = `${window.location.pathname}${window.location.search}`
      window.location.assign(
        await connect({ connectorId: plugin.connectorId, returnPath }).unwrap()
      )
    } catch (error) {
      notify.error(getApiErrorMessage(error, t("plugins.connectFailed")))
    }
  }
  return { start, busy: state.isLoading }
}

/** After the sign-in page sends the browser back (?plugin=connected|cancelled|failed): one message, then a clean address. */
function usePluginOutcome() {
  const { t } = useLocale()
  useEffect(() => {
    const query = new URLSearchParams(window.location.search)
    const outcome = query.get("plugin")
    if (!outcome) return
    if (outcome === "connected") notify.success(t("plugins.connected"))
    else if (outcome === "cancelled") notify.warning(t("plugins.cancelled"))
    else notify.error(t("plugins.connectFailed"))
    query.delete("plugin")
    query.delete("pluginId")
    const search = query.toString()
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${search ? `?${search}` : ""}`
    )
  }, [t])
}

/**
 * Settings › Plugins: the plugins a person added from those the workspace supports, each turned on or off (up to the
 * workspace's limit) and connected where it asks for a sign-in; below them, the plugins their agents bring.
 */
export function MyPluginsPanel() {
  const { t } = useLocale()
  const plugins = useListPersonalPluginsQuery()
  const [setOn, setOnState] = useSetPersonalPluginMutation()
  const [disconnect, disconnectState] = useDisconnectPluginMutation()
  const [remove, removeState] = useRemovePersonalPluginMutation()
  const { start, busy: connecting } = useConnectPlugin()
  const [adding, setAdding] = useState(false)
  const [removing, setRemoving] = useState<AgentPersonalPlugin | null>(null)
  usePluginOutcome()
  const data = plugins.data
  const limit = data?.limit ?? 0
  const onCount = data?.onCount ?? 0
  const added = data?.items.filter((item) => item.added) ?? []
  // Not added, but part of what the person's agents can reach, or something they connected or turned off earlier.
  const fromAgents =
    data?.items.filter(
      (item) =>
        !item.added &&
        (item.usedByAgents.length > 0 || item.connected || !item.on)
    ) ?? []
  const busy =
    setOnState.isLoading || disconnectState.isLoading || removeState.isLoading

  async function run(action: () => Promise<unknown>, done: string) {
    try {
      await action()
      notify.success(done)
    } catch (error) {
      notify.error(getApiErrorMessage(error, t("plugins.changeFailed")))
    }
  }

  function row(plugin: AgentPersonalPlugin) {
    const full = plugin.added && !plugin.on && onCount >= limit
    return (
      <li
        className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-5"
        data-testid="personal-plugin"
        key={plugin.connectorId}
      >
        <PluginIcon iconUrl={plugin.iconUrl} name={plugin.name} />
        <div className="min-w-0 flex-1 basis-48 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate text-sm font-medium text-foreground">
              {plugin.name}
            </span>
            <Badge
              variant={
                plugin.needsSignIn && !plugin.connected
                  ? "outline"
                  : "secondary"
              }
            >
              {!plugin.needsSignIn
                ? t("plugins.noSignIn")
                : plugin.connected
                  ? t("plugins.connectedState")
                  : t("accounts.notConnected")}
            </Badge>
          </div>
          <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
            {plugin.added
              ? plugin.description || plugin.publisher
              : fillMessage(t("plugins.usedBy"), {
                  agents: plugin.usedByAgents.join(", ") || "—",
                })}
          </p>
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {plugin.needsSignIn && !plugin.connected ? (
            <Button
              disabled={connecting}
              onClick={() => void start(plugin)}
              size="sm"
              type="button"
            >
              <Link2 aria-hidden="true" />
              {t("accounts.connect")}
            </Button>
          ) : null}
          <Switch
            aria-label={fillMessage(t("plugins.switchLabel"), {
              name: plugin.name,
            })}
            checked={plugin.on}
            disabled={busy || full}
            onCheckedChange={(on) =>
              void run(
                () => setOn({ connectorId: plugin.connectorId, on }).unwrap(),
                fillMessage(t(on ? "plugins.turnedOn" : "plugins.turnedOff"), {
                  name: plugin.name,
                })
              )
            }
            title={
              full
                ? fillMessage(t("plugins.limitReached"), { limit })
                : undefined
            }
          />
          {plugin.added || plugin.connected ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    aria-label={`${t("common.moreActions")}: ${plugin.name}`}
                    className="text-muted-foreground hover:text-foreground data-popup-open:bg-muted"
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  />
                }
              >
                <MoreHorizontal aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 p-1">
                {plugin.connected ? (
                  <DropdownMenuItem
                    className="gap-2 px-2 py-1.5"
                    onClick={() =>
                      void run(
                        () => disconnect(plugin.connectorId).unwrap(),
                        t("plugins.disconnected")
                      )
                    }
                  >
                    <Unlink aria-hidden="true" />
                    {t("accounts.disconnect")}
                  </DropdownMenuItem>
                ) : null}
                {plugin.added && plugin.connected ? (
                  <DropdownMenuSeparator />
                ) : null}
                {plugin.added ? (
                  <DropdownMenuItem
                    className="gap-2 px-2 py-1.5"
                    onClick={() => setRemoving(plugin)}
                    variant="destructive"
                  >
                    <Trash2 aria-hidden="true" />
                    {t("plugins.remove")}
                  </DropdownMenuItem>
                ) : null}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <span aria-hidden="true" className="size-8" />
          )}
        </div>
      </li>
    )
  }

  return (
    <section
      aria-labelledby="my-plugins-title"
      className="overflow-hidden rounded-xl border border-border bg-card"
      id="my-plugins"
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 flex-1 basis-64 items-start gap-3">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground"
          >
            <Plug className="size-4" />
          </span>
          <div className="min-w-0">
            <h2
              className="text-sm font-semibold text-foreground"
              id="my-plugins-title"
            >
              {t("plugins.mineTitle")}
            </h2>
            <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
              {t("plugins.mineDescription")}
            </p>
          </div>
        </div>
        {data && limit > 0 ? (
          <div className="flex shrink-0 items-center gap-3">
            <span
              className="text-xs tabular-nums text-muted-foreground"
              data-testid="personal-plugin-count"
            >
              {fillMessage(t("plugins.onCount"), { count: onCount, limit })}
            </span>
            <Button onClick={() => setAdding(true)} size="sm" type="button">
              <Plus aria-hidden="true" />
              {t("plugins.addMine")}
            </Button>
          </div>
        ) : null}
      </header>
      {plugins.isLoading ? (
        <div aria-busy="true" className="space-y-2 p-4 sm:p-5" role="status">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : plugins.isError || !data ? (
        <div
          className="flex flex-wrap items-center gap-3 px-4 py-4 text-sm text-destructive sm:px-5"
          role="alert"
        >
          {getApiErrorMessage(plugins.error, t("connectors.loadFailed"))}
          <Button
            onClick={() => void plugins.refetch()}
            size="sm"
            type="button"
            variant="outline"
          >
            {t("agents.retry")}
          </Button>
        </div>
      ) : (
        <>
          {limit === 0 ? (
            <p
              className="border-b border-border/70 px-4 py-3 text-sm text-muted-foreground sm:px-5"
              role="note"
            >
              {t("plugins.limitOff")}
            </p>
          ) : null}
          {limit > 0 && onCount > limit ? (
            <p
              className="border-b border-border/70 px-4 py-3 text-xs leading-5 text-warning-foreground sm:px-5"
              role="note"
            >
              {fillMessage(t("plugins.overLimit"), { limit })}
            </p>
          ) : null}
          {limit > 0 && added.length > 0 ? (
            <p
              className={`border-b border-border/70 px-4 py-2.5 text-xs leading-5 sm:px-5 ${data.acceptingAgents.length ? "text-muted-foreground" : "text-warning-foreground"}`}
              role="note"
            >
              {data.acceptingAgents.length
                ? fillMessage(t("plugins.worksWith"), {
                    agents: data.acceptingAgents.join(", "),
                  })
                : t("plugins.worksNowhere")}
            </p>
          ) : null}
          {added.length > 0 ? (
            <ul className="divide-y divide-border/70">{added.map(row)}</ul>
          ) : limit > 0 ? (
            <p className="px-4 py-5 text-sm text-muted-foreground sm:px-5">
              {t("plugins.mineEmpty")}
            </p>
          ) : null}
          {fromAgents.length > 0 ? (
            <div className="border-t border-border/70">
              <div className="border-b border-border/70 bg-muted/40 px-4 py-2.5 sm:px-5">
                <h3 className="text-xs font-semibold text-foreground">
                  {t("plugins.builtInTitle")}
                </h3>
                <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                  {t("plugins.builtInHint")}
                </p>
              </div>
              <ul className="divide-y divide-border/70">
                {fromAgents.map(row)}
              </ul>
            </div>
          ) : null}
        </>
      )}
      {adding && data ? (
        <AddPluginDialog
          items={data.items.filter((item) => !item.added && item.addable)}
          limit={limit}
          onClose={() => setAdding(false)}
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
            <AlertDialogTitle>{t("plugins.removeTitle")}</AlertDialogTitle>
            <AlertDialogDescription>
              {fillMessage(t("plugins.removeConfirm"), {
                name: removing?.name ?? "",
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              disabled={removeState.isLoading}
              loading={removeState.isLoading}
              variant="destructive"
              onClick={() => {
                if (!removing) return
                const { connectorId, name } = removing
                void run(
                  () => remove(connectorId).unwrap(),
                  fillMessage(t("plugins.removed"), { name })
                ).then(() => setRemoving(null))
              }}
            >
              {t("plugins.remove")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}

/** The plugins the workspace supports that the person has not added yet and that adding would bring to some agent. */
function AddPluginDialog({
  items,
  limit,
  onClose,
}: Readonly<{
  items: readonly AgentPersonalPlugin[]
  limit: number
  onClose: () => void
}>) {
  const { t } = useLocale()
  const [add, addState] = useAddPersonalPluginMutation()
  const [query, setQuery] = useState("")
  const words = query.trim().toLowerCase()
  const shown = items.filter(
    (item) =>
      !words ||
      `${item.name} ${item.publisher} ${item.description}`
        .toLowerCase()
        .includes(words)
  )

  async function pick(plugin: AgentPersonalPlugin) {
    try {
      const on = await add(plugin.connectorId).unwrap()
      if (on)
        notify.success(fillMessage(t("plugins.addedOn"), { name: plugin.name }))
      else
        notify.warning(
          fillMessage(t("plugins.addedOff"), { name: plugin.name, limit })
        )
    } catch (error) {
      notify.error(getApiErrorMessage(error, t("plugins.changeFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("plugins.addMineTitle")}</DialogTitle>
          <DialogDescription>
            {t("plugins.addMineDescription")}
          </DialogDescription>
        </DialogHeader>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t("plugins.addMineEmpty")}
          </p>
        ) : (
          <>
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
            <ul className="grid gap-2 sm:grid-cols-2">
              {shown.map((item) => (
                <li
                  className="flex items-start gap-3 rounded-lg border border-border p-3"
                  key={item.connectorId}
                >
                  <PluginIcon iconUrl={item.iconUrl} name={item.name} />
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      {item.name}
                    </p>
                    <p className="line-clamp-3 text-xs leading-5 text-muted-foreground">
                      {item.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.needsSignIn
                        ? t("plugins.personalBadge")
                        : t("plugins.noSignIn")}
                    </p>
                  </div>
                  <Button
                    aria-label={`${t("plugins.add")}: ${item.name}`}
                    disabled={addState.isLoading}
                    onClick={() => void pick(item)}
                    size="sm"
                    type="button"
                    variant="outline"
                  >
                    <Plus aria-hidden="true" />
                    {t("plugins.add")}
                  </Button>
                </li>
              ))}
            </ul>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
