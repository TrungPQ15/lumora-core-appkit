"use client"

import { useState, type ReactNode } from "react"
import { Bot, Pencil, Tag, Wrench } from "lucide-react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import { functionLabels } from "@trungpq15/lumora-core-web/features/agentManagement/model/agentFunctionLabels"
import {
  useGetCurrentAgentSettingsQuery,
  useUpdateCurrentAgentCategoriesMutation,
  useUpdateCurrentAgentFunctionsMutation,
} from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"
import { AgentSettingsEditors } from "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantAgentSettingsPanel"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/**
 * Settings > Workspace: this workspace's agent categories and the function tools its agents may call, as chips, with
 * an editor in a centred dialog for people who manage agent tools.
 */
export function WorkspaceAgentSettingsCard({
  canManage,
}: Readonly<{ canManage: boolean }>) {
  const { t } = useLocale()
  const settings = useGetCurrentAgentSettingsQuery()
  const [saveCategories] = useUpdateCurrentAgentCategoriesMutation()
  const [saveFunctions] = useUpdateCurrentAgentFunctionsMutation()
  const [editing, setEditing] = useState(false)
  const data = settings.data
  const toolName = (apiName: string, fallback: string) =>
    functionLabels[apiName] ? t(functionLabels[apiName]!.name) : fallback
  const offered = data
    ? data.functions.filter(
        (tool) =>
          data.allowedFunctions === null ||
          data.allowedFunctions.includes(tool.apiName)
      )
    : []

  return (
    <section
      aria-labelledby="workspace-agents-title"
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <header className="flex items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground"
          >
            <Bot className="size-4" />
          </span>
          <div className="min-w-0">
            <h2
              className="text-sm font-semibold text-foreground"
              id="workspace-agents-title"
            >
              {t("settings.agents.title")}
            </h2>
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
              {t("settings.agents.description")}
            </p>
          </div>
        </div>
        {canManage && data ? (
          <Button
            onClick={() => setEditing(true)}
            size="sm"
            type="button"
            variant="outline"
          >
            <Pencil aria-hidden="true" />
            {t("common.edit")}
          </Button>
        ) : null}
      </header>
      {settings.isLoading ? (
        <div
          aria-busy="true"
          className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5"
          role="status"
        >
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
      ) : settings.isError || !data ? (
        <div
          className="flex flex-wrap items-center gap-3 px-4 py-4 text-sm text-destructive sm:px-5"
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
      ) : (
        <div className="grid gap-px bg-border/70 sm:grid-cols-2">
          <ChipGroup
            count={`${data.categories.length}`}
            empty={t("tenants.agentNoCategories")}
            hint={t("tenants.agentCategoriesHint")}
            icon={<Tag aria-hidden="true" className="size-3.5" />}
            items={data.categories.map((category) => ({
              key: category.id,
              label: category.name,
            }))}
            title={t("tenants.agentCategories")}
          />
          <ChipGroup
            count={`${offered.length}/${data.functions.length}`}
            empty={t("tenants.agentNoFunctions")}
            hint={
              data.allowedFunctions === null
                ? t("settings.agents.allTools")
                : t("tenants.agentFunctionsHint")
            }
            icon={<Wrench aria-hidden="true" className="size-3.5" />}
            items={offered.map((tool) => ({
              key: tool.apiName,
              label: toolName(tool.apiName, tool.displayName),
            }))}
            title={t("tenants.agentFunctions")}
          />
        </div>
      )}

      <Dialog onOpenChange={setEditing} open={editing && canManage && !!data}>
        <DialogContent className="flex max-h-[90vh] flex-col gap-0 p-0 sm:max-w-2xl">
          <DialogHeader className="border-b border-border/70 px-5 py-4">
            <DialogTitle>{t("settings.agents.editTitle")}</DialogTitle>
            <DialogDescription>
              {t("settings.agents.editDescription")}
            </DialogDescription>
          </DialogHeader>
          {data ? (
            <div className="min-h-0 flex-1 overflow-y-auto p-5">
              <AgentSettingsEditors
                canManage
                saveCategories={(body) => saveCategories(body).unwrap()}
                saveFunctions={(body) => saveFunctions(body).unwrap()}
                settings={data}
              />
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  )
}

function ChipGroup({
  title,
  hint,
  icon,
  count,
  items,
  empty,
}: Readonly<{
  title: string
  hint: string
  icon: ReactNode
  count: string
  items: readonly { key: string; label: string }[]
  empty: string
}>) {
  return (
    <div className="bg-card px-4 py-4 sm:px-5">
      <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
        <span className="text-muted-foreground">{icon}</span>
        {title}
        <span className="ml-auto text-xs font-normal tabular-nums text-muted-foreground">
          {count}
        </span>
      </p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">{empty}</p>
        ) : (
          items.map((item) => (
            <Badge key={item.key} variant="muted">
              {item.label}
            </Badge>
          ))
        )}
      </div>
      <p className="mt-2.5 text-xs leading-5 text-muted-foreground">{hint}</p>
    </div>
  )
}
