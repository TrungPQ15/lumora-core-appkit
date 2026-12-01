"use client"

import Link from "next/link"
import { ArrowRight, Bot, MessageSquareText } from "lucide-react"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import { DashboardWidgetCard } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardWidgetCard"
import type { ChatAgent } from "@trungpq15/lumora-core-web/features/dashboard/model/agentSummary"
import type { WidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const visibleAgentLimit = 4

export function ChatAgentsCard({
  state,
  className,
}: Readonly<{ state: WidgetState<readonly ChatAgent[]>; className?: string }>) {
  const { t } = useLocale()

  return (
    <DashboardWidgetCard
      className={className}
      description={t("dashboard.chat.description")}
      empty={{ title: t("chat.noReadyAgents") }}
      icon={MessageSquareText}
      id="dashboard-chat"
      isEmpty={(agents) => agents.length === 0}
      link={{ href: "/chat", label: t("common.viewAll") }}
      state={state}
      title={t("dashboard.chat.title")}
    >
      {(agents) => (
        <ItemGroup className="gap-1">
          {agents.slice(0, visibleAgentLimit).map((agent) => {
            const Icon = Bot
            return (
              <Item
                className="group px-2"
                key={agent.id}
                render={
                  <Link
                    href={`/chat?agentId=${encodeURIComponent(agent.id)}`}
                  />
                }
                size="sm"
              >
                <ItemMedia
                  className="size-9 rounded-xl bg-primary/10 text-primary"
                  variant="icon"
                >
                  <Icon aria-hidden="true" />
                </ItemMedia>
                <ItemContent className="min-w-0">
                  <ItemTitle className="max-w-full">
                    <span className="truncate">{agent.name}</span>
                  </ItemTitle>
                  <ItemDescription className="line-clamp-1 text-xs">
                    {agent.description ||
                      agent.categoryName ||
                      t("agents.categoryNone")}
                  </ItemDescription>
                </ItemContent>
                <ItemActions className="shrink-0">
                  <span className="sr-only">{t("dashboard.chat.start")}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                  />
                </ItemActions>
              </Item>
            )
          })}
        </ItemGroup>
      )}
    </DashboardWidgetCard>
  )
}
