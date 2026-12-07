"use client"

import { useSyncExternalStore, type ReactNode } from "react"
import { Blocks, ListTree, Plug, Wrench } from "lucide-react"
import {
  Button,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  AgentConnectorsCard,
  AgentMappingPanel,
} from "@trungpq15/lumora-core-web/features/agentManagement"
import {
  useGetCurrentAgentSettingsQuery,
  useUpdateCurrentAgentCategoriesMutation,
  useUpdateCurrentAgentFunctionsMutation,
} from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"
import { AgentSettingsEditors } from "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantAgentSettingsPanel"
import { PersonalPluginLimitSetting } from "@trungpq15/lumora-core-web/features/tenantManagement/components/personalPluginLimitSetting"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type AgentTab = "categories" | "tools" | "plugins" | "functions"
const tabParam = "tab"

const tabEvent = "lumora-settings-agent-tab"
function subscribeTab(onChange: () => void) {
  window.addEventListener("popstate", onChange)
  window.addEventListener(tabEvent, onChange)
  return () => {
    window.removeEventListener("popstate", onChange)
    window.removeEventListener(tabEvent, onChange)
  }
}
const readTab = () => new URLSearchParams(window.location.search).get(tabParam)

/**
 * Settings › Agent (2026-12-07): one concern per tab instead of one long page. Categories and tools are edited in
 * place (they used to be chips with an editor in a dialog), plugins and the agent of each feature keep their panels.
 * The open tab is in the URL (`?section=agents&tab=plugins`) so it can be linked.
 */
export function AgentSettingsTabs({
  canView,
  canManageTools,
  canManageMapping,
  extra,
}: Readonly<{
  canView: boolean
  canManageTools: boolean
  canManageMapping: boolean
  /** Product sections for this area, shown under the tabs. */
  extra?: ReactNode
}>) {
  const { t } = useLocale()
  const tabs: AgentTab[] = [
    ...(canView ? (["categories", "tools", "plugins"] as const) : []),
    ...(canManageMapping ? (["functions"] as const) : []),
  ]
  // The server renders the first tab; the browser then follows the URL (?tab=plugins).
  const requested = useSyncExternalStore(subscribeTab, readTab, () => null)
  const current = tabs.find((tab) => tab === requested) ?? tabs[0]

  const show = (value: unknown) => {
    const tab = tabs.find((item) => item === value)
    if (!tab) return
    const url = new URL(window.location.href)
    url.searchParams.set(tabParam, tab)
    window.history.replaceState(window.history.state, "", url)
    window.dispatchEvent(new Event(tabEvent))
  }

  if (!current) return extra ? <>{extra}</> : null

  const triggers: Record<AgentTab, { label: string; icon: ReactNode }> = {
    categories: {
      label: t("settings.agents.tab.categories"),
      icon: <ListTree aria-hidden="true" />,
    },
    tools: {
      label: t("settings.agents.tab.tools"),
      icon: <Wrench aria-hidden="true" />,
    },
    plugins: {
      label: t("settings.agents.tab.plugins"),
      icon: <Plug aria-hidden="true" />,
    },
    functions: {
      label: t("settings.agents.tab.functions"),
      icon: <Blocks aria-hidden="true" />,
    },
  }

  return (
    <div className="space-y-4">
      <Tabs className="gap-4" onValueChange={show} value={current}>
        <TabsList
          aria-label={t("settings.agents.tabs")}
          className="h-10 w-full max-w-full shrink-0 overflow-x-auto sm:w-fit"
        >
          {tabs.map((tab) => (
            <TabsTrigger
              className="gap-1.5 px-2.5 text-[13px] sm:gap-2 sm:px-4 sm:text-sm"
              key={tab}
              value={tab}
            >
              {triggers[tab].icon}
              {triggers[tab].label}
            </TabsTrigger>
          ))}
        </TabsList>
        {canView ? (
          <>
            <TabsContent value="categories">
              <AgentSettingsEditorTab
                canManage={canManageTools}
                only="categories"
              />
            </TabsContent>
            <TabsContent value="tools">
              <AgentSettingsEditorTab
                canManage={canManageTools}
                only="functions"
              />
            </TabsContent>
            <TabsContent value="plugins">
              <AgentConnectorsCard
                canManage={canManageTools}
                limitSetting={
                  <PersonalPluginLimitSetting canManage={canManageTools} />
                }
              />
            </TabsContent>
          </>
        ) : null}
        {canManageMapping ? (
          <TabsContent value="functions">
            <AgentMappingPanel />
          </TabsContent>
        ) : null}
      </Tabs>
      {extra}
    </div>
  )
}

function AgentSettingsEditorTab({
  canManage,
  only,
}: Readonly<{ canManage: boolean; only: "categories" | "functions" }>) {
  const { t } = useLocale()
  const settings = useGetCurrentAgentSettingsQuery()
  const [saveCategories] = useUpdateCurrentAgentCategoriesMutation()
  const [saveFunctions] = useUpdateCurrentAgentFunctionsMutation()
  if (settings.isLoading)
    return (
      <div aria-busy="true" className="space-y-2" role="status">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    )
  if (settings.isError || !settings.data)
    return (
      <div
        className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card px-4 py-4 text-sm text-destructive sm:px-5"
        role="alert"
      >
        {getApiErrorMessage(settings.error, t("tenants.agentLoadFailed"))}
        <Button
          onClick={() => void settings.refetch()}
          size="sm"
          type="button"
          variant="outline"
        >
          {t("tenants.agentRetry")}
        </Button>
      </div>
    )
  return (
    <AgentSettingsEditors
      canManage={canManage}
      only={only}
      saveCategories={(body) => saveCategories(body).unwrap()}
      saveFunctions={(body) => saveFunctions(body).unwrap()}
      settings={settings.data}
    />
  )
}
