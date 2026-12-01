"use client"

import { Bell, CreditCard, MessageSquareText } from "lucide-react"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  DashboardBlocks,
  type CoreDashboardBlock,
} from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardBlocks"
import { productQuickActions } from "@trungpq15/lumora-core-web/features/dashboard/model/productQuickActions"
import { useLumoraProduct } from "@trungpq15/lumora-core-web/features/product/lumoraProductContext"
import { ChatAgentsCard } from "@trungpq15/lumora-core-web/features/dashboard/components/chatAgentsCard"
import { DashboardQuickActions } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardQuickActions"
import type { DashboardStat } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardStatCard"
import type { DashboardStatEntry } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardStatGrid"
import { NotificationsCard } from "@trungpq15/lumora-core-web/features/dashboard/components/notificationsCard"
import { useMemberDashboardData } from "@trungpq15/lumora-core-web/features/dashboard/hooks/useMemberDashboardData"
import type { DashboardAccess } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardAccess"
import { resolveQuickActions } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardActions"
import {
  fillMessage,
  formatCount,
} from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"
import { planLabelKeys } from "@trungpq15/lumora-core-web/features/dashboard/model/planLabels"
import { mapWidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import type { SubscriptionResponse } from "@trungpq15/lumora-core-web/features/billing"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** The member's own space: inbox, subscription, the agents they can talk to, and what the product adds. */
export function MemberDashboardView({
  access,
  tenantId,
}: Readonly<{ access: DashboardAccess; tenantId: string | null }>) {
  const { locale, t } = useLocale()
  const session = useAuthSession()
  const data = useMemberDashboardData(access)
  const count = (value: number) => formatCount(value, locale)

  function subscriptionStat(current: SubscriptionResponse): DashboardStat {
    const value = current.plan
      ? t(planLabelKeys[current.plan])
      : t("billing.free")
    if (current.isActive && current.expiresAt) {
      const expiry = new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
      }).format(new Date(current.expiresAt))
      return {
        value,
        hint: `${t("billing.expiresAt")} ${expiry}`,
        hintTone: "success",
      }
    }
    return { value, hint: t("billing.inactive") }
  }

  const stats: DashboardStatEntry[] = [
    {
      id: "unread",
      visible: access.notifications,
      label: t("notifications.unread"),
      href: "/notifications",
      icon: Bell,
      state: mapWidgetState(data.notifications, (summary) => ({
        value: count(summary.unread),
        hint: fillMessage(t("dashboard.hint.total"), {
          count: count(summary.total),
        }),
      })),
    },
    {
      id: "plan",
      visible: access.billing,
      label: t("billing.currentPlan"),
      href: "/billing",
      icon: CreditCard,
      state: mapWidgetState(data.subscription, subscriptionStat),
    },
    {
      id: "chat",
      visible: access.chat,
      label: t("dashboard.chat.metric"),
      href: "/chat",
      icon: MessageSquareText,
      state: mapWidgetState(data.chatAgents, (agents) => ({
        value: count(agents.length),
      })),
    },
  ]
  const product = useLumoraProduct()
  const blocks: CoreDashboardBlock[] = [
    { kind: "stats", id: "member.overview", order: 10, stats },
    {
      kind: "widget",
      id: "notifications",
      order: 21,
      width: "third",
      visible: access.notifications,
      content: <NotificationsCard state={data.notifications} />,
    },
    {
      kind: "widget",
      id: "chatAgents",
      order: 40,
      width: "half",
      visible: access.chat,
      content: <ChatAgentsCard state={data.chatAgents} />,
    },
  ]

  return (
    <div className="space-y-5">
      <DashboardBlocks blocks={blocks} tenantId={tenantId} view="member" />
      <DashboardQuickActions
        actions={resolveQuickActions(
          access,
          "member",
          productQuickActions(product, session)
        )}
      />
    </div>
  )
}
