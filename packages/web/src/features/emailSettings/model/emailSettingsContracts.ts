import { z } from "zod"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

export enum EmailDeliveryStatus {
  Sent = "Sent",
  Failed = "Failed",
  Skipped = "Skipped",
}

export enum EmailSuppressionReason {
  Manual = "Manual",
  Rejected = "Rejected",
}

export enum EmailDnsRecordStatus {
  Verified = "Verified",
  Missing = "Missing",
  Mismatch = "Mismatch",
  LookupFailed = "LookupFailed",
  NotConfigured = "NotConfigured",
}

/** Server limits, mirrored so the form can stop bad values before saving. */
export const emailSettingsLimits = {
  fromName: 100,
  localPart: 64,
  address: 254,
  footer: 500,
  minRetentionDays: 7,
  maxRetentionDays: 730,
  maxPerMinute: 1000,
  note: 500,
  layout: 100_000,
  layoutNote: 200,
} as const

/** Lumora green, the brand colour; the API uses it when a workspace picked no colour. */
export const defaultAccentColor = "#1a4d39"

/** White or near-black, whichever reads better on the accent (the same rule the API uses in emails). */
export function accentTextColor(hex: string): "#ffffff" | "#18181b" {
  const channel = (offset: number) => {
    const value = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  }
  const luminance =
    0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5)
  const dark = 0.0097 // luminance of #18181b
  return 1.05 / (luminance + 0.05) >= (luminance + 0.05) / (dark + 0.05)
    ? "#ffffff"
    : "#18181b"
}

export const emailSettingsSchema = z.object({
  fromName: z.string().nullable(),
  fromLocalPart: z.string().nullable(),
  fromDomain: z.string().nullable(),
  replyTo: z.string().nullable(),
  effectiveFrom: z.string(),
  defaultFrom: z.string(),
  senderDomains: z.array(z.string()),
  showLogo: z.boolean(),
  logoUrl: z.string().nullable(),
  accentColor: z.string(),
  supportEmail: z.string().nullable(),
  footerText: z.string().nullable(),
  retentionDays: z.number(),
  maxPerMinute: z.number(),
  testMode: z.boolean(),
  testRecipient: z.string().nullable(),
  blockUntranslated: z.boolean(),
  deliveryConfigured: z.boolean(),
  canManage: z.boolean(),
  updatedAt: z.string().nullable(),
})
export type EmailSettings = z.infer<typeof emailSettingsSchema>

export type UpdateEmailSettingsRequest = Readonly<{
  fromName: string | null
  fromLocalPart: string | null
  fromDomain: string | null
  replyTo: string | null
  showLogo: boolean
  accentColor: string | null
  supportEmail: string | null
  footerText: string | null
  retentionDays: number
  maxPerMinute: number
  testMode: boolean
  testRecipient: string | null
  blockUntranslated: boolean
}>

/** The full request from the saved settings, so each section can send only what it changed. */
export function toUpdateRequest(
  settings: EmailSettings
): UpdateEmailSettingsRequest {
  return {
    fromName: settings.fromName,
    fromLocalPart: settings.fromLocalPart,
    fromDomain: settings.fromDomain,
    replyTo: settings.replyTo,
    showLogo: settings.showLogo,
    accentColor: settings.accentColor,
    supportEmail: settings.supportEmail,
    footerText: settings.footerText,
    retentionDays: settings.retentionDays,
    maxPerMinute: settings.maxPerMinute,
    testMode: settings.testMode,
    testRecipient: settings.testRecipient,
    blockUntranslated: settings.blockUntranslated,
  }
}

export const emailDnsRecordSchema = z.object({
  kind: z.string(),
  type: z.string(),
  host: z.string(),
  value: z.string(),
  status: z.enum(EmailDnsRecordStatus),
  found: z.array(z.string()),
})
export type EmailDnsRecord = z.infer<typeof emailDnsRecordSchema>

export const emailSenderDomainSchema = z.object({
  domain: z.string(),
  ready: z.boolean(),
  records: z.array(emailDnsRecordSchema),
  checkedAt: z.string(),
})
export type EmailSenderDomain = z.infer<typeof emailSenderDomainSchema>

export const emailSuppressionSchema = z.object({
  id: z.string(),
  email: z.string(),
  reason: z.enum(EmailSuppressionReason),
  note: z.string().nullable(),
  createdAt: z.string(),
  createdBy: z.string().nullable(),
})
export type EmailSuppression = z.infer<typeof emailSuppressionSchema>

const paged = <T extends z.ZodTypeAny>(item: T) =>
  z.object({
    data: z.array(item),
    page: z.number(),
    totalPages: z.number(),
    pageSize: z.number(),
    totalItems: z.number(),
  })
export const emailSuppressionPageSchema = paged(emailSuppressionSchema)
export type EmailSuppressionPage = z.infer<typeof emailSuppressionPageSchema>

export const emailLayoutSchema = z.object({
  html: z.string(),
  version: z.number(),
  updatedAt: z.string().nullable(),
  updatedBy: z.string().nullable(),
  builtInHtml: z.string(),
  slots: z.array(z.object({ name: z.string(), description: z.string() })),
  canManage: z.boolean(),
})
export type EmailLayout = z.infer<typeof emailLayoutSchema>

export const emailLayoutVersionSchema = z.object({
  version: z.number(),
  note: z.string().nullable(),
  createdAt: z.string(),
  createdBy: z.string().nullable(),
  isCurrent: z.boolean(),
})
export type EmailLayoutVersion = z.infer<typeof emailLayoutVersionSchema>

export const emailLayoutPreviewSchema = z.object({
  subject: z.string(),
  html: z.string(),
})
export type EmailLayoutPreview = z.infer<typeof emailLayoutPreviewSchema>

export const emailDeliverySchema = z.object({
  id: z.string(),
  eventKey: z.string(),
  language: z.string(),
  recipient: z.string(),
  sentTo: z.string().nullable(),
  subject: z.string(),
  status: z.enum(EmailDeliveryStatus),
  reason: z.string().nullable(),
  detail: z.string().nullable(),
  isTest: z.boolean(),
  createdAt: z.string(),
})
export type EmailDelivery = z.infer<typeof emailDeliverySchema>
export const emailDeliveryPageSchema = paged(emailDeliverySchema)
export type EmailDeliveryPage = z.infer<typeof emailDeliveryPageSchema>

export const emailDeliveryStatsSchema = z.object({
  total: z.number(),
  sent: z.number(),
  failed: z.number(),
  skipped: z.number(),
  retentionDays: z.number(),
})
export type EmailDeliveryStats = z.infer<typeof emailDeliveryStatsSchema>

export type EmailDeliveryFilters = Readonly<{
  scope: "Tenant" | "Default"
  status?: EmailDeliveryStatus
  eventKey?: string
  searchTerm?: string
  from?: string
  to?: string
}>

/** Labels for the reason codes the server saves with failed and skipped emails. */
const reasonKeys: Readonly<Record<string, MessageKey>> = {
  suppressed: "emailDeliveries.reason.suppressed",
  not_configured: "emailDeliveries.reason.notConfigured",
  untranslated: "emailDeliveries.reason.untranslated",
  render_failed: "emailDeliveries.reason.renderFailed",
  recipient_rejected: "emailDeliveries.reason.rejected",
  smtp_error: "emailDeliveries.reason.smtpError",
}

export function deliveryReasonKey(reason: string | null): MessageKey | null {
  return reason ? (reasonKeys[reason] ?? "emailDeliveries.reason.other") : null
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isEmailAddress(value: string): boolean {
  return value.length <= emailSettingsLimits.address && emailPattern.test(value)
}

export function isAccentColor(value: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(value)
}

/** "2026-11-17" (a date input) to the start of that day in the viewer's time zone, as ISO. */
export function dayStartIso(
  day: string | undefined,
  addDays = 0
): string | undefined {
  if (!day) return undefined
  const [year, month, date] = day.split("-").map(Number)
  if (!year || !month || !date) return undefined
  return new Date(year, month - 1, date + addDays).toISOString()
}

/** The first problem with layout HTML, mirroring the server: known slots only and {{body}} exactly once. */
export function layoutProblem(
  html: string,
  slots: readonly string[]
): "empty" | "tooLong" | "unknownSlot" | "body" | null {
  if (!html.trim()) return "empty"
  if (html.length > emailSettingsLimits.layout) return "tooLong"
  const used = [...html.matchAll(/\{\{\s*([a-z][a-z0-9_]*)\s*\}\}/g)].map(
    (match) => match[1]
  )
  if (used.some((name) => !slots.includes(name))) return "unknownSlot"
  return used.filter((name) => name === "body").length === 1 ? null : "body"
}
