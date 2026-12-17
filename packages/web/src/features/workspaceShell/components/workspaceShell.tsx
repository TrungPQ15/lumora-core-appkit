"use client"

import { isMaintenanceError } from "@trungpq15/lumora-core-web/shared/api/maintenance"
import { SplashScreen } from "@trungpq15/lumora-core-web/shared/components/splashScreen"
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
} from "lucide-react"
import {
  Button,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  startAuthSession,
  useAuthSession,
  useCurrentProfileQuery,
} from "@trungpq15/lumora-core-web/features/auth"
import {
  hasAnyPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { useSupportAttentionQuery } from "@trungpq15/lumora-core-web/features/helpCenter/api/helpCenterApi"
import { FloatingAgentChat } from "@trungpq15/lumora-core-web/features/agentChat"
import { useListAgentsQuery } from "@trungpq15/lumora-core-web/features/agentManagement"
import { NotificationBell } from "@trungpq15/lumora-core-web/features/notifications"
import { TenantSwitcher } from "@trungpq15/lumora-core-web/features/tenantManagement"
import { useCurrentTenantDisplayName } from "@trungpq15/lumora-core-web/features/tenantManagement/hooks/useTenantDisplayName"
import { DocumentTitle } from "@trungpq15/lumora-core-web/shared/components/documentTitle"
import { useIsFocusMode } from "@trungpq15/lumora-core-web/shared/hooks/useFocusMode"
import {
  isBoolean,
  usePersistentState,
} from "@trungpq15/lumora-core-web/shared/hooks/usePersistentState"
import { LocaleSwitcher } from "@trungpq15/lumora-core-web/shared/components/localeSwitcher"
import { ThemeSwitcher } from "@trungpq15/lumora-core-web/shared/components/themeSwitcher"
import { StatusPage } from "@trungpq15/lumora-core-web/shared/components/statusPage"
import { StatusPageKind } from "@trungpq15/lumora-core-web/shared/components/statusPageKind"
import { LegalAcceptanceGate } from "@trungpq15/lumora-core-web/features/legal/components/legalAcceptanceGate"
import { PersonDepartmentsProvider } from "@trungpq15/lumora-core-web/features/people/components/personDepartmentsProvider"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { useGetNavigationLayoutQuery } from "@trungpq15/lumora-core-web/features/navigation/api/navigationApi"
import {
  useNavigationCatalog,
  type NavigationLink,
} from "@trungpq15/lumora-core-web/features/navigation/model/navigationCatalog"
import {
  arrangeNavigation,
  defaultNavigationGroups,
} from "@trungpq15/lumora-core-web/features/navigation/model/navigationLayout"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { WorkspaceMobileNavigation } from "./workspaceMobileNavigation"
import { WorkspaceUserMenu } from "./workspaceUserMenu"

type WorkspaceLink = NavigationLink

function subscribeToHydration() {
  return () => {}
}

function getClientHydrationSnapshot() {
  return true
}

function getServerHydrationSnapshot() {
  return false
}

function canOpen(link: WorkspaceLink, permissions: ReadonlySet<string>) {
  return (
    !link.requiredPermissions ||
    hasAnyPermission(permissions, link.requiredPermissions)
  )
}

// The agent library is listed (and opens) only for admins or chat-only members who manage an agent.
function isListed(
  link: WorkspaceLink,
  permissions: ReadonlySet<string>,
  managesAgents: boolean
) {
  return (
    canOpen(link, permissions) &&
    (!link.listedOnlyForAgentManagers ||
      permissions.has(PermissionCode.AgentView) ||
      managesAgents)
  )
}

function isActiveLink(link: WorkspaceLink, pathname: string) {
  return (
    pathname === link.href ||
    pathname.startsWith(`${link.href}/`) ||
    (link.href === "/chat" &&
      (pathname.startsWith("/c/") || pathname.startsWith("/g/")))
  )
}

const isOpenGroups = (value: unknown): value is Record<string, boolean> =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value) &&
  Object.values(value).every((item) => typeof item === "boolean")

function CountBadge({
  count,
  collapsed,
  label,
}: Readonly<{ count: number; collapsed?: boolean; label: string }>) {
  return (
    <span
      className={`${collapsed ? "absolute -top-0.5 -right-0.5 min-w-4 px-1 text-[10px]" : "ml-auto min-w-5 px-1.5 text-[11px]"} rounded-full bg-primary text-center font-semibold leading-4 tabular-nums text-primary-foreground`}
      title={label}
    >
      {count > 99 ? "99+" : count}
    </span>
  )
}

function NavigationLink({
  link,
  pathname,
  collapsed,
  onNavigate,
  badge,
}: {
  link: WorkspaceLink
  pathname: string
  collapsed?: boolean
  onNavigate?: () => void
  /** Things waiting on this page, such as support requests nobody answered yet. */
  badge?: number
}) {
  const { t } = useLocale()
  const Icon = link.icon
  const isActive = isActiveLink(link, pathname)

  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      aria-label={
        badge
          ? `${t(link.label)} (${fillMessage(t("nav.waitingCount"), { count: badge })})`
          : t(link.label)
      }
      className={`group/nav relative flex items-center rounded-md text-[13px] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-sidebar-ring ${collapsed ? "mx-auto size-10 justify-center p-0" : "min-h-8 w-full gap-3 px-3"} ${isActive ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground" : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"}`}
      href={link.href}
      onClick={onNavigate}
      title={collapsed ? t(link.label) : undefined}
    >
      <Icon
        aria-hidden="true"
        className={`size-4 shrink-0 transition-colors ${isActive ? "text-sidebar-primary" : "text-sidebar-foreground/60 group-hover/nav:text-sidebar-accent-foreground"}`}
      />
      {!collapsed ? <span className="truncate">{t(link.label)}</span> : null}
      {link.href === "/chat" ? (
        <span
          className={`${collapsed ? "absolute top-2 right-2" : "ml-auto"} size-1.5 rounded-full ${isActive ? "bg-success" : "bg-info"}`}
        />
      ) : null}
      {badge ? (
        <CountBadge
          collapsed={collapsed}
          count={badge}
          label={fillMessage(t("nav.waitingCount"), { count: badge })}
        />
      ) : null}
    </Link>
  )
}

/**
 * The menu: everyday pages, then the "Administration" pages, with the groups an administrator arranged for the tenant
 * (Settings > Menu; the default groups People, AI and agents, Email otherwise). Each group opens and closes on its own (any
 * number open, remembered on this device); groups start folded, and opening one of a group's pages unfolds that group
 * without folding the others. Settings stays alone at the foot.
 */
// A stable "no group open" value (a new {} each render made the accordion snap back to the current page's group).
const noOpenGroups: Record<string, boolean> = {}

function WorkspaceNavigation({
  pathname,
  permissions,
  managesAgents,
  collapsed,
  onNavigate,
}: {
  pathname: string
  permissions: ReadonlySet<string>
  managesAgents: boolean
  collapsed?: boolean
  onNavigate?: () => void
}) {
  const { t } = useLocale()
  const links = useNavigationCatalog()
  const layout = useGetNavigationLayoutQuery()
  const groups = layout.data?.groups ?? defaultNavigationGroups
  const [openGroups, setOpenGroups] = usePersistentState<
    Record<string, boolean>
  >("lumora-nav-open-groups", noOpenGroups, isOpenGroups)
  const visibleLinks = links.filter((link) =>
    isListed(link, permissions, managesAgents)
  )
  const footerLinks = visibleLinks.filter((link) => link.section === "account")
  const sections = (["workspace", "management"] as const)
    .map((section) => ({
      section,
      entries: arrangeNavigation(
        visibleLinks.filter((link) => link.section === section),
        groups
      ),
    }))
    .filter((item) => item.entries.length > 0)
  const activeGroup = sections
    .flatMap((item) => item.entries)
    .find(
      (entry) =>
        entry.kind === "group" &&
        entry.links.some((link) => isActiveLink(link, pathname))
    )
  const activeGroupId =
    activeGroup?.kind === "group" ? activeGroup.group.id : undefined

  // Opening a page unfolds its group (so the open page is visible) and leaves the other groups as they were.
  useEffect(() => {
    if (activeGroupId)
      setOpenGroups((current) =>
        current[activeGroupId] ? current : { ...current, [activeGroupId]: true }
      )
  }, [activeGroupId, setOpenGroups])

  // Support requests waiting for me (mine or my department's) and for nobody; checked every 5 minutes (owner,
  // 2026-11-26) and when the tab comes back into view.
  const supportAttention = useSupportAttentionQuery(undefined, {
    skip: !permissions.has(PermissionCode.HelpCenterManage),
    pollingInterval: 300_000,
    skipPollingIfUnfocused: true,
    refetchOnFocus: true,
  })
  const badges: Readonly<Record<string, number>> = {
    "/admin/help":
      (supportAttention.currentData?.mine ?? 0) +
      (supportAttention.currentData?.unassigned ?? 0),
  }
  const renderLink = (link: WorkspaceLink) => (
    <NavigationLink
      badge={badges[link.href]}
      collapsed={collapsed}
      key={link.href}
      link={link}
      onNavigate={onNavigate}
      pathname={pathname}
    />
  )

  return (
    <>
      <nav
        aria-label={t("nav.workspace")}
        className={`flex-1 overflow-y-auto py-3 ${collapsed ? "px-2" : "px-3"}`}
      >
        {sections.map(({ section, entries }, index) => (
          <section
            aria-label={
              section === "management" ? t("nav.management") : undefined
            }
            className={
              index > 0
                ? collapsed
                  ? "mt-2 border-t border-sidebar-border pt-2"
                  : "mt-5"
                : undefined
            }
            key={section}
          >
            {section === "management" && !collapsed ? (
              <h2 className="px-3 pb-1.5 text-[11px] font-medium text-sidebar-foreground/60">
                {t("nav.management")}
              </h2>
            ) : null}
            <div className="space-y-0.5">
              {entries.map((entry) => {
                if (entry.kind === "link") return renderLink(entry.link)
                if (collapsed) return entry.links.map(renderLink)
                const { group } = entry
                const open = openGroups[group.id] ?? false
                const listId = `workspace-nav-${group.id}`
                const label =
                  group.label ??
                  (group.labelKey ? t(group.labelKey as MessageKey) : group.id)
                const Icon = entry.links[0]?.icon
                const waiting = entry.links.reduce(
                  (sum, link) => sum + (badges[link.href] ?? 0),
                  0
                )
                return (
                  <div
                    key={`group-${group.id}`}
                    role="group"
                    aria-label={label}
                  >
                    <Button
                      aria-controls={listId}
                      aria-expanded={open}
                      className="h-9 w-full justify-start gap-3 rounded-md px-3 text-[13px] font-normal text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground aria-expanded:bg-transparent aria-expanded:text-sidebar-foreground/75 aria-expanded:hover:bg-sidebar-accent/60"
                      onClick={() =>
                        setOpenGroups((current) => ({
                          ...current,
                          [group.id]: !open,
                        }))
                      }
                      type="button"
                      variant="ghost"
                    >
                      {Icon ? (
                        <Icon
                          aria-hidden="true"
                          className="size-4 shrink-0 text-sidebar-foreground/60"
                        />
                      ) : null}
                      <span className="min-w-0 flex-1 truncate text-left">
                        {label}
                      </span>
                      {waiting > 0 && !open ? (
                        <CountBadge
                          count={waiting}
                          label={fillMessage(t("nav.waitingCount"), {
                            count: waiting,
                          })}
                        />
                      ) : null}
                      <ChevronRight
                        aria-hidden="true"
                        className={`size-3.5 shrink-0 text-sidebar-foreground/60 transition-transform ${open ? "rotate-90" : ""}`}
                      />
                    </Button>
                    <div
                      className={`ml-5 space-y-0.5 border-l border-sidebar-border pl-2 ${open ? "" : "hidden"}`}
                      id={listId}
                    >
                      {entry.links.map(renderLink)}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </nav>
      {footerLinks.length > 0 ? (
        <nav
          aria-label={t("shell.accountNavigation")}
          className={`space-y-0.5 border-t border-sidebar-border py-3 ${collapsed ? "px-2" : "px-3"}`}
        >
          {footerLinks.map(renderLink)}
        </nav>
      ) : null}
    </>
  )
}

function WorkspaceSidebar({
  pathname,
  tenantId,
  canViewTenantMemberships,
  canSwitchTenant,
  permissions,
  managesAgents,
  collapsed = false,
  fullHeight = false,
  onToggleCollapse,
  onNavigate,
}: {
  pathname: string
  tenantId: string | null
  canViewTenantMemberships: boolean
  canSwitchTenant: boolean
  permissions: ReadonlySet<string>
  managesAgents: boolean
  collapsed?: boolean
  fullHeight?: boolean
  onToggleCollapse?: () => void
  onNavigate?: () => void
}) {
  const { t } = useLocale()

  return (
    <aside
      className={`flex min-h-0 flex-col bg-sidebar text-sidebar-foreground ${fullHeight ? "h-full" : "flex-1"}`}
    >
      <div
        className={`relative flex h-[68px] shrink-0 items-center border-b border-sidebar-border ${collapsed ? "justify-center px-2" : "justify-between px-4"}`}
      >
        <TenantSwitcher
          canSwitchTenant={canSwitchTenant}
          canViewMemberships={canViewTenantMemberships}
          collapsed={collapsed}
          currentTenantId={tenantId}
          onSwitched={onNavigate}
        />
        {onToggleCollapse && !collapsed ? (
          <Button
            aria-label={t("shell.collapseNavigation")}
            className="size-8 shrink-0 text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            onClick={onToggleCollapse}
            size="icon-sm"
            title={t("shell.collapseNavigation")}
            variant="ghost"
          >
            <PanelLeftClose aria-hidden="true" />
          </Button>
        ) : null}
      </div>

      {onToggleCollapse && collapsed ? (
        <div className="flex shrink-0 justify-center pt-2">
          <Button
            aria-label={t("shell.expandNavigation")}
            className="size-10 text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            onClick={onToggleCollapse}
            size="icon-sm"
            title={t("shell.expandNavigation")}
            variant="ghost"
          >
            <PanelLeftOpen aria-hidden="true" />
          </Button>
        </div>
      ) : null}

      <WorkspaceNavigation
        collapsed={collapsed}
        managesAgents={managesAgents}
        onNavigate={onNavigate}
        pathname={pathname}
        permissions={permissions}
      />
    </aside>
  )
}

export function WorkspaceShell({
  children,
}: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname()
  const router = useRouter()
  const { t } = useLocale()
  const session = useAuthSession()
  const workspaceLinks = useNavigationCatalog()
  const navigationLayout = useGetNavigationLayoutQuery()
  const currentProfileQuery = useCurrentProfileQuery(undefined, {
    skip: Boolean(session),
  })
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientHydrationSnapshot,
    getServerHydrationSnapshot
  )
  const [sidebarCollapsed, setSidebarCollapsed] = usePersistentState(
    "lumora-sidebar-collapsed",
    false,
    isBoolean
  )
  const focusMode = useIsFocusMode()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const needsManagedAgents = Boolean(
    session?.permissions.includes(PermissionCode.AgentChat) &&
    !session.permissions.includes(PermissionCode.AgentView)
  )
  const managedAgentsQuery = useListAgentsQuery(
    {},
    { skip: !needsManagedAgents }
  )
  const managesAgents =
    needsManagedAgents && (managedAgentsQuery.data?.length ?? 0) > 0
  // The tab reads "Page | Tenant": the tenant's display name, never the product's.
  const tenantName = useCurrentTenantDisplayName(session?.tenantId ?? null, {
    skip: !session,
  })

  useEffect(() => {
    if (!session && currentProfileQuery.data) {
      startAuthSession(currentProfileQuery.data)
      return
    }

    // An API under maintenance is not a signed-out person: the transport opens the maintenance page instead.
    if (
      hasHydrated &&
      !session &&
      currentProfileQuery.isError &&
      !isMaintenanceError(currentProfileQuery.error)
    ) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`)
    }
  }, [
    currentProfileQuery.data,
    currentProfileQuery.error,
    currentProfileQuery.isError,
    hasHydrated,
    pathname,
    router,
    session,
  ])

  if (!hasHydrated || (!session && currentProfileQuery.isLoading) || !session) {
    return (
      <>
        <DocumentTitle page={t("common.loading")} site={tenantName} />
        <SplashScreen label={t("common.loading")} />
      </>
    )
  }

  const sessionName =
    [session.firstName, session.lastName]
      .filter((name): name is string => Boolean(name?.trim()))
      .join(" ") || session.email
  const permissions = new Set(session.permissions)
  // Anyone signed in lists and switches their tenants: permissions depend on the tenant (roles per tenant).
  const canViewTenantMemberships = true
  const canSwitchTenant = true
  const routeLink = workspaceLinks.find((link) => isActiveLink(link, pathname))
  const routeGroup = routeLink
    ? (navigationLayout.data?.groups ?? defaultNavigationGroups).find((group) =>
        group.hrefs.includes(routeLink.href)
      )
    : undefined
  // A page opens only for people it is listed for: the agent library is listed for chat-only members
  // only when they manage an agent, so a direct link must not open it for anyone else either.
  const managerOnlyRoute = Boolean(routeLink?.listedOnlyForAgentManagers)
  const accessPending =
    managerOnlyRoute && needsManagedAgents && managedAgentsQuery.isLoading
  const hasAccess =
    pathname === "/profile"
      ? permissions.has(PermissionCode.SettingsView)
      : !routeLink ||
        (managerOnlyRoute
          ? isListed(routeLink, permissions, managesAgents)
          : canOpen(routeLink, permissions))
  const chatLayout = routeLink?.href === "/chat" && hasAccess
  // 2026-12-16: the inbox keeps the page still and scrolls its own lists (the conversations and the messages), like
  // the chat, but keeps the page padding. Its composer sits where the floating chat button would cover it.
  const inboxLayout = routeLink?.href === "/inbox" && hasAccess
  const fixedLayout = chatLayout || inboxLayout
  const pageLabel =
    routeLink?.label ??
    (pathname === "/profile" ? "profile.title" : "nav.workspace")
  const searchResults = workspaceLinks
    .filter((link) => isListed(link, permissions, managesAgents))
    .filter((link) =>
      t(link.label).toLowerCase().includes(searchQuery.toLowerCase())
    )

  return (
    // People lists anywhere in the workspace look up departments through this one provider (one request per screen).
    <PersonDepartmentsProvider key={session.tenantId ?? "none"}>
      <DocumentTitle page={t(pageLabel)} site={tenantName} />
      <div
        className={`${fixedLayout ? "h-svh overflow-hidden" : "min-h-svh"} bg-background md:grid ${sidebarCollapsed ? "md:grid-cols-[64px_minmax(0,1fr)]" : "md:grid-cols-[240px_minmax(0,1fr)]"}`}
      >
        <div className="workspace-shell-sidebar sticky top-0 hidden h-svh md:block">
          <WorkspaceSidebar
            canSwitchTenant={canSwitchTenant}
            canViewTenantMemberships={canViewTenantMemberships}
            collapsed={sidebarCollapsed}
            fullHeight
            onToggleCollapse={() => setSidebarCollapsed((current) => !current)}
            managesAgents={managesAgents}
            pathname={pathname}
            permissions={permissions}
            tenantId={session.tenantId}
          />
        </div>

        <div
          className={`min-w-0 ${fixedLayout ? "flex h-full min-h-0 flex-col" : ""}`}
        >
          <header className="sticky top-0 z-30 flex h-[68px] shrink-0 items-center gap-2 border-b border-border bg-background/95 px-4 backdrop-blur sm:gap-4 sm:px-6 lg:px-8">
            <WorkspaceMobileNavigation
              closeLabel={t("shell.closeNavigation")}
              label={t("nav.workspace")}
              openLabel={t("shell.openNavigation")}
            >
              {(close) => (
                <WorkspaceSidebar
                  canSwitchTenant={canSwitchTenant}
                  canViewTenantMemberships={canViewTenantMemberships}
                  onNavigate={close}
                  managesAgents={managesAgents}
                  pathname={pathname}
                  permissions={permissions}
                  tenantId={session.tenantId}
                />
              )}
            </WorkspaceMobileNavigation>
            <Breadcrumb
              aria-label={t("shell.breadcrumb")}
              className="min-w-0 flex-1"
            >
              <BreadcrumbList className="flex-nowrap gap-2 text-xs">
                <BreadcrumbItem className="hidden shrink-0 sm:inline-flex">
                  {routeGroup ? (
                    <span>
                      {routeGroup.label ??
                        (routeGroup.labelKey
                          ? t(routeGroup.labelKey as MessageKey)
                          : "")}
                    </span>
                  ) : (
                    <BreadcrumbLink render={<Link href="/dashboard" />}>
                      {t("nav.workspace")}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden sm:block" />
                <BreadcrumbItem className="min-w-0">
                  <BreadcrumbPage className="truncate font-medium">
                    {t(pageLabel)}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-3">
              <Button
                aria-label={t("common.search")}
                title={t("shell.search")}
                onClick={() => setSearchOpen(true)}
                size="icon-sm"
                variant="ghost"
              >
                <Search aria-hidden="true" className="size-4" />
              </Button>
              <ThemeSwitcher compact />
              <LocaleSwitcher />
              {hasAnyPermission(permissions, [
                PermissionCode.NotificationsView,
              ]) ? (
                <NotificationBell />
              ) : null}
              <WorkspaceUserMenu
                userId={session.id}
                avatarUrl={session.avatarUrl}
                email={session.email}
                name={sessionName}
                permissions={permissions}
                roles={session.roles}
              />
            </div>
          </header>

          <div
            className={`flex flex-col ${fixedLayout ? "min-h-0 flex-1" : "min-h-[calc(100svh-68px)]"}`}
          >
            <main
              className={
                chatLayout
                  ? "flex min-h-0 flex-1 flex-col overflow-hidden"
                  : inboxLayout
                    ? "mx-auto flex min-h-0 w-full max-w-[1500px] flex-1 flex-col overflow-hidden px-4 py-4 sm:px-6 sm:py-5 lg:px-8"
                    : "mx-auto w-full max-w-[1500px] flex-1 px-4 pt-4 pb-20 sm:px-6 sm:pt-5 lg:px-8"
              }
            >
              {accessPending ? (
                <div aria-busy="true" className="min-h-96" role="status">
                  <span className="sr-only">{t("common.loading")}</span>
                </div>
              ) : hasAccess ? (
                children
              ) : (
                <StatusPage embedded kind={StatusPageKind.Forbidden} />
              )}
            </main>
            {!fixedLayout ? (
              <footer className="flex items-center justify-between border-t border-border bg-card px-4 py-3 text-xs text-muted-foreground sm:px-6 lg:px-8">
                <span>{t("shell.footerWorkspace")}</span>
              </footer>
            ) : null}
          </div>
        </div>

        {permissions.has(PermissionCode.AgentChat) ? (
          <FloatingAgentChat
            hidden={fixedLayout || focusMode}
            key={`${session.tenantId}:${session.id}`}
            storageKey={`lumora-chat-popup:${session.tenantId}:${session.id}`}
          />
        ) : null}

        <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{t("common.search")}</DialogTitle>
              <DialogDescription>{t("shell.search")}</DialogDescription>
            </DialogHeader>
            <Input
              aria-label={t("common.search")}
              autoFocus
              className="h-10"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t("shell.search")}
              value={searchQuery}
            />
            <nav
              aria-label={t("common.search")}
              className="max-h-64 overflow-y-auto"
            >
              {searchResults.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    className="flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-muted"
                    href={link.href}
                    key={link.href}
                    onClick={() => setSearchOpen(false)}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                    {t(link.label)}
                  </Link>
                )
              })}
              {searchResults.length === 0 ? (
                <p className="px-3 py-4 text-sm text-muted-foreground">
                  {t("common.all")}: 0
                </p>
              ) : null}
            </nav>
          </DialogContent>
        </Dialog>
      </div>
      <LegalAcceptanceGate />
    </PersonDepartmentsProvider>
  )
}
