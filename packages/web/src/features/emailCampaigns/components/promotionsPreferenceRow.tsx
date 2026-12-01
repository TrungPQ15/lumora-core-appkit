"use client"

import { Label, Switch } from "@trungpq15/lumora-core-web/components/controls"
import {
  useGetEmailCampaignPreferenceQuery,
  useSetEmailCampaignPreferenceMutation,
} from "@trungpq15/lumora-core-web/features/emailCampaigns/api/emailCampaignApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** Settings › Notifications (EC-D1): whether this person receives the current workspace's promotions by email. */
export function PromotionsPreferenceRow({
  canUpdate,
}: Readonly<{ canUpdate: boolean }>) {
  const { t } = useLocale()
  const preference = useGetEmailCampaignPreferenceQuery()
  const [save, saveState] = useSetEmailCampaignPreferenceMutation()

  async function change(value: boolean) {
    try {
      await save(value).unwrap()
      notify.success(
        t(
          value ? "emailCampaigns.promotionsOn" : "emailCampaigns.promotionsOff"
        )
      )
    } catch (problem: unknown) {
      notify.error(getApiErrorMessage(problem, t("emailCampaigns.saveFailed")))
    }
  }

  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <Label className="text-sm font-medium" htmlFor="promotion-emails">
          {t("emailCampaigns.promotionsLabel")}
        </Label>
        <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
          {t("emailCampaigns.promotionsHint").replace(
            "{workspace}",
            preference.data?.workspaceName ?? ""
          )}
        </p>
      </div>
      <Switch
        checked={preference.data?.promotions ?? true}
        className="shrink-0"
        disabled={
          !canUpdate ||
          preference.isLoading ||
          preference.isError ||
          saveState.isLoading
        }
        id="promotion-emails"
        onCheckedChange={(value) => {
          void change(value)
        }}
      />
    </div>
  )
}
