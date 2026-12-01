"use client"

import { Badge } from "@trungpq15/lumora-core-web/components/controls"
import {
  EmailCampaignKind,
  EmailCampaignRecipientStatus,
  EmailCampaignStatus,
} from "@trungpq15/lumora-core-web/features/emailCampaigns/model/emailCampaignContracts"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type BadgeVariant =
  | "success"
  | "warning"
  | "info"
  | "muted"
  | "destructive"
  | "outline"
  | "secondary"

export const campaignStatusLabels: Readonly<
  Record<EmailCampaignStatus, MessageKey>
> = {
  [EmailCampaignStatus.Draft]: "emailCampaigns.status.Draft",
  [EmailCampaignStatus.Scheduled]: "emailCampaigns.status.Scheduled",
  [EmailCampaignStatus.Sending]: "emailCampaigns.status.Sending",
  [EmailCampaignStatus.Sent]: "emailCampaigns.status.Sent",
  [EmailCampaignStatus.Cancelled]: "emailCampaigns.status.Cancelled",
}

const statusVariants: Readonly<Record<EmailCampaignStatus, BadgeVariant>> = {
  [EmailCampaignStatus.Draft]: "muted",
  [EmailCampaignStatus.Scheduled]: "info",
  [EmailCampaignStatus.Sending]: "warning",
  [EmailCampaignStatus.Sent]: "success",
  [EmailCampaignStatus.Cancelled]: "outline",
}

export const recipientStatusLabels: Readonly<
  Record<EmailCampaignRecipientStatus, MessageKey>
> = {
  [EmailCampaignRecipientStatus.Waiting]:
    "emailCampaigns.recipientStatus.Waiting",
  [EmailCampaignRecipientStatus.Sent]: "emailCampaigns.recipientStatus.Sent",
  [EmailCampaignRecipientStatus.Failed]:
    "emailCampaigns.recipientStatus.Failed",
  [EmailCampaignRecipientStatus.Skipped]:
    "emailCampaigns.recipientStatus.Skipped",
}

const recipientVariants: Readonly<
  Record<EmailCampaignRecipientStatus, BadgeVariant>
> = {
  [EmailCampaignRecipientStatus.Waiting]: "muted",
  [EmailCampaignRecipientStatus.Sent]: "success",
  [EmailCampaignRecipientStatus.Failed]: "destructive",
  [EmailCampaignRecipientStatus.Skipped]: "warning",
}

export function CampaignStatusBadge({
  status,
}: Readonly<{ status: EmailCampaignStatus }>) {
  const { t } = useLocale()
  return (
    <Badge variant={statusVariants[status]}>
      {t(campaignStatusLabels[status])}
    </Badge>
  )
}

export function CampaignKindBadge({
  kind,
}: Readonly<{ kind: EmailCampaignKind }>) {
  const { t } = useLocale()
  return (
    <Badge
      variant={kind === EmailCampaignKind.Promotion ? "secondary" : "outline"}
    >
      {t(`emailCampaigns.kind.${kind}`)}
    </Badge>
  )
}

export function RecipientStatusBadge({
  status,
}: Readonly<{ status: EmailCampaignRecipientStatus }>) {
  const { t } = useLocale()
  return (
    <Badge variant={recipientVariants[status]}>
      {t(recipientStatusLabels[status])}
    </Badge>
  )
}

/** The reason a recipient was skipped or failed, in the user's language (codes from the server). */
export function useRecipientReason() {
  const { t } = useLocale()
  const known = new Set([
    "opted_out",
    "cancelled",
    "no_longer_member",
    "suppressed",
    "not_configured",
    "untranslated",
    "render_failed",
    "recipient_rejected",
    "smtp_error",
  ])
  return (reason: string | null | undefined) =>
    reason
      ? known.has(reason)
        ? t(`emailCampaigns.reason.${reason}` as MessageKey)
        : reason
      : ""
}

/** "Everyone", or "2 departments · 3 people". */
export function useAudienceLabel() {
  const { t } = useLocale()
  return (everyone: boolean, departments: number, people: number) => {
    if (everyone) return t("emailCampaigns.everyone")
    const parts = [
      departments > 0
        ? t("emailCampaigns.departmentCount").replace(
            "{count}",
            String(departments)
          )
        : null,
      people > 0
        ? t("emailCampaigns.personCount").replace("{count}", String(people))
        : null,
    ].filter(Boolean)
    return parts.length > 0 ? parts.join(" · ") : t("emailCampaigns.noAudience")
  }
}
