"use client"

import { useDeferredValue, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Crown, Plus, Search, UsersRound } from "lucide-react"
import {
  Button,
  Input,
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import { useListChatAgentsQuery } from "@trungpq15/lumora-core-web/features/agentChat"
import { AgentStatus } from "@trungpq15/lumora-core-web/features/agentManagement"
import { useListAgentGroupsQuery } from "@trungpq15/lumora-core-web/features/agentWorkspace/api/agentWorkspaceApi"
import { AgentAvatar } from "@trungpq15/lumora-core-web/shared/components/agentAvatar"
import { GroupAvatarStack } from "@trungpq15/lumora-core-web/features/agentWorkspace/components/groupAvatarStack"
import { GroupDialog } from "@trungpq15/lumora-core-web/features/agentWorkspace/components/groupDialog"
import { groupParticipantCount } from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupForm"
import { normalizeSearchText } from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupMentions"
import {
  WorkspaceSelectionKind,
  type WorkspaceSelection,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/model/workspaceSelection"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

/** Circles per group row, including the user and the "+N" overflow. */
const maxGroupAvatars = 4

function matches(
  query: string,
  ...texts: readonly (string | null | undefined)[]
) {
  return (
    !query ||
    texts.some((text) => normalizeSearchText(text ?? "").includes(query))
  )
}

function InboxSkeleton() {
  return (
    <div aria-hidden="true" className="space-y-1 px-2">
      {[0, 1, 2].map((row) => (
        <div className="flex items-center gap-2.5 px-2 py-2" key={row}>
          <Skeleton className="size-8 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3 w-2/3" />
            <Skeleton className="h-2.5 w-full" />
          </div>
        </div>
      ))}
    </div>
  )
}

/** Messenger-style list of the agents and groups the user can chat with. */
export function WorkspaceInbox({
  selection,
}: Readonly<{ selection: WorkspaceSelection | null }>) {
  const { t } = useLocale()
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [creating, setCreating] = useState(false)
  const query = normalizeSearchText(useDeferredValue(search).trim())
  const agentsQuery = useListChatAgentsQuery()
  const groupsQuery = useListAgentGroupsQuery()
  const agents = useMemo(
    () =>
      (agentsQuery.data ?? []).filter(
        (agent) =>
          agent.status === AgentStatus.Ready ||
          agent.status === AgentStatus.Published
      ),
    [agentsQuery.data]
  )
  const visibleAgents = agents.filter((agent) =>
    matches(query, agent.name, agent.description)
  )
  const groups = groupsQuery.data ?? []
  const visibleGroups = groups.filter((group) =>
    matches(
      query,
      group.name,
      group.description,
      ...group.members.map((member) => member.name)
    )
  )
  // Like the direct chat, an agent route without an explicit agent opens the first ready agent.
  const selectedAgentId =
    selection?.kind === WorkspaceSelectionKind.Agent
      ? (selection.id ?? agents[0]?.id)
      : undefined
  const selectedGroupId =
    selection?.kind === WorkspaceSelectionKind.Group ? selection.id : undefined

  return (
    <nav
      aria-label={t("workspace.inbox")}
      className="flex min-h-0 flex-1 flex-col"
      data-testid="workspace-inbox"
    >
      <div className="shrink-0 space-y-2 p-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">{t("workspace.inbox")}</h2>
          <Button
            data-testid="new-group-button"
            onClick={() => setCreating(true)}
            size="sm"
            variant="outline"
          >
            <Plus aria-hidden="true" className="size-3.5" />
            {t("workspace.newGroup")}
          </Button>
        </div>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={t("workspace.search")}
            className="h-8 pl-8 text-sm"
            data-testid="inbox-search"
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("workspace.search")}
            type="search"
            value={search}
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain pb-4">
        <section aria-labelledby="workspace-inbox-agents">
          <h3
            className="px-4 pb-1 text-xs font-semibold text-muted-foreground"
            id="workspace-inbox-agents"
          >
            {t("workspace.agents")}
          </h3>
          {agentsQuery.isLoading ? (
            <>
              <span className="sr-only" role="status">
                {t("workspace.loadingAgents")}
              </span>
              <InboxSkeleton />
            </>
          ) : null}
          {agentsQuery.isError ? (
            <div className="px-4 text-xs text-destructive" role="alert">
              <p>
                {getApiErrorMessage(
                  agentsQuery.error,
                  t("workspace.agentsFailed")
                )}
              </p>
              <Button
                onClick={() => void agentsQuery.refetch()}
                size="sm"
                variant="ghost"
              >
                {t("chat.retry")}
              </Button>
            </div>
          ) : null}
          {agentsQuery.isSuccess && agents.length === 0 ? (
            <p className="px-4 text-xs text-muted-foreground">
              {t("workspace.noAgents")}
            </p>
          ) : null}
          {agents.length > 0 && visibleAgents.length === 0 ? (
            <p className="px-4 text-xs text-muted-foreground">
              {fillMessage(t("workspace.noResults"), { query: search.trim() })}
            </p>
          ) : null}
          <ItemGroup className="gap-0.5 px-2">
            {visibleAgents.map((agent) => {
              const selected = agent.id === selectedAgentId
              return (
                <Item
                  aria-current={selected ? "page" : undefined}
                  className={`px-2 py-2 ${selected ? "bg-primary/10 [a]:hover:bg-primary/15" : ""}`}
                  data-agent-id={agent.id}
                  data-testid="inbox-agent-item"
                  key={agent.id}
                  render={
                    <Link
                      href={`/chat?agentId=${encodeURIComponent(agent.id)}`}
                    />
                  }
                  size="xs"
                >
                  <ItemMedia>
                    <AgentAvatar agentId={agent.id} name={agent.name} />
                  </ItemMedia>
                  <ItemContent className="min-w-0 gap-0">
                    <ItemTitle className="max-w-full">
                      <span className="truncate">{agent.name}</span>
                    </ItemTitle>
                    {agent.description ? (
                      <ItemDescription className="line-clamp-1 text-xs">
                        {agent.description}
                      </ItemDescription>
                    ) : null}
                  </ItemContent>
                </Item>
              )
            })}
          </ItemGroup>
        </section>

        <section aria-labelledby="workspace-inbox-groups">
          <h3
            className="px-4 pb-1 text-xs font-semibold text-muted-foreground"
            id="workspace-inbox-groups"
          >
            {t("workspace.groups")}
          </h3>
          {groupsQuery.isLoading ? (
            <>
              <span className="sr-only" role="status">
                {t("workspace.loadingGroups")}
              </span>
              <InboxSkeleton />
            </>
          ) : null}
          {groupsQuery.isError ? (
            <div className="px-4 text-xs text-destructive" role="alert">
              <p>
                {getApiErrorMessage(
                  groupsQuery.error,
                  t("workspace.groupsFailed")
                )}
              </p>
              <Button
                onClick={() => void groupsQuery.refetch()}
                size="sm"
                variant="ghost"
              >
                {t("chat.retry")}
              </Button>
            </div>
          ) : null}
          {groupsQuery.isSuccess && groups.length === 0 ? (
            <div className="mx-4 rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground">
              <UsersRound aria-hidden="true" className="mb-1.5 size-4" />
              <p>{t("workspace.noGroups")}</p>
            </div>
          ) : null}
          {groups.length > 0 && visibleGroups.length === 0 ? (
            <p className="px-4 text-xs text-muted-foreground">
              {fillMessage(t("workspace.noResults"), { query: search.trim() })}
            </p>
          ) : null}
          <ItemGroup className="gap-0.5 px-2">
            {visibleGroups.map((group) => {
              const selected = group.id === selectedGroupId
              const members = [...group.members].sort(
                (left, right) =>
                  Number(right.isCoordinator) - Number(left.isCoordinator) ||
                  left.sortOrder - right.sortOrder
              )
              const coordinator = group.members.find(
                (member) =>
                  member.isCoordinator ||
                  member.agentId === group.coordinatorAgentId
              )
              return (
                <Item
                  aria-current={selected ? "page" : undefined}
                  className={`px-2 py-2 ${selected ? "bg-primary/10 [a]:hover:bg-primary/15" : ""}`}
                  data-group-id={group.id}
                  data-testid="inbox-group-item"
                  key={group.id}
                  render={<Link href={`/g/${encodeURIComponent(group.id)}`} />}
                  size="xs"
                >
                  <ItemMedia>
                    <GroupAvatarStack
                      max={maxGroupAvatars}
                      members={members}
                      testId="inbox-group-avatars"
                    />
                  </ItemMedia>
                  <ItemContent className="min-w-0 gap-0">
                    <ItemTitle className="max-w-full">
                      <span className="truncate">{group.name}</span>
                    </ItemTitle>
                    <ItemDescription className="flex min-w-0 items-center gap-1 text-xs">
                      <span className="shrink-0">
                        {fillMessage(t("workspace.memberCount"), {
                          count: groupParticipantCount(group),
                        })}
                      </span>
                      {coordinator ? (
                        <span className="flex min-w-0 items-center gap-0.5">
                          <span aria-hidden="true">·</span>
                          <Crown
                            aria-hidden="true"
                            className="size-3 shrink-0 text-warning"
                          />
                          <span className="truncate">
                            {fillMessage(t("workspace.coordinatorBadge"), {
                              name: coordinator.name,
                            })}
                          </span>
                        </span>
                      ) : null}
                    </ItemDescription>
                  </ItemContent>
                </Item>
              )
            })}
          </ItemGroup>
        </section>
      </div>

      <GroupDialog
        onOpenChange={setCreating}
        onSaved={(group) => router.push(`/g/${encodeURIComponent(group.id)}`)}
        open={creating}
      />
    </nav>
  )
}
