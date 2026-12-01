"use client"

import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useGetCurrentAgentSettingsQuery,
  useUpdateCurrentAgentPersonalPluginsMutation,
} from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"
import { maxPersonalPlugins } from "@trungpq15/lumora-core-web/features/tenantManagement/model/tenantContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** How many of their own plugins each person of this workspace may have on; saved as soon as it is chosen. */
export function PersonalPluginLimitSetting({
  canManage,
}: Readonly<{ canManage: boolean }>) {
  const { t } = useLocale()
  const settings = useGetCurrentAgentSettingsQuery()
  const [save, saveState] = useUpdateCurrentAgentPersonalPluginsMutation()
  const limit = settings.data?.personalPluginLimit
  if (limit === undefined) return null

  async function change(value: number) {
    try {
      await save({ limit: value }).unwrap()
      notify.success(t("settings.agents.pluginLimitSaved"))
    } catch (error) {
      notify.error(
        getApiErrorMessage(error, t("settings.agents.pluginLimitFailed"))
      )
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-muted/30 px-4 py-3 sm:px-5">
      <div className="min-w-0 flex-1 basis-64">
        <Label htmlFor="personal-plugin-limit">
          {t("settings.agents.pluginLimit")}
        </Label>
        <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
          {t("settings.agents.pluginLimitHint")}
        </p>
      </div>
      {canManage ? (
        <Select
          disabled={saveState.isLoading}
          onValueChange={(value) => {
            void change(Number(value))
          }}
          value={String(limit)}
        >
          <SelectTrigger className="w-24" id="personal-plugin-limit">
            <SelectValue>{limit}</SelectValue>
          </SelectTrigger>
          <SelectContent align="end">
            {Array.from({ length: maxPersonalPlugins + 1 }, (_, value) => (
              <SelectItem key={value} value={String(value)}>
                {value}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <span
          className="text-sm font-medium tabular-nums text-foreground"
          id="personal-plugin-limit"
        >
          {limit}
        </span>
      )}
    </div>
  )
}
