"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { buttonVariants } from "@trungpq15/lumora-core-web/components/controls"
import { WorkspaceInbox } from "@trungpq15/lumora-core-web/features/agentWorkspace/components/workspaceInbox"
import { resolveWorkspaceView } from "@trungpq15/lumora-core-web/features/agentWorkspace/model/workspaceSelection"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function WorkspaceBackLink({
  compact = false,
}: Readonly<{ compact?: boolean }>) {
  const { t } = useLocale()
  return (
    <Link
      aria-label={compact ? t("workspace.back") : undefined}
      className={`${buttonVariants({ size: compact ? "icon-sm" : "sm", variant: "ghost" })} shrink-0 lg:hidden`}
      data-testid="workspace-back-button"
      href="/chat"
      title={compact ? t("workspace.back") : undefined}
    >
      <ArrowLeft aria-hidden="true" className="size-4" />
      {compact ? null : <span>{t("workspace.back")}</span>}
    </Link>
  )
}

/**
 * Inbox + conversation. Wide screens show both columns; narrow screens show either the inbox or the open
 * conversation, driven purely by the route so it needs no viewport measurement. Conversation headers render
 * `WorkspaceBackLink` themselves so narrow screens can return to the inbox.
 */
export function AgentWorkspaceLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const view = resolveWorkspaceView(pathname, searchParams.get("agentId"))

  return (
    <div
      className="flex min-h-0 flex-1 overflow-hidden"
      data-testid="agent-workspace"
    >
      <div
        className={`${view.conversationOpen ? "hidden lg:flex" : "flex"} min-h-0 w-full shrink-0 flex-col border-border bg-card lg:w-72 lg:border-r`}
      >
        <WorkspaceInbox selection={view.selection} />
      </div>
      <div
        className={`${view.conversationOpen ? "flex" : "hidden lg:flex"} min-h-0 min-w-0 flex-1 flex-col`}
      >
        {children}
      </div>
    </div>
  )
}
