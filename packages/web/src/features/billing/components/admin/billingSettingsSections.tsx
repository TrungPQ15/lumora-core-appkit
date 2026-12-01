"use client"

import type { ReactNode } from "react"
import {
  Input,
  Label,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import { MULTIPLIER_MIN } from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"
import {
  SubscriptionPlan,
  SubscriptionTier,
  paidTiers,
  type PaidTier,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import {
  draftBudget,
  draftMonthlyCost,
  draftPeriodPrice,
  marginRows,
  type ScaledTier,
  type SettingsDraft,
} from "@trungpq15/lumora-core-web/features/billing/model/billingSettingsDraft"
import {
  formatMoney,
  periodLabels,
} from "@trungpq15/lumora-core-web/features/billing/model/tierPresentation"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export type SectionProps = Readonly<{
  draft: SettingsDraft
  update: (next: Partial<SettingsDraft>) => void
}>

const periods = [
  SubscriptionPlan.OneMonth,
  SubscriptionPlan.SixMonths,
  SubscriptionPlan.OneYear,
] as const
const allTiers = [
  SubscriptionTier.Free,
  SubscriptionTier.Pro,
  SubscriptionTier.Max,
  SubscriptionTier.Ultra,
] as const

export function SettingsSection({
  id,
  title,
  hint,
  action = null,
  children,
  className = "",
}: Readonly<{
  id: string
  title: string
  hint: string
  action?: ReactNode
  children: ReactNode
  className?: string
}>) {
  return (
    <section
      aria-labelledby={id}
      className={`overflow-hidden rounded-lg border border-border bg-card ${className}`}
    >
      <div className="flex items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-sm font-medium" id={id}>
            {title}
          </h2>
          <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
            {hint}
          </p>
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

export function ToggleField({
  id,
  label,
  checked,
  onChange,
}: Readonly<{
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}>) {
  return (
    <div className="flex items-center gap-2">
      <Switch checked={checked} id={id} onCheckedChange={onChange} />
      <Label className="text-xs" htmlFor={id}>
        {label}
      </Label>
    </div>
  )
}

function NumberField({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = "1",
  hint,
}: Readonly<{
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  prefix?: string
  suffix?: string
  step?: string
  hint?: string
}>) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative max-w-40">
        {prefix ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground"
          >
            {prefix}
          </span>
        ) : null}
        <Input
          className={`h-9 text-right tabular-nums ${prefix ? "pl-7" : ""} ${suffix ? "pr-8" : ""}`}
          id={id}
          inputMode="decimal"
          onChange={(event) => onChange(event.target.value)}
          step={step}
          type="number"
          value={value}
        />
        {suffix ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground"
          >
            {suffix}
          </span>
        ) : null}
      </div>
      {hint ? (
        <p className="text-xs leading-5 text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}

/** A monthly price and an on-sale switch per paid tier, with what each period then costs. */
export function TierPricesSection({ draft, update }: SectionProps) {
  const { locale, t } = useLocale()
  const setTier = (
    tier: PaidTier,
    next: Partial<SettingsDraft["tiers"][PaidTier]>
  ) =>
    update({
      tiers: { ...draft.tiers, [tier]: { ...draft.tiers[tier], ...next } },
    })
  return (
    <SettingsSection
      hint={t("billingAdmin.tiersHint")}
      id="billing-admin-tiers"
      title={t("billingAdmin.tiersTitle")}
    >
      <div className="divide-y divide-border/70">
        {paidTiers.map((tier) => (
          <div
            className="grid items-center gap-3 px-4 py-3 sm:grid-cols-[1fr_9rem_auto] sm:px-5"
            key={tier}
          >
            <div>
              <p className="text-sm font-medium">{t(tierNames[tier])}</p>
              <p className="text-xs text-muted-foreground tabular-nums">
                {periods
                  .slice(1)
                  .map(
                    (plan) =>
                      `${t(periodLabels[plan])}: ${formatMoney(draftPeriodPrice(draft, tier, plan) || 0, "USD", locale)}`
                  )
                  .join(" · ")}
              </p>
            </div>
            <div className="relative">
              <Label className="sr-only" htmlFor={`tier-price-${tier}`}>
                {t("billingAdmin.monthlyPrice")}
              </Label>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground"
              >
                $
              </span>
              <Input
                className="h-9 pl-7 text-right tabular-nums"
                id={`tier-price-${tier}`}
                inputMode="decimal"
                max={10000}
                min={5}
                onChange={(event) =>
                  setTier(tier, { monthlyPrice: event.target.value })
                }
                step="0.01"
                type="number"
                value={draft.tiers[tier].monthlyPrice}
              />
            </div>
            <ToggleField
              checked={draft.tiers[tier].isEnabled}
              id={`tier-enabled-${tier}`}
              label={t("billingAdmin.planOffered")}
              onChange={(checked) => setTier(tier, { isEnabled: checked })}
            />
          </div>
        ))}
      </div>
    </SettingsSection>
  )
}

/** Which periods are sold and how much paying for 6 or 12 months at once saves. */
export function PeriodsSection({ draft, update }: SectionProps) {
  const { t } = useLocale()
  const discount = {
    [SubscriptionPlan.SixMonths]: "sixMonthsDiscountPercent",
    [SubscriptionPlan.OneYear]: "oneYearDiscountPercent",
  } as const
  return (
    <SettingsSection
      hint={t("billingAdmin.periodsHint")}
      id="billing-admin-periods"
      title={t("billingAdmin.periodsTitle")}
    >
      <div className="divide-y divide-border/70">
        {periods.map((plan) => (
          <div
            className="grid items-center gap-3 px-4 py-3 sm:grid-cols-[1fr_9rem_auto] sm:px-5"
            key={plan}
          >
            <p className="text-sm font-medium">{t(periodLabels[plan])}</p>
            {plan === SubscriptionPlan.OneMonth ? (
              <span className="text-right text-xs text-muted-foreground">
                {t("billingAdmin.noDiscount")}
              </span>
            ) : (
              <div className="relative">
                <Label className="sr-only" htmlFor={`discount-${plan}`}>
                  {t("billingAdmin.periodDiscount")}
                </Label>
                <Input
                  className="h-9 pr-8 text-right tabular-nums"
                  id={`discount-${plan}`}
                  max={50}
                  min={0}
                  onChange={(event) =>
                    update({ [discount[plan]]: event.target.value })
                  }
                  type="number"
                  value={draft[discount[plan]]}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground"
                >
                  %
                </span>
              </div>
            )}
            <ToggleField
              checked={draft.periods[plan]}
              id={`period-enabled-${plan}`}
              label={t("billingAdmin.planOffered")}
              onChange={(checked) =>
                update({ periods: { ...draft.periods, [plan]: checked } })
              }
            />
          </div>
        ))}
      </div>
    </SettingsSection>
  )
}

/**
 * One rule for every tier: an allowance per session and per week. Pro's is set in USD; Free, Max and Ultra are
 * multiples of it, and the table shows what each then gets.
 */
export function UsageLimitsSection({ draft, update }: SectionProps) {
  const { locale, t } = useLocale()
  const usd = (value: number) =>
    Number.isFinite(value)
      ? new Intl.NumberFormat(locale, {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 4,
        }).format(value)
      : "—"
  const setAllowance = (
    tier: ScaledTier,
    next: Partial<SettingsDraft["allowances"][ScaledTier]>
  ) =>
    update({
      allowances: {
        ...draft.allowances,
        [tier]: { ...draft.allowances[tier], ...next },
      },
    })
  return (
    <SettingsSection
      hint={t("billingAdmin.limitsHint")}
      id="billing-admin-limits"
      title={t("billingAdmin.limitsTitle")}
    >
      <div className="grid gap-5 px-4 py-4 sm:grid-cols-3 sm:px-5">
        <NumberField
          id="session-hours"
          label={t("billingAdmin.sessionHours")}
          onChange={(value) => update({ sessionWindowHours: value })}
          suffix="h"
          value={draft.sessionWindowHours}
        />
        <NumberField
          hint={t("billingAdmin.budgetHint")}
          id="pro-session"
          label={t("billingAdmin.proSessionBudget")}
          onChange={(value) => update({ proSessionBudgetUsd: value })}
          prefix="$"
          step="0.01"
          value={draft.proSessionBudgetUsd}
        />
        <NumberField
          id="pro-week"
          label={t("billingAdmin.proWeeklyBudget")}
          onChange={(value) => update({ proWeeklyBudgetUsd: value })}
          prefix="$"
          step="0.01"
          value={draft.proWeeklyBudgetUsd}
        />
      </div>
      <div className="overflow-x-auto border-t border-border/70 px-2 pb-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("billingAdmin.allowanceTier")}</TableHead>
              <TableHead className="text-right whitespace-normal">
                {t("billingAdmin.allowanceSession")}
              </TableHead>
              <TableHead className="text-right whitespace-normal">
                {t("billingAdmin.allowanceWeek")}
              </TableHead>
              <TableHead className="hidden text-right sm:table-cell">
                {t("billingAdmin.allowanceResult")}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allTiers.map((tier) => {
              const name = t(tierNames[tier])
              const result = `${usd(draftBudget(draft, tier, false))} · ${usd(draftBudget(draft, tier, true))}`
              return (
                <TableRow data-tier={tier} key={tier}>
                  <TableCell>
                    <span className="font-medium text-foreground">{name}</span>
                    {tier === SubscriptionTier.Pro ? (
                      <span className="ml-1.5 text-xs text-muted-foreground">
                        {t("billingAdmin.allowanceBase")}
                      </span>
                    ) : null}
                    <span className="mt-0.5 block text-xs tabular-nums text-muted-foreground sm:hidden">
                      {result}
                    </span>
                  </TableCell>
                  {([false, true] as const).map((weekly) => (
                    <TableCell className="text-right" key={String(weekly)}>
                      {tier === SubscriptionTier.Pro ? (
                        <span className="tabular-nums text-muted-foreground">
                          1×
                        </span>
                      ) : (
                        <div className="relative ml-auto w-20 sm:w-24">
                          <Input
                            aria-label={t("billingAdmin.multiplier")
                              .replace("{plan}", name)
                              .replace(
                                "{window}",
                                t(
                                  weekly
                                    ? "billingAdmin.window.week"
                                    : "billingAdmin.window.session"
                                )
                              )}
                            className="h-9 pr-7 text-right tabular-nums"
                            id={`${tier.toLowerCase()}-${weekly ? "week" : "session"}`}
                            inputMode="decimal"
                            min={MULTIPLIER_MIN}
                            onChange={(event) =>
                              setAllowance(
                                tier,
                                weekly
                                  ? { weekly: event.target.value }
                                  : { session: event.target.value }
                              )
                            }
                            step="0.01"
                            type="number"
                            value={
                              weekly
                                ? draft.allowances[tier].weekly
                                : draft.allowances[tier].session
                            }
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground"
                          >
                            ×
                          </span>
                        </div>
                      )}
                    </TableCell>
                  ))}
                  <TableCell className="hidden text-right tabular-nums text-muted-foreground sm:table-cell">
                    {result}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </SettingsSection>
  )
}

/** Revenue per month next to the model cost if every weekly allowance is used; flagged above 70%. */
export function MarginSection({ draft }: Readonly<{ draft: SettingsDraft }>) {
  const { locale, t } = useLocale()
  const rows = marginRows(draft)
  const flagged = rows.filter((row) => row.warning).length
  return (
    <SettingsSection
      hint={t("billingAdmin.marginHint")}
      id="billing-admin-margins"
      title={t("billingAdmin.marginTitle")}
      action={
        flagged ? (
          <span
            className="shrink-0 rounded-md bg-destructive/10 px-2 py-1 text-xs font-medium text-destructive"
            role="status"
          >
            {t("billingAdmin.marginFlagged").replace(
              "{count}",
              String(flagged)
            )}
          </span>
        ) : null
      }
    >
      <div className="overflow-x-auto px-2 pb-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("billingAdmin.marginPlan")}</TableHead>
              <TableHead className="hidden text-right sm:table-cell">
                {t("billingAdmin.marginRevenue")}
              </TableHead>
              <TableHead className="hidden text-right sm:table-cell">
                {t("billingAdmin.marginCost")}
              </TableHead>
              <TableHead className="text-right">
                {t("billingAdmin.marginShare")}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                data-warning={row.warning || undefined}
                key={`${row.tier}-${row.plan}`}
              >
                <TableCell>
                  {t(tierNames[row.tier])} · {t(periodLabels[row.plan])}
                  {/* On a phone revenue and cost sit under the plan instead of in columns that scroll away. */}
                  <span className="mt-0.5 block text-xs tabular-nums text-muted-foreground sm:hidden">
                    {formatMoney(
                      Number.isFinite(row.revenuePerMonth)
                        ? row.revenuePerMonth
                        : 0,
                      "USD",
                      locale
                    )}{" "}
                    ·{" "}
                    {formatMoney(
                      Number.isFinite(row.maxModelCostPerMonth)
                        ? row.maxModelCostPerMonth
                        : 0,
                      "USD",
                      locale
                    )}
                  </span>
                </TableCell>
                <TableCell className="hidden text-right tabular-nums sm:table-cell">
                  {formatMoney(
                    Number.isFinite(row.revenuePerMonth)
                      ? row.revenuePerMonth
                      : 0,
                    "USD",
                    locale
                  )}
                </TableCell>
                <TableCell className="hidden text-right tabular-nums sm:table-cell">
                  {formatMoney(
                    Number.isFinite(row.maxModelCostPerMonth)
                      ? row.maxModelCostPerMonth
                      : 0,
                    "USD",
                    locale
                  )}
                </TableCell>
                <TableCell
                  className={`text-right tabular-nums ${row.warning ? "font-medium text-destructive" : "text-muted-foreground"}`}
                >
                  {Number.isFinite(row.share)
                    ? `${Math.round(row.share * 100)}%`
                    : "—"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p
          className="px-2 pt-2 text-xs leading-5 text-muted-foreground"
          data-testid="free-cost"
        >
          {t("billingAdmin.freeCost").replace(
            "{amount}",
            formatMoney(
              Number.isFinite(draftMonthlyCost(draft, SubscriptionTier.Free))
                ? draftMonthlyCost(draft, SubscriptionTier.Free)
                : 0,
              "USD",
              locale
            )
          )}
        </p>
      </div>
    </SettingsSection>
  )
}

/** Prices exclude tax: Stripe Tax at card checkout, a fixed VAT on bank transfers. */
export function TaxSection({ draft, update }: SectionProps) {
  const { t } = useLocale()
  return (
    <SettingsSection
      hint={t("billingAdmin.taxHint")}
      id="billing-admin-tax"
      title={t("billingAdmin.taxTitle")}
    >
      <div className="space-y-4 px-4 py-4 sm:px-5">
        <ToggleField
          checked={draft.stripeTaxEnabled}
          id="stripe-tax"
          label={t("billingAdmin.stripeTax")}
          onChange={(checked) => update({ stripeTaxEnabled: checked })}
        />
        <p className="-mt-2 text-xs leading-5 text-muted-foreground">
          {t("billingAdmin.stripeTaxHint")}
        </p>
        <ToggleField
          checked={draft.transferVatEnabled}
          id="transfer-vat"
          label={t("billingAdmin.transferVat")}
          onChange={(checked) => update({ transferVatEnabled: checked })}
        />
        <NumberField
          id="transfer-vat-percent"
          label={t("billingAdmin.transferVatPercent")}
          onChange={(value) => update({ transferVatPercent: value })}
          step="0.01"
          suffix="%"
          value={draft.transferVatPercent}
        />
      </div>
    </SettingsSection>
  )
}
