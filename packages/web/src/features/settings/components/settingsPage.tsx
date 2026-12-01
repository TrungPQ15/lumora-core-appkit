"use client"

import { useMemo, useSyncExternalStore, type ReactNode } from "react"
import Link from "next/link"
import {
  ControlledTwoFactorSecurityPanel,
  type TwoFactorSecurityLabels,
  type TwoFactorSecurityOperations,
} from "@trungpq15/lumora-identity-ui"
import {
  Archive,
  Bell,
  Bot,
  Building2,
  Headset,
  History,
  Mail,
  PanelLeft,
  Plug,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react"
import {
  Button,
  Label,
  Spinner,
  Switch,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import {
  RetentionSettings,
  useRetentionQuery,
} from "@trungpq15/lumora-core-web/features/dataLifecycle"
import {
  AgentConnectorsCard,
  AgentMappingPanel,
  AgentRetentionPanel,
  AllowedToolsPanel,
  MyPluginsPanel,
} from "@trungpq15/lumora-core-web/features/agentManagement"
import {
  DeviceSessionsPanel,
  LinkedAccountsPanel,
  useAuthSession,
} from "@trungpq15/lumora-core-web/features/auth"
import {
  useGetNotificationPreferencesQuery,
  useUpdateNotificationPreferencesMutation,
} from "@trungpq15/lumora-core-web/features/notifications"
import { PromotionsPreferenceRow } from "@trungpq15/lumora-core-web/features/emailCampaigns/components/promotionsPreferenceRow"
import { WorkspaceAgentSettingsCard } from "@trungpq15/lumora-core-web/features/tenantManagement/components/workspaceAgentSettingsCard"
import { PersonalPluginLimitSetting } from "@trungpq15/lumora-core-web/features/tenantManagement/components/personalPluginLimitSetting"
import { useLumoraProduct } from "@trungpq15/lumora-core-web/features/product/lumoraProductContext"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import {
  useDisableTwoFactorMutation,
  useEnableTwoFactorMutation,
  useLazyTwoFactorStatusQuery,
  useSetupTwoFactorMutation,
} from "@trungpq15/lumora-core-web/features/auth/api/authApi"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { AccountSettings } from "@trungpq15/lumora-core-web/features/userProfile/components/accountSettings"
import { NavigationSettingsCard } from "@trungpq15/lumora-core-web/features/navigation/components/navigationSettingsCard"
import { useGetNavigationLayoutQuery } from "@trungpq15/lumora-core-web/features/navigation/api/navigationApi"
import {
  EmailSettingsLinks,
  EmailSettingsSummary,
} from "@trungpq15/lumora-core-web/features/emailSettings/components/emailSettingsSummaryCard"
import { useGetEmailSettingsQuery } from "@trungpq15/lumora-core-web/features/emailSettings/api/emailSettingsApi"
import { SupportRoutingCard } from "@trungpq15/lumora-core-web/features/helpCenter/components/admin/supportRoutingCard"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

// Grouped by who uses the settings, as in the earlier product: you, the platform, AI, and the product (for example
// Lumora Language).
type SettingsGroup = "personal" | "platform" | "ai" | "product"
const settingsGroups: readonly SettingsGroup[] = [
  "personal",
  "platform",
  "ai",
  "product",
]
type SettingsAreaEntry = Readonly<{
  id: string
  label: string
  description: string
  icon: LucideIcon
  group: SettingsGroup
}>
type AreaUpdate = Readonly<{ at: string; by?: string | null }> | null

// The open area lives in the URL (?section=agents) so it can be linked; the server renders the first area.
const sectionEvent = "lumora-settings-section"
function subscribeSection(onChange: () => void) {
  window.addEventListener("popstate", onChange)
  window.addEventListener(sectionEvent, onChange)
  return () => {
    window.removeEventListener("popstate", onChange)
    window.removeEventListener(sectionEvent, onChange)
  }
}
const readSection = () =>
  new URLSearchParams(window.location.search).get("section")
function openSection(id: string) {
  const url = new URL(window.location.href)
  url.searchParams.set("section", id)
  window.history.replaceState(window.history.state, "", url)
  window.dispatchEvent(new Event(sectionEvent))
}

export function SettingsPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  const canViewSettings = hasPermission(session, PermissionCode.SettingsView)
  const canUpdateSettings = hasPermission(
    session,
    PermissionCode.SettingsUpdate
  )
  // Product panels (for example the leaderboard schedule) show for any one of their permissions.
  const product = useLumoraProduct()
  const productSections = [...(product.settingsSections ?? [])]
    .filter((section) =>
      section.requiredPermissions.some((permission) =>
        hasPermission(session, permission)
      )
    )
    .sort((left, right) => left.order - right.order)
  const canManageAgentMapping = hasPermission(
    session,
    PermissionCode.AgentManageMapping
  )
  // Phase 14: administrators set how long archived agents' files are kept; CAN_DELETE_AGENT changes it.
  // Retention is the tenant's data (Owner, Admin): CAN_MANAGE_RETENTION. The area also opens for people who delete
  // something from the trash (agents, accounts, …); the server lists only the kinds the caller may see.
  const canManageRetention = hasPermission(
    session,
    PermissionCode.SettingsManageRetention
  )
  const canViewRetention =
    canManageRetention && hasPermission(session, PermissionCode.AgentView)
  const canEditRetention = canManageRetention
  const requestedSection = useSyncExternalStore(
    subscribeSection,
    readSection,
    () => null
  )
  const preferencesQuery = useGetNotificationPreferencesQuery(undefined, {
    skip: !canViewSettings || requestedSection !== "notifications",
  })
  const [updatePreferences, preferencesState] =
    useUpdateNotificationPreferencesMutation()
  const [loadTwoFactorStatus] = useLazyTwoFactorStatusQuery()
  const [setupTwoFactor] = useSetupTwoFactorMutation()
  const [enableTwoFactor] = useEnableTwoFactorMutation()
  const [disableTwoFactor] = useDisableTwoFactorMutation()
  const twoFactorLabels = useMemo<TwoFactorSecurityLabels>(
    () => ({
      title: t("settings.twoFactorTitle"),
      description: t("settings.twoFactorDescription"),
      enabled: t("settings.twoFactorEnabled"),
      disabled: t("settings.twoFactorDisabled"),
      enableAction: t("settings.twoFactorEnable"),
      disableAction: t("settings.twoFactorDisable"),
      loading: t("settings.twoFactorLoading"),
      retry: t("settings.twoFactorRetry"),
      unavailable: t("settings.twoFactorUnavailable"),
      setupTitle: t("settings.twoFactorSetupTitle"),
      setupInstructions: t("settings.twoFactorSetupInstructions"),
      manualKey: t("settings.twoFactorManualKey"),
      copy: t("settings.twoFactorCopy"),
      copied: t("settings.twoFactorCopied"),
      copyFailed: t("settings.twoFactorCopyFailed"),
      codeLabel: t("settings.twoFactorCode"),
      enableConfirm: t("settings.twoFactorEnableConfirm"),
      disableTitle: t("settings.twoFactorDisableTitle"),
      disableInstructions: t("settings.twoFactorDisableInstructions"),
      disableConfirm: t("settings.twoFactorDisableConfirm"),
      cancel: t("common.cancel"),
      invalidCode: t("settings.twoFactorInvalidCode"),
      statusLoadError: t("settings.twoFactorStatusLoadError"),
      setupError: t("settings.twoFactorSetupError"),
      genericError: t("settings.twoFactorGenericError"),
    }),
    [t]
  )
  const twoFactorOperations = useMemo<TwoFactorSecurityOperations>(
    () => ({
      status: () => loadTwoFactorStatus().unwrap(),
      setup: () => setupTwoFactor().unwrap(),
      enable: (token) => enableTwoFactor({ token }).unwrap(),
      disable: (token) => disableTwoFactor({ token }).unwrap(),
    }),
    [disableTwoFactor, enableTwoFactor, loadTwoFactorStatus, setupTwoFactor]
  )

  async function changePreference(
    key: "inAppEnabled" | "emailEnabled",
    value: boolean
  ) {
    if (!canUpdateSettings) return
    const current = preferencesQuery.currentData
    if (!current) {
      notify.error(t("notifications.loadFailed"))
      return
    }
    try {
      await updatePreferences({ ...current, [key]: value }).unwrap()
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("notifications.loadFailed")))
    }
  }

  const preferencesBusy =
    preferencesQuery.isFetching ||
    preferencesState.isLoading ||
    !preferencesQuery.currentData

  const canViewAgentSettings =
    hasPermission(session, PermissionCode.AgentView) && !!session?.tenantId
  const agentSections = productSections.filter(
    (section) => section.area === "agents"
  )
  const generalSections = productSections.filter(
    (section) =>
      !section.area ||
      (section.area !== "agents" &&
        !product.settingsAreas?.some((area) => area.id === section.area))
  )
  const productAreas = [...(product.settingsAreas ?? [])]
    .sort((left, right) => left.order - right.order)
    .map((area) => ({
      area,
      sections: productSections.filter((section) => section.area === area.id),
    }))
    .filter(({ sections }) => sections.length > 0)
  const canManageNavigation =
    hasPermission(session, PermissionCode.NavigationManage) &&
    !!session?.tenantId
  const canUsePlugins =
    hasPermission(session, PermissionCode.AgentChat) && !!session?.tenantId
  const canViewEmail =
    hasPermission(session, PermissionCode.EmailTemplateView) &&
    !!session?.tenantId
  const canManageHelp =
    hasPermission(session, PermissionCode.HelpCenterManage) &&
    !!session?.tenantId
  const navigationLayout = useGetNavigationLayoutQuery(undefined, {
    skip: !canManageNavigation,
  })
  const emailSettings = useGetEmailSettingsQuery(undefined, {
    skip: !canViewEmail || requestedSection !== "email",
  })
  const showAgents =
    canViewAgentSettings || canManageAgentMapping || agentSections.length > 0
  const retentionKinds = useRetentionQuery(undefined, {
    skip: !canViewSettings || !session?.tenantId,
  })
  // Shown when the server lists a kind for this person (none for members), or while it loads for a direct link.
  const showRetention =
    !!session?.tenantId &&
    canViewSettings &&
    (canManageRetention ||
      (retentionKinds.data?.kinds.length ?? 0) > 0 ||
      (retentionKinds.isLoading && requestedSection === "retention"))
  const areas: SettingsAreaEntry[] = [
    {
      id: "account",
      label: t("settings.tab.account"),
      description: t("settings.area.accountDescription"),
      icon: UserRound,
      group: "personal",
    },
    ...(canViewSettings
      ? [
          {
            id: "security",
            label: t("settings.security"),
            description: t("settings.area.securityDescription"),
            icon: ShieldCheck,
            group: "personal" as const,
          },
          {
            id: "notifications",
            label: t("settings.notifications"),
            description: t("settings.area.notificationsDescription"),
            icon: Bell,
            group: "personal" as const,
          },
        ]
      : []),
    // 2026-11-28: the person's plugins have their own area (was part of Account), so they are easy to find.
    ...(canUsePlugins
      ? [
          {
            id: "plugins",
            label: t("settings.area.plugins"),
            description: t("settings.area.pluginsDescription"),
            icon: Plug,
            group: "personal" as const,
          },
        ]
      : []),
    ...(canManageNavigation
      ? [
          {
            id: "menu",
            label: t("settings.area.menu"),
            description: t("settings.area.menuDescription"),
            icon: PanelLeft,
            group: "platform" as const,
          },
        ]
      : []),
    ...(canManageHelp
      ? [
          {
            id: "help",
            label: t("settings.area.help"),
            description: t("settings.area.helpDescription"),
            icon: Headset,
            group: "platform" as const,
          },
        ]
      : []),
    // Deletion and retention (2026-11-26): how long deleted things are kept, the trash, permanent deletions.
    ...(showRetention
      ? [
          {
            id: "retention",
            label: t("retention.area"),
            description: t("retention.areaDescription"),
            icon: Archive,
            group: "platform" as const,
          },
        ]
      : []),
    ...(canViewEmail
      ? [
          {
            id: "email",
            label: t("settings.area.email"),
            description: t("settings.area.emailDescription"),
            icon: Mail,
            group: "platform" as const,
          },
        ]
      : []),
    ...(generalSections.length > 0
      ? [
          {
            id: "general",
            label: t("settings.area.general"),
            description: t("settings.area.generalDescription"),
            icon: Building2,
            group: "platform" as const,
          },
        ]
      : []),
    ...(showAgents
      ? [
          {
            id: "agents",
            label: t("settings.area.agents"),
            description: t("settings.area.agentsDescription"),
            icon: Bot,
            group: "ai" as const,
          },
        ]
      : []),
    ...productAreas.map(({ area }) => ({
      id: area.id,
      label: t(area.label),
      description: t(area.description),
      icon: area.icon,
      group: "product" as const,
    })),
  ]
  const groupLabel = (group: SettingsGroup) =>
    group === "product"
      ? product.name
        ? t(product.name)
        : t("settings.group.workspace")
      : t(`settings.group.${group}`)
  const menuUpdate: AreaUpdate = navigationLayout.data?.updatedAt
    ? {
        at: navigationLayout.data.updatedAt,
        by: navigationLayout.data.updatedByName,
      }
    : null
  const emailUpdate: AreaUpdate = emailSettings.data?.updatedAt
    ? { at: emailSettings.data.updatedAt }
    : null
  const active = areas.some((area) => area.id === requestedSection)
    ? requestedSection!
    : "account"
  const areaOf = (id: string) => areas.find((area) => area.id === id)

  return (
    <>
      <PageHeading title={t("settings.title")} />
      {/* Like every workspace page: the full shell width, the page name in the breadcrumb. */}
      <div className="w-full">
        <div className="gap-5 md:grid md:grid-cols-[240px_minmax(0,1fr)] md:items-start">
          <nav
            aria-label={t("settings.title")}
            className="mb-4 rounded-xl border border-border bg-card p-2 md:sticky md:top-20 md:mb-0 md:p-3"
          >
            <div className="flex gap-1 overflow-x-auto md:flex-col md:gap-4 md:overflow-visible">
              {settingsGroups.map((group) => {
                const entries = areas.filter((area) => area.group === group)
                if (entries.length === 0) return null
                return (
                  <div
                    className="flex shrink-0 gap-1 md:flex-col md:gap-0.5"
                    key={group}
                  >
                    <p className="hidden px-3 pb-1.5 text-xs font-medium text-muted-foreground md:block">
                      {groupLabel(group)}
                    </p>
                    {entries.map(({ id, label, icon: Icon }) => (
                      <Button
                        aria-current={active === id ? "page" : undefined}
                        className={`h-9 shrink-0 justify-start gap-2.5 px-3 font-normal whitespace-nowrap ${active === id ? "bg-primary/10 font-medium text-foreground hover:bg-primary/10 [&_svg]:text-primary" : "text-foreground/80"}`}
                        key={id}
                        onClick={() => openSection(id)}
                        type="button"
                        variant="ghost"
                      >
                        <Icon aria-hidden="true" className="size-4" />
                        {label}
                      </Button>
                    ))}
                  </div>
                )
              })}
            </div>
          </nav>
          <div className="min-w-0">
            <SettingsArea
              active={active === "account"}
              area={areaOf("account")}
            >
              {active === "account" ? <AccountSettings /> : null}
            </SettingsArea>

            {/* Phase 19/20: the person's own accounts for agents, and connector tools they always allow. */}
            <SettingsArea
              active={active === "plugins"}
              area={areaOf("plugins")}
            >
              <MyPluginsPanel />
              <AllowedToolsPanel />
            </SettingsArea>

            {canViewSettings ? (
              <>
                <SettingsArea
                  active={active === "security"}
                  area={areaOf("security")}
                >
                  <DeviceSessionsPanel canManage={canUpdateSettings} />
                  <LinkedAccountsPanel canManage={canUpdateSettings} />
                  {canUpdateSettings ? (
                    <ControlledTwoFactorSecurityPanel
                      labels={twoFactorLabels}
                      operations={twoFactorOperations}
                    />
                  ) : (
                    <section className="rounded-xl border border-border bg-card p-5">
                      <div className="flex items-start gap-3">
                        <ShieldCheck
                          aria-hidden="true"
                          className="size-5 text-muted-foreground"
                        />
                        <div>
                          <h3 className="text-sm font-semibold text-foreground">
                            {t("settings.security")}
                          </h3>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            {t("settings.securityNotice")}
                          </p>
                        </div>
                      </div>
                    </section>
                  )}
                </SettingsArea>

                <SettingsArea
                  active={active === "notifications"}
                  area={areaOf("notifications")}
                >
                  <SettingsCard
                    description={t("notifications.preferencesDescription")}
                    title={t("notifications.preferencesTitle")}
                  >
                    <SettingsRow
                      description={t("settings.emailSummaryHint")}
                      htmlFor="email-updates"
                      label={t("settings.emailSummaryLabel")}
                    >
                      <Switch
                        checked={
                          preferencesQuery.currentData?.emailEnabled ?? false
                        }
                        disabled={
                          !canUpdateSettings ||
                          preferencesBusy ||
                          preferencesQuery.isError
                        }
                        id="email-updates"
                        onCheckedChange={(value) => {
                          void changePreference("emailEnabled", value)
                        }}
                      />
                    </SettingsRow>
                    <SettingsRow
                      description={t("settings.productAnnouncementsHint")}
                      htmlFor="product-updates"
                      label={t("settings.productAnnouncementsLabel")}
                    >
                      <Switch
                        checked={
                          preferencesQuery.currentData?.inAppEnabled ?? false
                        }
                        disabled={
                          !canUpdateSettings ||
                          preferencesBusy ||
                          preferencesQuery.isError
                        }
                        id="product-updates"
                        onCheckedChange={(value) => {
                          void changePreference("inAppEnabled", value)
                        }}
                      />
                    </SettingsRow>
                    {/* Email campaigns (2026-11-28): this workspace's promotions; announcements always arrive. */}
                    {session?.tenantId ? (
                      <PromotionsPreferenceRow canUpdate={canUpdateSettings} />
                    ) : null}
                    {preferencesQuery.isLoading ? (
                      <div
                        className="flex items-center gap-2 py-3 text-xs text-muted-foreground"
                        role="status"
                      >
                        <Spinner aria-hidden="true" className="size-3.5" />
                        {t("common.loading")}
                      </div>
                    ) : null}
                    {preferencesQuery.isError ? (
                      <div className="flex items-center justify-between gap-3 py-3 text-xs text-destructive">
                        <span role="alert">
                          {getApiErrorMessage(
                            preferencesQuery.error,
                            t("notifications.loadFailed")
                          )}
                        </span>
                        <Button
                          disabled={preferencesQuery.isFetching}
                          onClick={() => {
                            void preferencesQuery.refetch()
                          }}
                          size="sm"
                          type="button"
                          variant="outline"
                        >
                          {t("tenants.retry")}
                        </Button>
                      </div>
                    ) : null}
                  </SettingsCard>
                </SettingsArea>
              </>
            ) : null}

            {showAgents ? (
              <SettingsArea
                active={active === "agents"}
                area={areaOf("agents")}
              >
                {canViewAgentSettings ? (
                  <WorkspaceAgentSettingsCard
                    canManage={hasPermission(
                      session,
                      PermissionCode.AgentManageTools
                    )}
                  />
                ) : null}
                {canViewAgentSettings ? (
                  <AgentConnectorsCard
                    canManage={hasPermission(
                      session,
                      PermissionCode.AgentManageTools
                    )}
                    limitSetting={
                      <PersonalPluginLimitSetting
                        canManage={hasPermission(
                          session,
                          PermissionCode.AgentManageTools
                        )}
                      />
                    }
                  />
                ) : null}
                {canManageAgentMapping ? <AgentMappingPanel /> : null}
                {agentSections.map(({ id, Section }) => (
                  <Section key={id} />
                ))}
              </SettingsArea>
            ) : null}
            {showRetention ? (
              <SettingsArea
                active={active === "retention"}
                area={areaOf("retention")}
              >
                <RetentionSettings>
                  {canViewRetention ? (
                    <AgentRetentionPanel canEdit={canEditRetention} />
                  ) : null}
                </RetentionSettings>
              </SettingsArea>
            ) : null}
            {canManageNavigation ? (
              <SettingsArea
                active={active === "menu"}
                area={areaOf("menu")}
                updated={menuUpdate}
              >
                <NavigationSettingsCard canManage />
              </SettingsArea>
            ) : null}
            {canManageHelp ? (
              <SettingsArea
                actions={
                  <Button
                    nativeButton={false}
                    render={<Link href="/admin/help" />}
                    size="sm"
                    variant="outline"
                  >
                    {t("settings.area.helpOpenQueue")}
                  </Button>
                }
                active={active === "help"}
                area={areaOf("help")}
              >
                {active === "help" ? <SupportRoutingCard /> : null}
              </SettingsArea>
            ) : null}
            {canViewEmail ? (
              <SettingsArea
                actions={<EmailSettingsLinks />}
                active={active === "email"}
                area={areaOf("email")}
                updated={emailUpdate}
              >
                {active === "email" ? <EmailSettingsSummary /> : null}
              </SettingsArea>
            ) : null}
            {productAreas.map(({ area, sections }) => (
              <SettingsArea
                active={active === area.id}
                area={areaOf(area.id)}
                key={area.id}
              >
                {sections.map(({ id, Section }) => (
                  <Section key={id} />
                ))}
              </SettingsArea>
            ))}
            {generalSections.length > 0 ? (
              <SettingsArea
                active={active === "general"}
                area={areaOf("general")}
              >
                {generalSections.map(({ id, Section }) => (
                  <Section key={id} />
                ))}
              </SettingsArea>
            ) : null}
          </div>
        </div>
      </div>
    </>
  )
}

/**
 * One area of Settings as one card: its title, what it covers and its actions, the panels, and when it was last
 * changed (and by whom) when that is known. Inactive areas stay mounted (their data is ready) but hidden.
 */
function SettingsArea({
  area,
  active,
  actions,
  updated,
  children,
}: Readonly<{
  area: SettingsAreaEntry | undefined
  active: boolean
  actions?: ReactNode
  updated?: AreaUpdate
  children: ReactNode
}>) {
  const { locale, t } = useLocale()
  if (!area) return null
  const when = updated
    ? new Date(updated.at).toLocaleString(locale, {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : null
  return (
    <section
      aria-labelledby={`settings-area-${area.id}`}
      hidden={!active}
      id={`settings-${area.id}`}
    >
      <header className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2
            className="text-xl font-semibold tracking-tight text-foreground"
            id={`settings-area-${area.id}`}
          >
            {area.label}
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {area.description}
          </p>
        </div>
        {actions ? <div className="shrink-0">{actions}</div> : null}
      </header>
      <div className="space-y-4">{children}</div>
      {when ? (
        <footer className="flex items-center gap-2 pt-3 text-xs text-muted-foreground">
          <History aria-hidden="true" className="size-3.5" />
          {updated?.by
            ? fillMessage(t("settings.updatedBy"), {
                time: when,
                name: updated.by,
              })
            : fillMessage(t("settings.updatedAt"), { time: when })}
        </footer>
      ) : null}
    </section>
  )
}

/** A titled card of settings rows. */
function SettingsCard({
  title,
  description,
  children,
}: Readonly<{ title: string; description?: string; children: ReactNode }>) {
  return (
    <section className="rounded-xl border border-border bg-card">
      <header className="border-b border-border/70 px-5 py-4">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {description ? (
          <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </header>
      <div className="divide-y divide-border/70 px-5">{children}</div>
    </section>
  )
}

/** One setting: what it is and why on the left, its control on the right (stacked on a phone). */
function SettingsRow({
  label,
  description,
  htmlFor,
  children,
}: Readonly<{
  label: string
  description?: string
  htmlFor?: string
  children: ReactNode
}>) {
  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0">
        {htmlFor ? (
          <Label className="text-sm font-medium" htmlFor={htmlFor}>
            {label}
          </Label>
        ) : (
          <p className="text-sm font-medium text-foreground">{label}</p>
        )}
        {description ? (
          <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}
