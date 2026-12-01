"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { Mail, Palette, ShieldCheck } from "lucide-react"
import {
  Badge,
  Button,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import { useGetEmailSettingsQuery } from "@trungpq15/lumora-core-web/features/emailSettings/api/emailSettingsApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

/**
 * Settings > Platform > Email: what this workspace's emails look like and how they are sent, at a glance. Changes are
 * made on the Email settings page.
 */
export function EmailSettingsSummary() {
  const { t } = useLocale()
  const query = useGetEmailSettingsQuery()
  const settings = query.data

  if (query.isLoading) {
    return (
      <div aria-busy="true" className="grid gap-4 sm:grid-cols-2" role="status">
        <Skeleton className="h-36" />
        <Skeleton className="h-36" />
      </div>
    )
  }
  if (query.isError || !settings) {
    return (
      <div
        className="flex flex-wrap items-center gap-3 text-sm text-destructive"
        role="alert"
      >
        {getApiErrorMessage(query.error, t("emailSettings.loadFailed"))}
        <Button
          onClick={() => void query.refetch()}
          size="sm"
          type="button"
          variant="outline"
        >
          {t("tenants.retry")}
        </Button>
      </div>
    )
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <SummaryCard
        icon={<Mail aria-hidden="true" className="size-4" />}
        title={t("emailSettings.sender.title")}
      >
        <Fact
          label={t("emailSettings.sender.fromAddress")}
          value={
            settings.fromName
              ? `${settings.fromName} <${settings.effectiveFrom}>`
              : settings.effectiveFrom
          }
        />
        <Fact
          label={t("emailSettings.sender.replyTo")}
          value={settings.replyTo}
        />
        <Fact
          label={t("settings.email.delivery")}
          value={
            <Badge
              variant={settings.deliveryConfigured ? "success" : "warning"}
            >
              {t(
                settings.deliveryConfigured
                  ? "settings.email.deliveryReady"
                  : "settings.email.deliveryOff"
              )}
            </Badge>
          }
        />
      </SummaryCard>
      <SummaryCard
        icon={<Palette aria-hidden="true" className="size-4" />}
        title={t("emailSettings.branding.title")}
      >
        <Fact
          label={t("emailSettings.branding.accent")}
          value={
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-4 rounded-full border border-border"
                style={{ backgroundColor: settings.accentColor }}
              />
              <span className="font-mono text-xs">{settings.accentColor}</span>
            </span>
          }
        />
        <Fact
          label={t("emailSettings.branding.showLogo")}
          value={t(
            settings.showLogo ? "settings.email.yes" : "settings.email.no"
          )}
        />
        <Fact
          label={t("emailSettings.branding.support")}
          value={settings.supportEmail}
        />
        <Fact
          label={t("emailSettings.branding.footer")}
          value={settings.footerText}
        />
      </SummaryCard>
      <SummaryCard
        className="lg:col-span-2"
        icon={<ShieldCheck aria-hidden="true" className="size-4" />}
        title={t("emailSettings.rules.title")}
      >
        <div className="grid gap-x-6 sm:grid-cols-3">
          <Fact
            label={t("emailSettings.rules.perMinute")}
            value={settings.maxPerMinute.toLocaleString()}
          />
          <Fact
            label={t("emailSettings.rules.retention")}
            value={settings.retentionDays.toLocaleString()}
          />
          <Fact
            label={t("emailSettings.rules.testMode")}
            value={
              settings.testMode ? (
                <Badge variant="warning">
                  {fillMessage(t("settings.email.testModeTo"), {
                    address: settings.testRecipient ?? "",
                  })}
                </Badge>
              ) : (
                t("settings.email.off")
              )
            }
          />
        </div>
      </SummaryCard>
    </div>
  )
}

function SummaryCard({
  icon,
  title,
  className = "",
  children,
}: Readonly<{
  icon: ReactNode
  title: string
  className?: string
  children: ReactNode
}>) {
  return (
    <section
      className={`rounded-lg border border-border bg-card p-4 sm:p-5 ${className}`}
    >
      <h3 className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
        <span
          aria-hidden="true"
          className="grid size-8 place-items-center rounded-md bg-muted text-muted-foreground"
        >
          {icon}
        </span>
        {title}
      </h3>
      <dl className="mt-4 space-y-3">{children}</dl>
    </section>
  )
}

/** One fact: a small label above its value; an empty value shows a dash. */
export function Fact({
  label,
  value,
}: Readonly<{ label: string; value: ReactNode }>) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 break-words text-sm text-foreground">
        {value === null || value === undefined || value === "" ? "—" : value}
      </dd>
    </div>
  )
}

/** The link from Settings to the full Email settings page and its delivery log. */
export function EmailSettingsLinks() {
  const { t } = useLocale()
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        nativeButton={false}
        render={<Link href="/admin/email-deliveries" />}
        size="sm"
        variant="outline"
      >
        {t("nav.emailDeliveries")}
      </Button>
      <Button
        nativeButton={false}
        render={<Link href="/admin/email-settings" />}
        size="sm"
      >
        {t("settings.email.open")}
      </Button>
    </div>
  )
}
