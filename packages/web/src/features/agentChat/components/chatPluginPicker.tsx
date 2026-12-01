"use client"

import { useRouter } from "next/navigation"
import { AtSign, Check, Plus, Settings2, X } from "lucide-react"
import type { AgentChatPlugin } from "@trungpq15/lumora-ai-sdk"
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import { PluginIcon } from "@trungpq15/lumora-core-web/features/agentManagement/components/agentConnectorsPanel"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** Where a person connects the plugins that ask them to sign in (Settings › Plugins). */
export const pluginSettingsPath = "/settings?section=plugins"

/**
 * The composer's "@" button (2026-11-27, as coding assistants do): the agent's plugins and the person's own; picking a
 * ready one adds it to the message, so the agent uses it for this request. A plugin not yet connected or turned off
 * opens Settings (the chat itself never signs in). Typing "@" in the message opens the same list (`open`).
 */
export function ChatPluginPicker({
  plugins,
  selected,
  onToggle,
  open,
  onOpenChange,
  disabled = false,
  compact = false,
  allowHref,
}: Readonly<{
  plugins: readonly AgentChatPlugin[]
  selected: readonly AgentChatPlugin[]
  onToggle: (plugin: AgentChatPlugin) => void
  open: boolean
  onOpenChange: (open: boolean) => void
  disabled?: boolean
  compact?: boolean
  /** Where someone who may change this agent lets it take own plugins; omitted for everyone else. */
  allowHref?: string
}>) {
  const { t } = useLocale()
  const router = useRouter()
  const isSelected = (plugin: AgentChatPlugin) =>
    selected.some((item) => item.connectorId === plugin.connectorId)
  const groups = [
    {
      title: "chat.plugins.title",
      items: plugins.filter((plugin) => !plugin.personal),
    },
    {
      title: "chat.plugins.mine",
      items: plugins.filter((plugin) => plugin.personal),
    },
  ] as const
  return (
    <DropdownMenu onOpenChange={onOpenChange} open={open}>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label={t("chat.plugins.button")}
            className="gap-1.5 rounded-full text-xs text-muted-foreground hover:text-foreground"
            disabled={disabled}
            size="sm"
            title={t("chat.plugins.button")}
            type="button"
            variant="ghost"
          />
        }
      >
        <AtSign aria-hidden="true" className="size-3.5" />
        {compact ? null : <span>{t("chat.plugins.label")}</span>}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72 p-1" side="top">
        {plugins.length === 0 ? (
          <p className="px-2 py-3 text-xs text-muted-foreground">
            {t("chat.plugins.none")}
          </p>
        ) : null}
        {groups.map(({ title, items }) =>
          items.length === 0 ? null : (
            <DropdownMenuGroup key={title}>
              <DropdownMenuLabel className="px-2 py-1.5 text-xs">
                {t(title)}
              </DropdownMenuLabel>
              {items.map((plugin) => (
                <DropdownMenuItem
                  className="flex items-center gap-2.5 px-2 py-2"
                  closeOnClick={!plugin.ready}
                  disabled={plugin.blocked}
                  key={plugin.connectorId}
                  onClick={() => {
                    if (plugin.ready) onToggle(plugin)
                    else router.push(pluginSettingsPath)
                  }}
                >
                  <PluginIcon
                    iconUrl={plugin.iconUrl}
                    name={plugin.name}
                    size="sm"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-foreground">
                      {plugin.name}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {plugin.ready
                        ? plugin.publisher || plugin.description
                        : t(
                            plugin.blocked
                              ? "chat.plugins.blocked"
                              : plugin.off
                                ? "chat.plugins.off"
                                : "chat.plugins.connectFirst"
                          )}
                    </span>
                  </span>
                  {plugin.blocked ? null : plugin.ready ? (
                    isSelected(plugin) ? (
                      <Check
                        aria-label={t("chat.plugins.picked")}
                        className="size-4 shrink-0 text-primary"
                      />
                    ) : null
                  ) : (
                    <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-foreground">
                      {t(
                        plugin.off
                          ? "chat.plugins.turnOn"
                          : "chat.plugins.connect"
                      )}
                    </span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          )
        )}
        <DropdownMenuSeparator />
        {allowHref && plugins.some((plugin) => plugin.blocked) ? (
          <DropdownMenuItem
            className="gap-2 px-2 py-1.5 text-xs text-foreground"
            onClick={() => router.push(allowHref)}
          >
            <Plus aria-hidden="true" className="size-3.5" />
            {t("chat.plugins.allowHere")}
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuItem
          className="gap-2 px-2 py-1.5 text-xs text-muted-foreground"
          onClick={() => router.push(pluginSettingsPath)}
        >
          <Settings2 aria-hidden="true" className="size-3.5" />
          {t("chat.plugins.manage")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The plugins picked for the message, as chips above the text; each can be removed. */
export function ChatPickedPlugins({
  plugins,
  onRemove,
  disabled = false,
}: Readonly<{
  plugins: readonly AgentChatPlugin[]
  onRemove: (plugin: AgentChatPlugin) => void
  disabled?: boolean
}>) {
  const { t } = useLocale()
  if (plugins.length === 0) return null
  return (
    <div
      aria-label={t("chat.plugins.pickedList")}
      className="flex flex-wrap gap-1.5"
      role="list"
    >
      {plugins.map((plugin) => (
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 py-0.5 pr-1 pl-1 text-xs font-medium text-primary"
          key={plugin.connectorId}
          role="listitem"
        >
          <PluginIcon iconUrl={plugin.iconUrl} name={plugin.name} size="sm" />@
          {plugin.name}
          <Button
            aria-label={`${t("chat.plugins.remove")}: ${plugin.name}`}
            className="size-5 text-primary hover:text-primary"
            disabled={disabled}
            onClick={() => onRemove(plugin)}
            size="icon-xs"
            type="button"
            variant="ghost"
          >
            <X aria-hidden="true" />
          </Button>
        </span>
      ))}
    </div>
  )
}

/** The plugins a sent message used, shown on the person's message. */
export function ChatMessagePlugins({
  names,
}: Readonly<{ names?: readonly string[] | null }>) {
  if (!names?.length) return null
  return (
    <div className="mb-1.5 flex flex-wrap gap-1">
      {names.map((name) => (
        <span
          className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-medium text-primary"
          key={name}
        >
          @{name}
        </span>
      ))}
    </div>
  )
}
