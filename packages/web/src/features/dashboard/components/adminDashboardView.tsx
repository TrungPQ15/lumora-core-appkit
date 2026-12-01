"use client"

import {
  Bot,
  BrainCircuit,
  Building2,
  ClipboardList,
  ShieldCheck,
  UsersRound,
} from "lucide-react"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  DashboardBlocks,
  type CoreDashboardBlock,
} from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardBlocks"
import { productQuickActions } from "@trungpq15/lumora-core-web/features/dashboard/model/productQuickActions"
import { useLumoraProduct } from "@trungpq15/lumora-core-web/features/product/lumoraProductContext"
import { AgentStatusCard } from "@trungpq15/lumora-core-web/features/dashboard/components/agentStatusCard"
import { DashboardQuickActions } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardQuickActions"
import type { DashboardStat } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardStatCard"
import type { DashboardStatEntry } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardStatGrid"
import { RecentActivityCard } from "@trungpq15/lumora-core-web/features/dashboard/components/recentActivityCard"
import { TenantOverviewCard } from "@trungpq15/lumora-core-web/features/dashboard/components/tenantOverviewCard"
import { UserDirectoryCard } from "@trungpq15/lumora-core-web/features/dashboard/components/userDirectoryCard"
import { useAdminDashboardData } from "@trungpq15/lumora-core-web/features/dashboard/hooks/useAdminDashboardData"
import type { DashboardAccess } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardAccess"
import { resolveQuickActions } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardActions"
import {
  fillMessage,
  formatCount,
} from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"
import { mapWidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** Workspace administration: every widget is shown only when its own view permission was granted. */
export function AdminDashboardView({
  access,
}: Readonly<{ access: DashboardAccess }>) {
  const session = useAuthSession()
  const { locale, t } = useLocale()
  const data = useAdminDashboardData(access)
  const count = (value: number) => formatCount(value, locale)

  const stats: DashboardStatEntry[] = [
    {
      id: "users",
      visible: access.users,
      label: t("dashboard.metric.users"),
      href: "/users",
      icon: UsersRound,
      state: mapWidgetState(data.users, (summary) => ({
        value: count(summary.total),
      })),
    },
    {
      id: "agents",
      visible: access.agents,
      label: t("dashboard.metric.agentsTotal"),
      href: "/agents",
      icon: Bot,
      state: mapWidgetState(data.agents, (summary): DashboardStat => ({
        value: count(summary.total),
        hint: fillMessage(t("dashboard.metric.agentsHint"), {
          count: count(summary.chatReady),
        }),
      })),
    },
    {
      id: "tenants",
      visible: access.tenants,
      label: t("nav.tenants"),
      href: "/tenants",
      icon: Building2,
      state: mapWidgetState(data.tenants, (summary) => ({
        value: count(summary.total),
      })),
    },
    {
      id: "aiModels",
      visible: access.aiModels,
      label: t("dashboard.metric.models"),
      href: "/admin/ai/model-deployments",
      icon: BrainCircuit,
      state: mapWidgetState(data.aiModels, (summary) => ({
        value: count(summary.enabled),
        hint: fillMessage(t("dashboard.metric.modelsHint"), {
          total: count(summary.total),
        }),
      })),
    },
    {
      id: "roles",
      visible: access.roles,
      label: t("permissions.rolesSummary"),
      href: "/permissions",
      icon: ShieldCheck,
      state: mapWidgetState(data.roles, (summary): DashboardStat => ({
        value: count(summary.total),
        hint:
          summary.active === null
            ? undefined
            : fillMessage(t("dashboard.metric.rolesHint"), {
                count: count(summary.active),
              }),
      })),
    },
    {
      id: "audit",
      visible: access.audit,
      label: t("dashboard.metric.audit"),
      href: "/audit-logs",
      icon: ClipboardList,
      state: mapWidgetState(data.audit, (summary): DashboardStat =>
        summary.exceptions > 0
          ? {
              value: count(summary.total),
              hint: fillMessage(t("dashboard.metric.auditAttention"), {
                count: count(summary.exceptions),
              }),
              hintTone: "warning",
            }
          : {
              value: count(summary.total),
              hint: fillMessage(t("dashboard.metric.auditBreakdown"), {
                system: count(summary.system),
                payment: count(summary.payment),
              }),
            }
      ),
    },
  ]

  const product = useLumoraProduct()
  const blocks: CoreDashboardBlock[] = [
    { kind: "stats", id: "admin.overview", order: 30, stats },
    {
      kind: "widget",
      id: "agentStatus",
      order: 40,
      width: "third",
      visible: access.agents,
      content: <AgentStatusCard state={data.agents} />,
    },
    {
      kind: "widget",
      id: "recentActivity",
      order: 41,
      width: "twoThirds",
      visible: access.audit,
      content: <RecentActivityCard state={data.audit} />,
    },
    {
      kind: "widget",
      id: "userDirectory",
      order: 50,
      width: "half",
      visible: access.users,
      content: <UserDirectoryCard state={data.users} />,
    },
    {
      kind: "widget",
      id: "tenantOverview",
      order: 51,
      width: "half",
      visible: access.tenants,
      content: <TenantOverviewCard state={data.tenants} />,
    },
  ]

  return (
    <div className="space-y-5">
      <DashboardBlocks blocks={blocks} tenantId={null} view="admin" />
      <DashboardQuickActions
        actions={resolveQuickActions(
          access,
          "admin",
          productQuickActions(product, session)
        )}
      />
    </div>
  )
}
