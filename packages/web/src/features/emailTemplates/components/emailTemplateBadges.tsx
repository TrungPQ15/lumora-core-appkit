"use client"

import { Badge } from "@trungpq15/lumora-core-web/components/controls"
import { EmailTemplateLanguageState } from "@trungpq15/lumora-core-web/features/emailTemplates/model/emailTemplateContracts"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const eventNames: Readonly<Record<string, MessageKey>> = {
  "user.invited": "emailTemplates.event.userInvited",
  "auth.email_verification": "emailTemplates.event.emailVerification",
  "auth.password_reset": "emailTemplates.event.passwordReset",
  "support.request_created": "emailTemplates.event.supportRequestCreated",
  "support.request_replied": "emailTemplates.event.supportRequestReplied",
  "support.request_assigned": "emailTemplates.event.supportRequestAssigned",
  "billing.plan_activated": "emailTemplates.event.billingPlanActivated",
  "billing.plan_renewed": "emailTemplates.event.billingPlanRenewed",
  "billing.plan_upgraded": "emailTemplates.event.billingPlanUpgraded",
  "billing.plan_change_scheduled":
    "emailTemplates.event.billingPlanChangeScheduled",
  "billing.plan_canceled": "emailTemplates.event.billingPlanCanceled",
  "billing.payment_failed": "emailTemplates.event.billingPaymentFailed",
  "billing.plan_granted": "emailTemplates.event.billingPlanGranted",
  "billing.expiring_soon": "emailTemplates.event.billingExpiringSoon",
  "billing.plan_expired": "emailTemplates.event.billingPlanExpired",
}

/** The email's name in the reader's language; unknown (product) emails keep the name the API gives. */
export function useEmailTemplateName(): (
  eventKey: string,
  fallback: string
) => string {
  const { t } = useLocale()
  return (eventKey, fallback) =>
    eventNames[eventKey] ? t(eventNames[eventKey]!) : fallback
}

export const stateLabels: Record<EmailTemplateLanguageState, MessageKey> = {
  [EmailTemplateLanguageState.BuiltIn]: "emailTemplates.state.BuiltIn",
  [EmailTemplateLanguageState.Inherited]: "emailTemplates.state.Inherited",
  [EmailTemplateLanguageState.Draft]: "emailTemplates.state.Draft",
  [EmailTemplateLanguageState.Published]: "emailTemplates.state.Published",
}

/** A language code chip coloured by state: published (green), draft only (amber), unchanged (muted). */
export function LanguageChip({
  language,
  state,
  hasDraft,
}: Readonly<{
  language: string
  state: EmailTemplateLanguageState
  hasDraft: boolean
}>) {
  const { t } = useLocale()
  const tone =
    state === EmailTemplateLanguageState.Published
      ? "border-success/30 bg-success/10 text-success"
      : state === EmailTemplateLanguageState.Draft
        ? "border-warning/30 bg-warning/10 text-warning-foreground"
        : "border-border bg-muted/40 text-muted-foreground"
  const label = `${t(`emailTemplates.language.${language as "en"}`)}: ${t(stateLabels[state])}${hasDraft && state === EmailTemplateLanguageState.Published ? ` · ${t("emailTemplates.unpublishedChanges")}` : ""}`
  return (
    <span
      className={`relative inline-flex h-6 min-w-8 items-center justify-center rounded border px-1.5 font-mono text-[11px] font-medium uppercase ${tone}`}
      title={label}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">{language}</span>
      {hasDraft && state === EmailTemplateLanguageState.Published ? (
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-warning"
        />
      ) : null}
    </span>
  )
}

export function StateBadge({
  state,
}: Readonly<{ state: EmailTemplateLanguageState }>) {
  const { t } = useLocale()
  const variant =
    state === EmailTemplateLanguageState.Published
      ? "success"
      : state === EmailTemplateLanguageState.Draft
        ? "warning"
        : "muted"
  return <Badge variant={variant}>{t(stateLabels[state])}</Badge>
}
