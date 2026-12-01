import { z } from "zod"

/** Email campaigns (2026-11-28, Core docs/email-campaigns-plan.md). */
export enum EmailCampaignKind {
  Promotion = "Promotion",
  Announcement = "Announcement",
}

export enum EmailCampaignStatus {
  Draft = "Draft",
  Scheduled = "Scheduled",
  Sending = "Sending",
  Sent = "Sent",
  Cancelled = "Cancelled",
}

export enum EmailCampaignRecipientStatus {
  Waiting = "Waiting",
  Sent = "Sent",
  Failed = "Failed",
  Skipped = "Skipped",
}

/** Server limits, mirrored so the form can stop bad values before saving. */
export const emailCampaignLimits = {
  name: 200,
  targets: 500,
} as const

const countsSchema = z.object({
  recipients: z.number(),
  sent: z.number(),
  failed: z.number(),
  skipped: z.number(),
  waiting: z.number(),
})

export const emailCampaignDepartmentSchema = z.object({
  id: z.string(),
  name: z.string(),
  memberCount: z.number(),
})
export const emailCampaignPersonSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullName: z.string().nullable().optional(),
  avatarUrl: z.string().nullable().optional(),
})

export const emailCampaignSchema = z.object({
  id: z.string(),
  name: z.string(),
  kind: z.enum(EmailCampaignKind),
  templateKey: z.string(),
  /** Null when the template was deleted. */
  templateName: z.string().nullable().optional(),
  /** The template's published subject (placeholders not filled), or null. */
  subject: z.string().nullable().optional(),
  everyoneInWorkspace: z.boolean(),
  departments: z.array(emailCampaignDepartmentSchema),
  people: z.array(emailCampaignPersonSchema),
  alsoNotify: z.boolean(),
  status: z.enum(EmailCampaignStatus),
  scheduledAt: z.string().nullable().optional(),
  startedAt: z.string().nullable().optional(),
  completedAt: z.string().nullable().optional(),
  cancelledAt: z.string().nullable().optional(),
  counts: countsSchema,
  createdByName: z.string().nullable().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
  sentByName: z.string().nullable().optional(),
})

export const emailCampaignSummarySchema = z.object({
  id: z.string(),
  name: z.string(),
  kind: z.enum(EmailCampaignKind),
  templateName: z.string().nullable().optional(),
  subject: z.string().nullable().optional(),
  status: z.enum(EmailCampaignStatus),
  everyoneInWorkspace: z.boolean(),
  departmentCount: z.number(),
  personCount: z.number(),
  scheduledAt: z.string().nullable().optional(),
  completedAt: z.string().nullable().optional(),
  counts: countsSchema,
  updatedAt: z.string(),
})

const pageOf = <T extends z.ZodTypeAny>(item: T) =>
  z.object({
    data: z.array(item),
    page: z.number(),
    totalPages: z.number(),
    pageSize: z.number(),
    totalItems: z.number(),
  })

export const emailCampaignPageSchema = z.object({
  page: pageOf(emailCampaignSummarySchema),
  statusCounts: z.record(z.string(), z.number()),
})

export const emailCampaignRecipientSchema = z.object({
  userId: z.string(),
  email: z.string(),
  fullName: z.string().nullable().optional(),
  status: z.enum(EmailCampaignRecipientStatus),
  reason: z.string().nullable().optional(),
  detail: z.string().nullable().optional(),
  sentAt: z.string().nullable().optional(),
})
export const emailCampaignRecipientPageSchema = pageOf(
  emailCampaignRecipientSchema
)

export const emailCampaignAudienceSchema = z.object({
  count: z.number(),
  optedOut: z.number(),
})
export const emailCampaignPreviewSchema = z.object({
  subject: z.string(),
  html: z.string(),
  language: z.string(),
})
/** A workspace template a campaign can send (Email › Templates › Your templates). */
export const emailCampaignTemplateSchema = z.object({
  key: z.string(),
  name: z.string(),
  subject: z.string().nullable().optional(),
  publishedLanguages: z.array(z.string()),
  updatedAt: z.string(),
})
export const emailCampaignPreferenceSchema = z.object({
  promotions: z.boolean(),
  workspaceName: z.string(),
})
export const emailUnsubscribeSchema = z.object({
  workspaceName: z.string(),
  email: z.string(),
  unsubscribed: z.boolean(),
})

export type EmailCampaign = z.infer<typeof emailCampaignSchema>
export type EmailCampaignSummary = z.infer<typeof emailCampaignSummarySchema>
export type EmailCampaignPage = z.infer<typeof emailCampaignPageSchema>
export type EmailCampaignRecipient = z.infer<
  typeof emailCampaignRecipientSchema
>
export type EmailCampaignRecipientPage = z.infer<
  typeof emailCampaignRecipientPageSchema
>
export type EmailCampaignAudience = z.infer<typeof emailCampaignAudienceSchema>
export type EmailCampaignPreview = z.infer<typeof emailCampaignPreviewSchema>
export type EmailCampaignPreference = z.infer<
  typeof emailCampaignPreferenceSchema
>
export type EmailCampaignDepartment = z.infer<
  typeof emailCampaignDepartmentSchema
>
export type EmailCampaignPerson = z.infer<typeof emailCampaignPersonSchema>
export type EmailUnsubscribe = z.infer<typeof emailUnsubscribeSchema>
export type EmailCampaignTemplate = z.infer<typeof emailCampaignTemplateSchema>
export type EmailCampaignPreviewRequest = Readonly<{
  templateKey: string
  kind: EmailCampaignKind
}>

export type SaveEmailCampaignRequest = Readonly<{
  name: string
  kind: EmailCampaignKind
  templateKey: string
  everyoneInWorkspace: boolean
  departmentIds: string[]
  userIds: string[]
  alsoNotify: boolean
}>
