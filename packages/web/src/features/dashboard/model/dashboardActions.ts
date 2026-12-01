import {
  Bell,
  Bot,
  BrainCircuit,
  Building2,
  ClipboardList,
  CreditCard,
  MessageSquareText,
  Settings2,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import type {
  DashboardAccess,
  DashboardCapability,
  DashboardViewId,
} from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardAccess"

export type DashboardQuickAction = Readonly<{
  id: string
  href: string
  labelKey: MessageKey
  icon: LucideIcon
  view: DashboardViewId
  /** Position in the view's list; products place theirs between Core's (10, 20, 30…). */
  order: number
}>

type CoreQuickAction = DashboardQuickAction &
  Readonly<{ capability: DashboardCapability }>

const coreQuickActions: readonly CoreQuickAction[] = [
  {
    id: "users",
    capability: "users",
    href: "/users",
    labelKey: "nav.users",
    icon: UsersRound,
    view: "admin",
    order: 10,
  },
  {
    id: "agents",
    capability: "agents",
    href: "/agents",
    labelKey: "nav.agents",
    icon: Bot,
    view: "admin",
    order: 20,
  },
  {
    id: "roles",
    capability: "roles",
    href: "/permissions",
    labelKey: "nav.permissions",
    icon: ShieldCheck,
    view: "admin",
    order: 30,
  },
  {
    id: "tenants",
    capability: "tenants",
    href: "/tenants",
    labelKey: "nav.tenants",
    icon: Building2,
    view: "admin",
    order: 40,
  },
  {
    id: "aiModels",
    capability: "aiModels",
    href: "/admin/ai/model-deployments",
    labelKey: "nav.aiModels",
    icon: BrainCircuit,
    view: "admin",
    order: 50,
  },
  {
    id: "audit",
    capability: "audit",
    href: "/audit-logs",
    labelKey: "nav.auditLogs",
    icon: ClipboardList,
    view: "admin",
    order: 60,
  },
  {
    id: "chat",
    capability: "chat",
    href: "/chat",
    labelKey: "nav.chat",
    icon: MessageSquareText,
    view: "member",
    order: 10,
  },
  {
    id: "notifications",
    capability: "notifications",
    href: "/notifications",
    labelKey: "nav.notifications",
    icon: Bell,
    view: "member",
    order: 20,
  },
  {
    id: "billing",
    capability: "billing",
    href: "/billing",
    labelKey: "nav.billing",
    icon: CreditCard,
    view: "member",
    order: 30,
  },
  {
    id: "settings",
    capability: "settings",
    href: "/settings",
    labelKey: "nav.settings",
    icon: Settings2,
    view: "member",
    order: 40,
  },
]

/** Core shortcuts the user may open, plus the product's permitted ones, in order. */
export function resolveQuickActions(
  access: DashboardAccess,
  view?: DashboardViewId,
  productActions: readonly DashboardQuickAction[] = []
): DashboardQuickAction[] {
  return [
    ...coreQuickActions.filter((action) => access[action.capability]),
    ...productActions,
  ]
    .filter((action) => view === undefined || action.view === view)
    .sort((left, right) => left.order - right.order)
}
