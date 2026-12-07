"use client"

import { useState } from "react"
import { RefreshCw } from "lucide-react"
import {
  Alert,
  AlertDescription,
  Button,
  Input,
  Label,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useBillingSettingsQuery,
  useUpdateBillingSettingsMutation,
} from "@trungpq15/lumora-core-web/features/billing/api/billingAdminApi"
import {
  MarginSection,
  PeriodsSection,
  SettingsSection,
  TaxSection,
  TierPricesSection,
  ToggleField,
  UsageLimitsSection,
} from "@trungpq15/lumora-core-web/features/billing/components/admin/billingSettingsSections"
import { paidTiers } from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import {
  toSettingsDraft,
  toSettingsRequest,
  type SettingsDraft,
} from "@trungpq15/lumora-core-web/features/billing/model/billingSettingsDraft"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/**
 * Plan prices, period discounts, chat limits, tax, the trial and bank transfers. Every number is set here; the cost
 * check shows whether a tier could cost more in model use than it earns. Existing subscribers keep their price.
 */
export function BillingPlansPanel() {
  const { locale, t } = useLocale()
  const settings = useBillingSettingsQuery()
  const [save, saveState] = useUpdateBillingSettingsMutation()
  const [draft, setDraft] = useState<SettingsDraft | null>(null)
  const loaded = settings.currentData
  const form = draft ?? (loaded ? toSettingsDraft(loaded) : null)

  if (settings.isLoading) return <Skeleton className="h-72 w-full" />
  if (settings.isError || !form || !loaded) {
    return (
      <Alert role="alert" variant="destructive">
        <AlertDescription className="flex flex-wrap items-center gap-3">
          {getApiErrorMessage(settings.error, t("billingAdmin.loadFailed"))}
          <Button
            onClick={() => void settings.refetch()}
            size="sm"
            variant="outline"
          >
            {t("billingAdmin.retry")}
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  const update = (next: Partial<SettingsDraft>) =>
    setDraft({ ...form, ...next })
  const request = toSettingsRequest(form, loaded.version)

  async function submit() {
    if (!request) return
    try {
      const saved = await save(request).unwrap()
      setDraft(toSettingsDraft(saved))
      notify.success(t("billingAdmin.saved"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("billingAdmin.saveFailed")))
    }
  }

  const vnd = (usd: number) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(
      Math.ceil(
        (usd *
          (form.transferVatEnabled
            ? 1 + Number(form.transferVatPercent) / 100
            : 1) *
          Number(form.vndPerUsd)) /
          1_000
      ) * 1_000
    )

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
    >
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
        <div className="space-y-4">
          <TierPricesSection draft={form} update={update} />
          <PeriodsSection draft={form} update={update} />
          <UsageLimitsSection draft={form} update={update} />
        </div>
        <div className="space-y-4">
          <MarginSection draft={form} />
          <TaxSection draft={form} update={update} />
          <SettingsSection
            hint={t("billingAdmin.trialHint")}
            id="billing-admin-trial"
            title={t("billingAdmin.trialTitle")}
            action={
              <ToggleField
                checked={form.trialEnabled}
                id="trial-enabled"
                label={t("billingAdmin.trialEnabled")}
                onChange={(checked) => update({ trialEnabled: checked })}
              />
            }
          >
            <div className="space-y-1.5 px-4 py-4 sm:px-5">
              <Label htmlFor="trial-days">{t("billingAdmin.trialDays")}</Label>
              <Input
                className="h-9 max-w-32 tabular-nums"
                disabled={!form.trialEnabled}
                id="trial-days"
                max={90}
                min={1}
                onChange={(event) => update({ trialDays: event.target.value })}
                type="number"
                value={form.trialDays}
              />
            </div>
          </SettingsSection>
          {/* How people pay (2026-12-06): card, transfer, both or neither, chosen here. */}
          <SettingsSection
            hint={t("billingAdmin.cardHint")}
            id="billing-admin-card"
            title={t("billingAdmin.cardTitle")}
            action={
              <ToggleField
                checked={form.cardPaymentsEnabled}
                id="card-enabled"
                label={t("billingAdmin.cardEnabled")}
                onChange={(checked) => update({ cardPaymentsEnabled: checked })}
              />
            }
          >
            <div className="space-y-3 px-4 py-4 sm:px-5">
              {!loaded.cardPaymentsConfigured ? (
                <p
                  className="rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-5 text-warning-foreground"
                  role="status"
                >
                  {t("billingAdmin.cardNotConfigured")}
                </p>
              ) : null}
              {!form.cardPaymentsEnabled && !form.bankTransferEnabled ? (
                <p
                  className="rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-5 text-warning-foreground"
                  role="status"
                >
                  {t("billingAdmin.noPaymentMethod")}
                </p>
              ) : null}
              <p className="text-xs leading-5 text-muted-foreground">
                {t("billingAdmin.cardOffNote")}
              </p>
            </div>
          </SettingsSection>
          <SettingsSection
            hint={t("billingAdmin.transferHint")}
            id="billing-admin-transfer"
            title={t("billingAdmin.transferTitle")}
            action={
              <ToggleField
                checked={form.bankTransferEnabled}
                id="transfer-enabled"
                label={t("billingAdmin.transferEnabled")}
                onChange={(checked) => update({ bankTransferEnabled: checked })}
              />
            }
          >
            <div className="space-y-3 px-4 py-4 sm:px-5">
              {!loaded.bankTransferConfigured ? (
                <p
                  className="rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-5 text-warning-foreground"
                  role="status"
                >
                  {t("billingAdmin.transferNotConfigured")}
                </p>
              ) : null}
              <div className="space-y-1.5">
                <Label htmlFor="vnd-rate">{t("billingAdmin.vndRate")}</Label>
                <Input
                  className="h-9 max-w-40 text-right tabular-nums"
                  id="vnd-rate"
                  inputMode="decimal"
                  max={100000}
                  min={1000}
                  onChange={(event) =>
                    update({ vndPerUsd: event.target.value })
                  }
                  step="1"
                  type="number"
                  value={form.vndPerUsd}
                />
                <p className="text-xs leading-5 text-muted-foreground">
                  {t("billingAdmin.vndRateHint")}
                </p>
              </div>
              <ul className="divide-y divide-border/70 rounded-md border border-border text-sm">
                {paidTiers.map((tier) => (
                  <li
                    className="flex items-center justify-between gap-3 px-3 py-2"
                    key={tier}
                  >
                    <span className="text-muted-foreground">
                      {t(tierNames[tier])} · {t("billing.period.month")}
                    </span>
                    <span className="font-medium tabular-nums">
                      {Number(form.tiers[tier].monthlyPrice) > 0
                        ? vnd(Number(form.tiers[tier].monthlyPrice))
                        : "—"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </SettingsSection>
        </div>
      </div>

      <div className="sticky bottom-0 z-10 flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 sm:px-5">
        <Button
          disabled={!request || saveState.isLoading || !draft}
          type="submit"
        >
          {saveState.isLoading ? (
            <RefreshCw aria-hidden="true" className="animate-spin" />
          ) : null}
          {t("common.save")}
        </Button>
        {draft ? (
          <Button
            onClick={() => {
              setDraft(null)
            }}
            type="button"
            variant="ghost"
          >
            {t("common.cancel")}
          </Button>
        ) : null}
        {!request ? (
          <p className="text-xs text-destructive">
            {t("billingAdmin.invalidSettings")}
          </p>
        ) : null}
      </div>
    </form>
  )
}
