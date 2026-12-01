"use client"

import { useState } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import { ArrowLeft, RefreshCw, Search } from "lucide-react"
import {
  AgentSessionState,
  type AgentChatSession,
  type AgentListItemResponse,
} from "@trungpq15/lumora-ai-sdk"
import {
  Badge,
  Button,
  Input,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  SessionTimeline,
  sessionStateLabels,
} from "@trungpq15/lumora-core-web/features/agentChat/components/chatSessionTimeline"
import { filterSessions } from "@trungpq15/lumora-core-web/features/agentChat/model/sessionTimeline"
import {
  useGetAgentSessionTimelineQuery,
  useListAgentSessionsQuery,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { FilterTabs } from "@trungpq15/lumora-core-web/shared/components/filterTabs"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type StateFilter = AgentSessionState | "all"

/**
 * Phase 16 (P4), after Palantir's Agent Manager: the sessions automations started with this agent, filtered by state
 * and title, and each one's timeline at any point. People's own chats are private and never listed here.
 */
export function AgentSessionsPanel({
  agent,
}: Readonly<{ agent: AgentListItemResponse }>) {
  const { t, locale } = useLocale()
  const sessionsQuery = useListAgentSessionsQuery(agent.id)
  const [selected, setSelected] = useState<AgentChatSession | null>(null)
  const [stateFilter, setStateFilter] = useState<StateFilter>("all")
  const [search, setSearch] = useState("")
  const timelineQuery = useGetAgentSessionTimelineQuery(
    selected ? { agentId: agent.id, sessionId: selected.id } : skipToken
  )
  const formatTime = (value: string) => new Date(value).toLocaleString(locale)
  const sessions = sessionsQuery.data ?? []
  const shown = filterSessions(sessions, stateFilter, search)
  const count = (state: StateFilter) =>
    filterSessions(sessions, state, "").length

  return (
    <>
      <p className="text-sm text-muted-foreground">
        {t("agents.sessions.description")}
      </p>
      {selected ? (
        <div className="space-y-3">
          <Button onClick={() => setSelected(null)} size="sm" variant="ghost">
            <ArrowLeft aria-hidden="true" />
            {t("agents.sessions.back")}
          </Button>
          {timelineQuery.isLoading ? (
            <p className="text-sm text-muted-foreground" role="status">
              {t("agents.sessions.loading")}
            </p>
          ) : null}
          {timelineQuery.isError ? (
            <p className="text-sm text-destructive" role="alert">
              {getApiErrorMessage(
                timelineQuery.error,
                t("agents.sessions.loadFailed")
              )}
            </p>
          ) : null}
          {timelineQuery.data ? (
            <SessionTimeline timeline={timelineQuery.data} />
          ) : null}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <FilterTabs
              label={t("common.status")}
              onChange={setStateFilter}
              value={stateFilter}
              tabs={[
                {
                  value: "all",
                  label: t("agents.sessions.all"),
                  count: count("all"),
                },
                ...Object.values(AgentSessionState).map((state) => ({
                  value: state,
                  label: t(sessionStateLabels[state]),
                  count: count(state),
                })),
              ]}
            />
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  aria-label={t("agents.sessions.search")}
                  className="h-8 w-44 pl-7"
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={t("agents.sessions.search")}
                  value={search}
                />
              </div>
              <Button
                aria-label={t("agents.sessions.refresh")}
                disabled={sessionsQuery.isFetching}
                onClick={() => void sessionsQuery.refetch()}
                size="icon-sm"
                title={t("agents.sessions.refresh")}
                variant="outline"
              >
                <RefreshCw
                  aria-hidden="true"
                  className={
                    sessionsQuery.isFetching ? "animate-spin" : undefined
                  }
                />
              </Button>
            </div>
          </div>
          {sessionsQuery.isError ? (
            <p className="text-sm text-destructive" role="alert">
              {getApiErrorMessage(
                sessionsQuery.error,
                t("agents.sessions.loadFailed")
              )}
            </p>
          ) : null}
          {sessionsQuery.isLoading ? (
            <p className="text-sm text-muted-foreground" role="status">
              {t("agents.sessions.loading")}
            </p>
          ) : null}
          {!sessionsQuery.isLoading &&
          !sessionsQuery.isError &&
          sessions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("agents.sessions.empty")}
            </p>
          ) : null}
          {sessions.length > 0 && shown.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("agents.sessions.noMatch")}
            </p>
          ) : null}
          {shown.length > 0 ? (
            <div className="overflow-x-auto">
              <Table className="sm:min-w-[520px]">
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("agents.sessions.session")}</TableHead>
                    <TableHead className="hidden sm:table-cell">
                      {t("common.status")}
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      {t("agents.sessions.version")}
                    </TableHead>
                    <TableHead className="hidden text-right sm:table-cell">
                      {t("agents.updated")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shown.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell className="max-w-64">
                        <Button
                          className="h-auto max-w-full justify-start truncate p-0 font-medium"
                          onClick={() => setSelected(session)}
                          variant="link"
                        >
                          {session.title}
                        </Button>
                        {/* On a phone the secondary facts sit under the name instead of in columns that scroll away. */}
                        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:hidden">
                          <Badge variant="outline">
                            {t(sessionStateLabels[session.state])}
                          </Badge>
                          <span>{formatTime(session.updatedAt)}</span>
                        </span>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge variant="outline">
                          {t(sessionStateLabels[session.state])}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden text-sm text-muted-foreground sm:table-cell">
                        {session.agentVersionNumber
                          ? `v${session.agentVersionNumber}`
                          : "—"}
                      </TableCell>
                      <TableCell className="hidden text-right text-sm text-muted-foreground sm:table-cell">
                        {formatTime(session.updatedAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : null}
        </div>
      )}
    </>
  )
}
