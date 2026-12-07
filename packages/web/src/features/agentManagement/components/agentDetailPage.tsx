"use client"

import {
  pillTabClass,
  pillTabListClass,
} from "@trungpq15/lumora-core-web/shared/components/pillTabs"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  ArrowLeft,
  BookOpen,
  Bot,
  FlaskConical,
  History,
  MessageCircle,
  MessageSquareText,
  Puzzle,
  Settings2,
  SlidersHorizontal,
  UsersRound,
} from "lucide-react"
import {
  Button,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import {
  useGetAgentQuery,
  useListAgentsQuery,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import { AgentStatus } from "@trungpq15/lumora-core-web/features/agentManagement/model/agentContracts"
import { useAgentRights } from "@trungpq15/lumora-core-web/features/agentManagement/model/agentRights"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { AgentStatusBadge } from "@trungpq15/lumora-ai-ui"
import {
  AgentEditorForm,
  visibilityLabels,
  type AgentEditorSection,
} from "./agentEditorForm"
import { AgentEvaluationsPanel } from "./agentEvaluationsPanel"
import { AgentMembersPanel } from "./agentMembersPanel"
import { AgentChannelsPanel } from "@trungpq15/lumora-core-web/features/channels/components/agentChannelsPanel"
import { AgentSessionsPanel } from "./agentSessionsPanel"

export type AgentPageTab =
  AgentEditorSection | "evaluations" | "sessions" | "members" | "channels"

const formTabs: ReadonlySet<AgentPageTab> = new Set<AgentPageTab>([
  "general",
  "tools",
  "session",
  "knowledge",
])

// One concern per tab (2026-11-20, the user asked not to put everything in one tab).
const tabs: ReadonlyArray<
  Readonly<{ id: AgentPageTab; label: MessageKey; icon: typeof Settings2 }>
> = [
  { id: "general", label: "agents.page.general", icon: Settings2 },
  { id: "tools", label: "agents.page.tools", icon: Puzzle },
  { id: "session", label: "agents.session.title", icon: SlidersHorizontal },
  { id: "knowledge", label: "agents.knowledgeFiles", icon: BookOpen },
  { id: "evaluations", label: "agents.evaluations.open", icon: FlaskConical },
  { id: "sessions", label: "agents.sessions.open", icon: History },
  { id: "members", label: "agents.members", icon: UsersRound },
  // 2026-12-07: Telegram and Messenger, for people who may connect channels.
  { id: "channels", label: "agents.page.channels", icon: MessageCircle },
]

/**
 * One agent on its own page (2026-11-20, the user found the editor dialog cramped): its configuration, evaluations,
 * automation sessions and members as tabs. `agentId` "new" creates an agent.
 */
export function AgentDetailPage({
  agentId,
  tab,
}: Readonly<{ agentId: string; tab?: string | null }>) {
  const { t } = useLocale()
  const router = useRouter()
  const session = useAuthSession()
  const rightsOf = useAgentRights()
  const isNew = agentId === "new"
  const listQuery = useListAgentsQuery({})
  const listItem = isNew
    ? undefined
    : listQuery.data?.find((agent) => agent.id === agentId)
  const detailQuery = useGetAgentQuery(isNew ? skipToken : agentId)
  const detail =
    detailQuery.currentData?.id === agentId
      ? detailQuery.currentData
      : undefined
  const can = rightsOf(listItem)
  const canCreate = hasPermission(session, PermissionCode.AgentCreate)
  const canEdit = isNew ? canCreate : can.update
  const visible = tabs.filter((item) => {
    if (item.id === "knowledge") return !isNew && can.knowledge
    if (formTabs.has(item.id)) return canEdit
    if (item.id === "channels")
      return (
        !isNew && hasPermission(session, PermissionCode.AgentManageChannels)
      )
    return !isNew && (item.id === "members" ? can.viewMembers : can.update)
  })
  // "config" was the single configuration tab before the split.
  const requested = tab === "config" ? "general" : tab
  const active = visible.find((item) => item.id === requested) ?? visible[0]
  const formSection =
    active && formTabs.has(active.id) ? (active.id as AgentEditorSection) : null
  const title = isNew
    ? t("agents.createAgent")
    : (detail?.name ?? listItem?.name ?? "")
  const missing = !isNew && listQuery.isSuccess && listItem === undefined

  const openTab = (next: AgentPageTab) =>
    router.replace(
      next === "general"
        ? `/agents/${agentId}`
        : `/agents/${agentId}?tab=${next}`
    )

  return (
    <div className="space-y-5">
      <PageHeading title={title || t("agents.title")} />
      <header className="space-y-3">
        <Button
          className="-ml-2.5"
          nativeButton={false}
          render={<Link href="/agents" />}
          size="sm"
          variant="ghost"
        >
          <ArrowLeft aria-hidden="true" />
          {t("agents.title")}
        </Button>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <span
              aria-hidden="true"
              className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"
            >
              <Bot className="size-6" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                {title ? (
                  <h2 className="min-w-0 truncate text-2xl font-semibold tracking-tight text-foreground">
                    {title}
                  </h2>
                ) : (
                  <Skeleton className="h-8 w-48" />
                )}
                {detail ? <AgentStatusBadge status={detail.status} /> : null}
              </div>
              {detail ? (
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {[
                    detail.categoryName,
                    t(visibilityLabels[detail.visibility]),
                    detail.deploymentModels.find((model) => model.isDefault)
                      ?.deploymentName,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              ) : null}
            </div>
          </div>
          {detail &&
          can.chat &&
          (detail.status === AgentStatus.Ready ||
            detail.status === AgentStatus.Published) ? (
            <Button
              className="self-start sm:self-center"
              nativeButton={false}
              render={
                <Link href={`/chat?agentId=${encodeURIComponent(detail.id)}`} />
              }
              variant="outline"
            >
              <MessageSquareText aria-hidden="true" />
              {t("nav.chat")}
            </Button>
          ) : null}
        </div>
      </header>

      {missing ? (
        <p className="text-sm text-muted-foreground" role="alert">
          {t("agents.page.notFound")}
        </p>
      ) : null}
      {listQuery.isError ? (
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(listQuery.error, t("agents.loadFailed"))}
        </p>
      ) : null}

      {!missing && visible.length > 1 ? (
        <div
          aria-label={t("agents.page.sections")}
          className={pillTabListClass}
          role="tablist"
        >
          {visible.map((item) => {
            const selected = item.id === active?.id
            const Icon = item.icon
            return (
              <Button
                aria-controls={`agent-page-${item.id}`}
                aria-selected={selected}
                className={`${pillTabClass(selected)} h-full rounded-md`}
                id={`agent-tab-${item.id}`}
                key={item.id}
                onClick={() => openTab(item.id)}
                role="tab"
                type="button"
                variant="ghost"
              >
                <Icon aria-hidden="true" />
                {t(item.label)}
              </Button>
            )
          })}
        </div>
      ) : null}

      {!missing && active ? (
        <div
          aria-labelledby={`agent-tab-${active.id}`}
          id={`agent-page-${active.id}`}
          role="tabpanel"
        >
          {/* The form stays mounted on every tab, so edits are kept while another tab is open; one Save covers them. */}
          {visible.some((item) => formTabs.has(item.id)) ? (
            <div hidden={formSection === null}>
              <AgentEditorForm
                section={formSection ?? "general"}
                agent={detail}
                agentId={isNew ? null : agentId}
                canManageKnowledge={can.knowledge}
                canSave={isNew ? canCreate : can.update}
                error={detailQuery.error}
                isError={detailQuery.isError}
                isLoading={
                  !isNew && detail === undefined && !detailQuery.isError
                }
                key={`${agentId}:${detail?.id ?? "loading"}`}
                onClose={() => router.push("/agents")}
                onSaved={(saved) => {
                  if (saved?.status === AgentStatus.Ready) {
                    const defaultDeployment = saved.deploymentModels.find(
                      (deployment) => deployment.isDefault
                    )
                    notify.success(
                      defaultDeployment
                        ? `${t("agents.agentReady")}: ${saved.name} (${defaultDeployment.deploymentName})`
                        : t("agents.actionSaved")
                    )
                  } else {
                    notify.success(t("agents.actionSaved"))
                  }
                  // A new agent continues on its own page.
                  if (isNew && saved) router.replace(`/agents/${saved.id}`)
                }}
              />
            </div>
          ) : null}
          {active.id === "evaluations" && detail ? (
            <AgentEvaluationsPanel
              agent={{
                id: detail.id,
                name: detail.name,
                sessionInputs: detail.sessionSetup?.inputs ?? null,
              }}
            />
          ) : null}
          {active.id === "sessions" && listItem ? (
            <AgentSessionsPanel agent={listItem} />
          ) : null}
          {active.id === "channels" && !isNew ? (
            <AgentChannelsPanel agentId={agentId} />
          ) : null}
          {active.id === "members" && listItem ? (
            <AgentMembersPanel
              agent={listItem}
              canManageMembers={can.manageMembers}
              onLeft={() => router.push("/agents")}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
