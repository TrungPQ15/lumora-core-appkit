"use client"

import { useMemo } from "react"
import {
  BadgePercent,
  Bell,
  Blocks,
  Bot,
  BrainCircuit,
  Building2,
  CalendarClock,
  ChartColumn,
  ClipboardList,
  CreditCard,
  FolderTree,
  Headset,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  Mail,
  MailCheck,
  Megaphone,
  MessageSquareText,
  Network,
  Scale,
  ScrollText,
  Settings2,
  ShieldCheck,
  UsersRound,
} from "lucide-react"
import { PermissionCode } from "@trungpq15/lumora-core-web/features/accessControl/model/permissionCodes"
import { useLumoraProduct } from "@trungpq15/lumora-core-web/features/product/lumoraProductContext"
import type {
  ProductNavItem,
  ProductNavSection,
} from "@trungpq15/lumora-core-web/features/product/lumoraProduct"

/** The "account" entry (Settings) stays alone at the foot of the menu and is never grouped. */
export type NavigationSection = ProductNavSection | "account"

export type NavigationLink = Omit<ProductNavItem, "section"> &
  Readonly<{
    section: NavigationSection
    /** The agent library is listed for chat-only members only when they manage an agent. */
    listedOnlyForAgentManagers?: boolean
  }>

const coreLinks: readonly NavigationLink[] = [
  {
    href: "/dashboard",
    order: 10,
    label: "nav.dashboard",
    icon: LayoutDashboard,
    section: "workspace",
    requiredPermissions: [PermissionCode.OverviewView],
  },
  // 2026-12-07: the workspace's activity charts sit right under the dashboard (same readers as the audit log, so
  // members without that permission never see the entry).
  {
    href: "/statistics",
    order: 15,
    label: "nav.statistics",
    icon: ChartColumn,
    section: "workspace",
    requiredPermissions: [PermissionCode.AuditView],
  },
  // 2026-12-07: customer conversations from Telegram and Messenger, for the people who answer them.
  {
    href: "/inbox",
    order: 18,
    label: "nav.inbox",
    icon: Inbox,
    section: "workspace",
    requiredPermissions: [PermissionCode.InboxUse],
  },
  {
    href: "/notifications",
    order: 20,
    label: "nav.notifications",
    icon: Bell,
    section: "workspace",
    requiredPermissions: [PermissionCode.NotificationsView],
  },
  {
    href: "/chat",
    order: 30,
    label: "nav.chat",
    icon: MessageSquareText,
    section: "workspace",
    requiredPermissions: [PermissionCode.AgentChat],
  },
  {
    href: "/users",
    order: 10,
    label: "nav.users",
    icon: UsersRound,
    section: "management",
    requiredPermissions: [PermissionCode.UserView],
  },
  {
    href: "/departments",
    order: 15,
    label: "nav.departments",
    icon: FolderTree,
    section: "management",
    requiredPermissions: [PermissionCode.DepartmentView],
  },
  {
    href: "/permissions",
    order: 20,
    label: "nav.permissions",
    icon: ShieldCheck,
    section: "management",
    requiredPermissions: [PermissionCode.RoleView],
  },
  {
    href: "/audit-logs",
    order: 30,
    label: "nav.auditLogs",
    icon: ClipboardList,
    section: "management",
    requiredPermissions: [PermissionCode.AuditView],
  },
  {
    href: "/agents",
    order: 40,
    label: "nav.agents",
    icon: Bot,
    section: "management",
    requiredPermissions: [PermissionCode.AgentView, PermissionCode.AgentChat],
    listedOnlyForAgentManagers: true,
  },
  {
    href: "/ontology",
    order: 50,
    label: "nav.ontology",
    icon: Network,
    section: "management",
    requiredPermissions: [PermissionCode.OntologyView],
  },
  {
    href: "/admin/ai/model-deployments",
    order: 60,
    label: "nav.aiModels",
    icon: BrainCircuit,
    section: "management",
    requiredPermissions: [PermissionCode.AiModelView],
  },
  {
    href: "/admin/billing",
    order: 80,
    label: "nav.billingAdmin",
    icon: BadgePercent,
    section: "management",
    requiredPermissions: [PermissionCode.BillingManage],
  },
  // Email campaigns (2026-11-28): first in the Email group.
  {
    href: "/admin/email-campaigns",
    order: 84,
    label: "nav.emailCampaigns",
    icon: Megaphone,
    section: "management",
    requiredPermissions: [PermissionCode.EmailCampaignView],
  },
  {
    href: "/admin/email-templates",
    order: 85,
    label: "nav.emailTemplates",
    icon: Mail,
    section: "management",
    requiredPermissions: [PermissionCode.EmailTemplateView],
  },
  {
    href: "/admin/email-settings",
    order: 86,
    label: "nav.emailSettings",
    icon: MailCheck,
    section: "management",
    requiredPermissions: [PermissionCode.EmailTemplateView],
  },
  {
    href: "/admin/email-deliveries",
    order: 87,
    label: "nav.emailDeliveries",
    icon: ScrollText,
    section: "management",
    requiredPermissions: [PermissionCode.EmailTemplateView],
  },
  {
    href: "/admin/legal",
    order: 88,
    label: "nav.legal",
    icon: Scale,
    section: "management",
    requiredPermissions: [PermissionCode.LegalManage],
  },
  {
    href: "/admin/jobs",
    order: 89,
    label: "nav.jobSchedule",
    icon: CalendarClock,
    section: "management",
    requiredPermissions: [PermissionCode.JobsManage],
  },
  {
    href: "/admin/plugins",
    order: 91,
    label: "nav.pluginCatalog",
    icon: Blocks,
    section: "management",
    requiredPermissions: [PermissionCode.PluginCatalogManage],
  },
  {
    href: "/admin/help",
    order: 90,
    label: "nav.helpAdmin",
    icon: Headset,
    section: "management",
    requiredPermissions: [PermissionCode.HelpCenterManage],
  },
  {
    href: "/tenants",
    order: 100,
    label: "nav.tenants",
    icon: Building2,
    section: "management",
    requiredPermissions: [
      PermissionCode.TenantView,
      PermissionCode.TenantCreate,
      PermissionCode.TenantUpdate,
      PermissionCode.TenantDelete,
      PermissionCode.TenantActivate,
      PermissionCode.TenantDeactivate,
      PermissionCode.TenantManage,
      PermissionCode.TenantManageDomains,
      PermissionCode.TenantManageMembers,
    ],
  },
  // Everyday pages after the product's (which use orders below 70).
  {
    href: "/billing",
    order: 70,
    label: "nav.billing",
    icon: CreditCard,
    section: "workspace",
    requiredPermissions: [PermissionCode.BillingView],
  },
  {
    href: "/help",
    order: 80,
    label: "nav.help",
    icon: LifeBuoy,
    section: "workspace",
    requiredPermissions: [PermissionCode.HelpCenterView],
  },
  {
    href: "/settings",
    order: 90,
    label: "nav.settings",
    icon: Settings2,
    section: "account",
    requiredPermissions: [PermissionCode.SettingsView],
  },
]

const sectionOrder: Readonly<Record<NavigationSection, number>> = {
  workspace: 0,
  management: 1,
  account: 2,
}

/** Every menu entry, Core's and the product's, in menu order: everyday pages, administration, then the foot. */
export function useNavigationCatalog(): readonly NavigationLink[] {
  const navigation = useLumoraProduct().navigation
  return useMemo(
    () =>
      [...coreLinks, ...(navigation ?? [])].sort(
        (left, right) =>
          sectionOrder[left.section] - sectionOrder[right.section] ||
          left.order - right.order
      ),
    [navigation]
  )
}
