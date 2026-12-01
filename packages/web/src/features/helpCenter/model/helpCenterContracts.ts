import { z } from "zod"

export enum HelpCategory {
  GettingStarted = "GettingStarted",
  Learning = "Learning",
  AiTutors = "AiTutors",
  Billing = "Billing",
  Account = "Account",
  Schools = "Schools",
}

export enum SupportTicketStatus {
  Open = "Open",
  Answered = "Answered",
  Closed = "Closed",
}

export const helpLocales = ["en", "vi", "ja", "zh", "ko"] as const
export type HelpLocale = (typeof helpLocales)[number]

const dateTimeSchema = z.iso.datetime({ offset: true })
const localizedSchema = z.record(z.string(), z.string())

export const helpArticleSummarySchema = z.object({
  id: z.uuid(),
  category: z.enum(HelpCategory),
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  updatedAt: dateTimeSchema,
})

export const helpArticleSchema = helpArticleSummarySchema.extend({
  body: z.string(),
  locale: z.string(),
  related: helpArticleSummarySchema.array(),
})

export const helpArticleAdminSummarySchema = z.object({
  id: z.uuid(),
  category: z.enum(HelpCategory),
  slug: z.string(),
  title: z.string(),
  sortOrder: z.number().int(),
  isPublished: z.boolean(),
  version: z.number().int().positive(),
  updatedAt: dateTimeSchema,
  missingLocales: z.string().array(),
})

export const helpArticleAdminSchema = z.object({
  id: z.uuid(),
  category: z.enum(HelpCategory),
  slug: z.string(),
  title: localizedSchema,
  summary: localizedSchema,
  body: localizedSchema,
  sortOrder: z.number().int(),
  isPublished: z.boolean(),
  version: z.number().int().positive(),
  updatedAt: dateTimeSchema,
  missingLocales: z.string().array(),
})

export const saveHelpArticleSchema = z.object({
  category: z.enum(HelpCategory),
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .max(100),
  title: localizedSchema,
  summary: localizedSchema,
  body: localizedSchema,
  sortOrder: z.number().int().min(0).max(10_000),
  isPublished: z.boolean(),
  version: z.number().int().nonnegative(),
})

/** Who handles a request: one person, or one department (every member of it). */
export const supportOwnerSchema = z.object({
  kind: z.enum(["person", "department"]),
  id: z.uuid(),
  name: z.string(),
  email: z.string().nullable().optional(),
  avatarUrl: z.string().nullable().optional(),
})

export const supportAttentionSchema = z.object({
  mine: z.number().int().nonnegative(),
  unassigned: z.number().int().nonnegative(),
})

export const supportAssigneesSchema = z.object({
  people: z
    .object({
      userId: z.uuid(),
      name: z.string(),
      email: z.string(),
      avatarUrl: z.string().nullable().optional(),
    })
    .array(),
  departments: z.object({ id: z.uuid(), name: z.string() }).array(),
})

export const supportRoutingRuleSchema = z.object({
  category: z.enum(HelpCategory),
  userId: z.uuid().nullable(),
  departmentId: z.uuid().nullable(),
})

export const supportRoutingSchema = z.object({
  rules: supportRoutingRuleSchema.array(),
})

export const assignSupportTicketSchema = z.object({
  userId: z.uuid().nullable(),
  departmentId: z.uuid().nullable(),
})

export const supportTicketSummarySchema = z.object({
  id: z.uuid(),
  subject: z.string(),
  category: z.enum(HelpCategory),
  status: z.enum(SupportTicketStatus),
  createdAt: dateTimeSchema,
  lastMessageAt: dateTimeSchema,
  lastMessageFromSupport: z.boolean(),
  requesterName: z.string().nullable(),
  requesterEmail: z.string().nullable(),
  owner: supportOwnerSchema.nullable().optional(),
  requesterUserId: z.uuid().nullable().optional(),
  requesterAvatarUrl: z.string().nullable().optional(),
})

export const supportTicketListSchema = z.object({
  items: supportTicketSummarySchema.array(),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  totalItems: z.number().int().nonnegative(),
  statusCounts: z
    .partialRecord(z.enum(SupportTicketStatus), z.number().int().nonnegative())
    .nullable(),
  attention: supportAttentionSchema.nullable().optional(),
})

export const supportTicketMessageSchema = z.object({
  id: z.uuid(),
  body: z.string(),
  isFromSupport: z.boolean(),
  isMine: z.boolean(),
  authorName: z.string().nullable(),
  createdAt: dateTimeSchema,
  authorAvatarUrl: z.string().nullable().optional(),
})

export const supportTicketSchema = z.object({
  id: z.uuid(),
  subject: z.string(),
  category: z.enum(HelpCategory),
  status: z.enum(SupportTicketStatus),
  createdAt: dateTimeSchema,
  lastMessageAt: dateTimeSchema,
  closedAt: dateTimeSchema.nullable(),
  requesterName: z.string().nullable(),
  requesterEmail: z.string().nullable(),
  messages: supportTicketMessageSchema.array(),
  owner: supportOwnerSchema.nullable().optional(),
  requesterUserId: z.uuid().nullable().optional(),
  requesterAvatarUrl: z.string().nullable().optional(),
})

export const createSupportTicketSchema = z.object({
  subject: z.string().trim().min(1).max(160),
  category: z.enum(HelpCategory),
  body: z.string().trim().min(1).max(5000),
})

export const supportMessageSchema = z.object({
  body: z.string().trim().min(1).max(5000),
})

export type HelpArticleSummary = z.infer<typeof helpArticleSummarySchema>
export type HelpArticle = z.infer<typeof helpArticleSchema>
export type HelpArticleAdminSummary = z.infer<
  typeof helpArticleAdminSummarySchema
>
export type HelpArticleAdmin = z.infer<typeof helpArticleAdminSchema>
export type SaveHelpArticle = z.infer<typeof saveHelpArticleSchema>
export type SupportTicketSummary = z.infer<typeof supportTicketSummarySchema>
export type SupportTicketList = z.infer<typeof supportTicketListSchema>
export type SupportTicket = z.infer<typeof supportTicketSchema>
export type CreateSupportTicket = z.infer<typeof createSupportTicketSchema>
export type SupportOwner = z.infer<typeof supportOwnerSchema>
export type SupportAttention = z.infer<typeof supportAttentionSchema>
export type SupportAssignees = z.infer<typeof supportAssigneesSchema>
export type SupportRoutingRule = z.infer<typeof supportRoutingRuleSchema>
export type AssignSupportTicket = z.infer<typeof assignSupportTicketSchema>
/** Support queue only: requests for me (or my department), requests nobody owns, or all. */
export type SupportOwnerFilter = "mine" | "unassigned"
export type SupportTicketListParams = Readonly<{
  status?: SupportTicketStatus
  owner?: SupportOwnerFilter
  page: number
  pageSize: number
}>
