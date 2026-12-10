"use client"

import { useState } from "react"
import {
  Clock,
  Copy,
  Link2,
  MessageCircle,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Send,
  Trash2,
  XCircle,
} from "lucide-react"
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
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useConnectAgentChannelMutation,
  useCreateConnectLinkMutation,
  useDeleteAgentChannelMutation,
  useGetChannelSetupQuery,
  useListAgentChannelsQuery,
  useListConnectLinksQuery,
  useRevokeConnectLinkMutation,
  useUpdateAgentChannelMutation,
} from "@trungpq15/lumora-core-web/features/channels/api/channelsApi"
import {
  pageIdPattern,
  telegramTokenPattern,
  type AgentChannel,
  type ChannelKind,
  type ConnectLinkCreated,
} from "@trungpq15/lumora-core-web/features/channels/model/channelContracts"
import { useListDepartmentsQuery } from "@trungpq15/lumora-core-web/features/departments/api/departmentApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { RowActionsMenu } from "@trungpq15/lumora-core-web/shared/components/rowActionsMenu"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  fillMessage,
  formatDateTime,
  formatRelativeTime,
} from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

const everyone = "everyone"

type ConnectMode = "link" | "paste"
type DialogStart = Readonly<{ kind: ChannelKind; mode?: ConnectMode }>

/** The app's mark: a paper plane for Telegram, a speech bubble for Messenger. */
export function ChannelIcon({
  kind,
  className,
}: Readonly<{ kind: ChannelKind; className?: string }>) {
  return kind === "Telegram" ? (
    <Send aria-hidden="true" className={className} />
  ) : (
    <MessageCircle aria-hidden="true" className={className} />
  )
}

/**
 * Agent › Channels (2026-12-07): the Telegram bots and Facebook Pages whose customers this agent answers, who gets
 * the conversations a person must take over, and the connect dialog with the steps for each app.
 */
export function AgentChannelsPanel({ agentId }: Readonly<{ agentId: string }>) {
  const { t, locale } = useLocale()
  const channels = useListAgentChannelsQuery(agentId)
  const departments = useListDepartmentsQuery()
  const [update, updateState] = useUpdateAgentChannelMutation()
  const [remove, removeState] = useDeleteAgentChannelMutation()
  const setup = useGetChannelSetupQuery()
  const links = useListConnectLinksQuery(agentId, {
    skip: !setup.data?.messengerConnectLinkAvailable,
  })
  const [revoke, revokeState] = useRevokeConnectLinkMutation()
  const [connecting, setConnecting] = useState<DialogStart | null>(null)
  const [removing, setRemoving] = useState<AgentChannel | null>(null)
  const linkAvailable = Boolean(setup.data?.messengerConnectLinkAvailable)
  const hasMessengerPage = (channels.data ?? []).some(
    (channel) => channel.kind === "Messenger"
  )
  const pendingLinks = links.data ?? []

  async function revokeLink(linkId: string) {
    try {
      await revoke({ agentId, linkId }).unwrap()
      notify.success(t("channels.link.revoked"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("channels.saveFailed")))
    }
  }

  async function save(
    channel: AgentChannel,
    body: Parameters<typeof update>[0]["body"]
  ) {
    try {
      await update({ agentId, channelId: channel.id, body }).unwrap()
      notify.success(t("channels.saved"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("channels.saveFailed")))
    }
  }

  async function confirmRemove() {
    if (!removing) return
    try {
      await remove({ agentId, channelId: removing.id }).unwrap()
      notify.success(t("channels.removed"))
      setRemoving(null)
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("channels.saveFailed")))
    }
  }

  return (
    <section
      aria-labelledby="agent-channels-title"
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2
            className="text-sm font-semibold text-foreground"
            id="agent-channels-title"
          >
            {t("channels.title")}
          </h2>
          <p className="mt-0.5 max-w-3xl text-xs leading-5 text-muted-foreground">
            {t("channels.description")}
          </p>
        </div>
        <Button
          onClick={() => setConnecting({ kind: "Telegram" })}
          size="sm"
          type="button"
        >
          <Plus aria-hidden="true" />
          {t("channels.connect")}
        </Button>
      </header>

      {channels.isLoading ? (
        <div aria-busy="true" className="space-y-2 p-4 sm:p-5" role="status">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
      ) : channels.isError ? (
        <div
          className="flex flex-wrap items-center gap-3 px-4 py-4 text-sm text-destructive sm:px-5"
          role="alert"
        >
          {getApiErrorMessage(channels.error, t("channels.loadFailed"))}
          <Button
            onClick={() => void channels.refetch()}
            size="sm"
            type="button"
            variant="outline"
          >
            {t("dashboard.retry")}
          </Button>
        </div>
      ) : (channels.data ?? []).length === 0 && pendingLinks.length === 0 ? (
        <p className="px-4 py-6 text-sm text-muted-foreground sm:px-5">
          {t("channels.empty")}
        </p>
      ) : (
        <ul className="divide-y divide-border/70">
          {(channels.data ?? []).map((channel) => {
            return (
              <li
                className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-5"
                key={channel.id}
              >
                <ChannelIcon
                  className="size-4 shrink-0 text-muted-foreground"
                  kind={channel.kind}
                />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-foreground">
                    <span className="truncate">{channel.name}</span>
                    <Badge variant="muted">
                      {t(`channels.kind.${channel.kind}`)}
                    </Badge>
                    <Badge variant={channel.isEnabled ? "success" : "muted"}>
                      {channel.isEnabled
                        ? t("channels.enabled")
                        : t("channels.paused")}
                    </Badge>
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {channel.lastEventAt
                      ? fillMessage(t("channels.lastEvent"), {
                          time: formatRelativeTime(channel.lastEventAt, locale),
                        })
                      : t("channels.noEvents")}
                    {" · "}
                    {fillMessage(t("channels.owner"), {
                      name: channel.ownerName ?? "—",
                    })}
                  </p>
                  {channel.lastError ? (
                    <p className="mt-0.5 text-xs text-destructive">
                      {fillMessage(t("channels.lastError"), {
                        error: channel.lastError,
                      })}
                    </p>
                  ) : null}
                </div>
                <div className="flex items-center gap-2">
                  <Label
                    className="text-xs font-normal text-muted-foreground"
                    htmlFor={`handoff-${channel.id}`}
                  >
                    {t("channels.handoff")}
                  </Label>
                  <Select
                    disabled={updateState.isLoading}
                    onValueChange={(value) =>
                      void save(
                        channel,
                        value === everyone || value === null
                          ? { clearHandoffDepartment: true }
                          : { handoffDepartmentId: String(value) }
                      )
                    }
                    value={channel.handoffDepartmentId ?? everyone}
                  >
                    <SelectTrigger
                      className="h-8 w-52"
                      id={`handoff-${channel.id}`}
                    >
                      <SelectValue>
                        {departments.data?.find(
                          (department) =>
                            department.id === channel.handoffDepartmentId
                        )?.name ?? t("channels.handoffEveryone")}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={everyone}>
                        {t("channels.handoffEveryone")}
                      </SelectItem>
                      {(departments.data ?? []).map((department) => (
                        <SelectItem key={department.id} value={department.id}>
                          {department.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <RowActionsMenu
                    actions={[
                      channel.isEnabled
                        ? {
                            id: "pause",
                            label: t("channels.pause"),
                            icon: <Pause aria-hidden="true" />,
                            onSelect: () =>
                              void save(channel, { isEnabled: false }),
                          }
                        : {
                            id: "resume",
                            label: t("channels.resume"),
                            icon: <Play aria-hidden="true" />,
                            onSelect: () =>
                              void save(channel, { isEnabled: true }),
                          },
                      ...(channel.kind === "Messenger" && linkAvailable
                        ? [
                            {
                              id: "reconnect",
                              label: t("channels.link.reconnect"),
                              icon: <RefreshCw aria-hidden="true" />,
                              onSelect: () =>
                                setConnecting({
                                  kind: "Messenger",
                                  mode: "link",
                                }),
                            },
                          ]
                        : []),
                      {
                        id: "remove",
                        label: t("channels.remove"),
                        icon: <Trash2 aria-hidden="true" />,
                        destructive: true,
                        separatorBefore: true,
                        onSelect: () => setRemoving(channel),
                      },
                    ]}
                    busy={updateState.isLoading}
                    label={`${t("channels.actions")}: ${channel.name}`}
                  />
                </div>
              </li>
            )
          })}
          {pendingLinks.map((link) => (
            <li
              className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-5"
              key={link.id}
            >
              <Clock
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-foreground">
                  <span>{t("channels.link.pending")}</span>
                  <Badge variant="muted">{t("channels.kind.Messenger")}</Badge>
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {fillMessage(t("channels.link.pendingDetail"), {
                    name: link.createdByName ?? "—",
                    time: formatDateTime(link.expiresAt, locale),
                  })}
                </p>
              </div>
              <RowActionsMenu
                actions={[
                  {
                    id: "revoke",
                    label: t("channels.link.revoke"),
                    icon: <XCircle aria-hidden="true" />,
                    destructive: true,
                    onSelect: () => void revokeLink(link.id),
                  },
                ]}
                busy={revokeState.isLoading}
                label={`${t("channels.actions")}: ${t("channels.link.pending")}`}
              />
            </li>
          ))}
        </ul>
      )}
      <p className="border-t border-border/70 px-4 py-3 text-xs leading-5 text-muted-foreground sm:px-5">
        {t("channels.safety")}
      </p>

      {connecting ? (
        <ConnectChannelDialog
          agentId={agentId}
          hasMessengerPage={hasMessengerPage}
          onClose={() => setConnecting(null)}
          start={connecting}
        />
      ) : null}

      <AlertDialog
        onOpenChange={(open) => {
          if (!open && !removeState.isLoading) setRemoving(null)
        }}
        open={removing !== null}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {fillMessage(t("channels.removeTitle"), {
                name: removing?.name ?? "",
              })}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("channels.removeDescription")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={removeState.isLoading}>
              {t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={removeState.isLoading}
              loading={removeState.isLoading}
              onClick={() => void confirmRemove()}
              variant="destructive"
            >
              {t("channels.remove")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}

function ConnectChannelDialog({
  agentId,
  start,
  hasMessengerPage,
  onClose,
}: Readonly<{
  agentId: string
  start: DialogStart
  hasMessengerPage: boolean
  onClose: () => void
}>) {
  const { t } = useLocale()
  const setup = useGetChannelSetupQuery()
  const [connect, connectState] = useConnectAgentChannelMutation()
  const [kind, setKind] = useState<ChannelKind>(start.kind)
  const [chosenMode, setMode] = useState<ConnectMode | null>(start.mode ?? null)
  const [token, setToken] = useState("")
  const [pageId, setPageId] = useState("")
  const [error, setError] = useState<string | null>(null)

  const linkAvailable = Boolean(setup.data?.messengerConnectLinkAvailable)
  // Messenger offers the link first when the server can; pasting a token stays as the second way.
  const mode: ConnectMode =
    kind === "Messenger" && linkAvailable ? (chosenMode ?? "link") : "paste"
  const available =
    kind === "Telegram"
      ? setup.data?.telegramAvailable
      : setup.data?.messengerAvailable
  const tokenValid =
    kind === "Telegram"
      ? telegramTokenPattern.test(token.trim())
      : token.trim().length >= 20
  const pageValid = kind === "Telegram" || pageIdPattern.test(pageId.trim())
  const valid = Boolean(available) && tokenValid && pageValid

  function close() {
    setToken("")
    setPageId("")
    setError(null)
    onClose()
  }

  async function submit() {
    setError(null)
    try {
      const channel = await connect({
        agentId,
        body: {
          kind,
          token: token.trim(),
          pageId: kind === "Messenger" ? pageId.trim() : undefined,
        },
      }).unwrap()
      notify.success(
        fillMessage(t("channels.connected"), { name: channel.name })
      )
      close()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("channels.saveFailed")))
    }
  }

  return (
    <Dialog onOpenChange={(next) => (next ? undefined : close())} open>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("channels.dialog.title")}</DialogTitle>
          <DialogDescription>
            {t("channels.dialog.description")}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (valid) void submit()
          }}
        >
          <Tabs
            onValueChange={(value) => {
              setKind(value as ChannelKind)
              setError(null)
            }}
            value={kind}
          >
            <TabsList aria-label={t("channels.dialog.app")} className="h-9">
              {(["Telegram", "Messenger"] as const).map((value) => {
                return (
                  <TabsTrigger
                    className="gap-1.5 px-3"
                    key={value}
                    value={value}
                  >
                    <ChannelIcon kind={value} />
                    {t(`channels.kind.${value}`)}
                  </TabsTrigger>
                )
              })}
            </TabsList>
          </Tabs>

          {setup.data && !available ? (
            <p
              className="rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-5 text-warning-foreground"
              role="status"
            >
              {t(
                kind === "Telegram"
                  ? "channels.unavailable.telegram"
                  : "channels.unavailable.messenger"
              )}
            </p>
          ) : null}

          {kind === "Messenger" && linkAvailable ? (
            <Tabs
              onValueChange={(value) => {
                setMode(value as ConnectMode)
                setError(null)
              }}
              value={mode}
            >
              <TabsList
                aria-label={t("channels.link.mode")}
                className="h-8 w-full"
              >
                <TabsTrigger className="flex-1 gap-1.5 text-xs" value="link">
                  <Link2 aria-hidden="true" />
                  {t("channels.link.modeLink")}
                </TabsTrigger>
                <TabsTrigger className="flex-1 text-xs" value="paste">
                  {t("channels.link.modePaste")}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          ) : null}

          {mode === "link" ? (
            <ConnectLinkSection
              agentId={agentId}
              hasMessengerPage={hasMessengerPage}
              onDone={close}
            />
          ) : (
            <>
              <ol className="list-decimal space-y-1 pl-5 text-xs leading-5 text-muted-foreground">
                {(kind === "Telegram"
                  ? ([
                      "channels.telegram.step1",
                      "channels.telegram.step2",
                      "channels.telegram.step3",
                    ] as const)
                  : ([
                      "channels.messenger.step1",
                      "channels.messenger.step2",
                      "channels.messenger.step3",
                    ] as const)
                ).map((step) => (
                  <li key={step}>{t(step)}</li>
                ))}
              </ol>
              {kind === "Messenger" && setup.data?.messengerWebhookUrl ? (
                <p className="text-xs leading-5 text-muted-foreground">
                  {t("channels.messenger.webhook")}{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-[11px] break-all text-foreground">
                    {setup.data.messengerWebhookUrl}
                  </code>
                </p>
              ) : null}

              {kind === "Messenger" ? (
                <div className="space-y-1.5">
                  <Label htmlFor="channel-page">
                    {t("channels.messenger.pageId")}
                  </Label>
                  <Input
                    autoComplete="off"
                    id="channel-page"
                    inputMode="numeric"
                    onChange={(event) => setPageId(event.target.value)}
                    value={pageId}
                  />
                  {pageId.trim() && !pageValid ? (
                    <p className="text-xs text-destructive">
                      {t("channels.invalidPageId")}
                    </p>
                  ) : null}
                </div>
              ) : null}
              <div className="space-y-1.5">
                <Label htmlFor="channel-token">
                  {t(
                    kind === "Telegram"
                      ? "channels.telegram.token"
                      : "channels.messenger.token"
                  )}
                </Label>
                <Input
                  autoComplete="off"
                  id="channel-token"
                  onChange={(event) => setToken(event.target.value)}
                  spellCheck={false}
                  type="password"
                  value={token}
                />
                {token.trim() && !tokenValid ? (
                  <p className="text-xs text-destructive">
                    {t("channels.invalidToken")}
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    {t("channels.tokenHint")}
                  </p>
                )}
              </div>
              {error ? (
                <p
                  className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
                  role="alert"
                >
                  {error}
                </p>
              ) : null}
              <DialogFooter>
                <Button onClick={close} type="button" variant="outline">
                  {t("common.cancel")}
                </Button>
                <Button
                  disabled={!valid || connectState.isLoading}
                  loading={connectState.isLoading}
                  type="submit"
                >
                  {t("channels.connect")}
                </Button>
              </DialogFooter>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  )
}

/**
 * The "send a link" way (2026-12-10): the admin makes a link and sends it; the customer signs in with Facebook and
 * picks their Page. The address is shown once (only its hash is kept), with its expiry.
 */
function ConnectLinkSection({
  agentId,
  hasMessengerPage,
  onDone,
}: Readonly<{
  agentId: string
  hasMessengerPage: boolean
  onDone: () => void
}>) {
  const { t, locale } = useLocale()
  const [create, createState] = useCreateConnectLinkMutation()
  const [created, setCreated] = useState<ConnectLinkCreated | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function make() {
    setError(null)
    try {
      setCreated(await create(agentId).unwrap())
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("channels.link.failed")))
    }
  }

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url)
      notify.success(t("channels.link.copied"))
    } catch {
      notify.error(t("channels.link.copyFailed"))
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-xs leading-5 text-muted-foreground">
        {t("channels.link.intro")}
      </p>
      {hasMessengerPage ? (
        <p
          className="rounded-md border border-border bg-muted/40 px-3 py-2 text-xs leading-5 text-muted-foreground"
          role="note"
        >
          {t("channels.link.reconnectNote")}
        </p>
      ) : null}
      {created ? (
        <div className="space-y-2">
          <Label htmlFor="channel-connect-link">
            {t("channels.link.urlLabel")}
          </Label>
          <div className="flex gap-2">
            <Input
              className="font-mono text-xs"
              id="channel-connect-link"
              onFocus={(event) => event.currentTarget.select()}
              readOnly
              value={created.url}
            />
            <Button
              onClick={() => void copy(created.url)}
              type="button"
              variant="outline"
            >
              <Copy aria-hidden="true" />
              {t("channels.link.copy")}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            {fillMessage(t("channels.link.expires"), {
              time: formatDateTime(created.expiresAt, locale),
            })}
          </p>
          <p
            className="rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-5 text-warning-foreground"
            role="status"
          >
            {t("channels.link.shownOnce")}
          </p>
        </div>
      ) : null}
      {error ? (
        <p
          className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      <DialogFooter>
        {created ? (
          <Button onClick={onDone} type="button">
            {t("channels.link.done")}
          </Button>
        ) : (
          <>
            <Button onClick={onDone} type="button" variant="outline">
              {t("common.cancel")}
            </Button>
            <Button
              disabled={createState.isLoading}
              loading={createState.isLoading}
              onClick={() => void make()}
              type="button"
            >
              <Link2 aria-hidden="true" />
              {t(
                hasMessengerPage
                  ? "channels.link.reconnect"
                  : "channels.link.create"
              )}
            </Button>
          </>
        )}
      </DialogFooter>
    </div>
  )
}
