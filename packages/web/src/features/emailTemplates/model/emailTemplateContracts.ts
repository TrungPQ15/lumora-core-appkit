import { z } from "zod"

export enum EmailTemplateScope {
  Tenant = "Tenant",
  Default = "Default",
}

export enum EmailTemplateLanguageState {
  BuiltIn = "BuiltIn",
  Inherited = "Inherited",
  Draft = "Draft",
  Published = "Published",
}

export const emailTemplateLanguages = ["en", "vi", "ja", "ko", "zh"] as const
export type EmailTemplateLanguage = (typeof emailTemplateLanguages)[number]
export const emailTemplateLimits = {
  subject: 200,
  preheader: 200,
  body: 100_000,
  testRecipients: 5,
} as const

const contentSchema = z.object({
  subject: z.string(),
  preheader: z.string().nullable(),
  body: z.string(),
})

export const emailTemplateListItemSchema = z.object({
  eventKey: z.string(),
  name: z.string(),
  languages: z
    .object({
      language: z.string(),
      state: z.enum(EmailTemplateLanguageState),
      version: z.number().int().nonnegative(),
      hasDraft: z.boolean(),
    })
    .array(),
  lastModifiedAt: z.string().nullable(),
  lastModifiedBy: z.string().nullable(),
  /** The workspace's own template (2026-11-28), sent by email campaigns. */
  custom: z.boolean().optional().default(false),
})

export const emailTemplateDetailSchema = z.object({
  eventKey: z.string(),
  name: z.string(),
  scope: z.enum(EmailTemplateScope),
  variables: z
    .object({
      name: z.string(),
      required: z.boolean(),
      mustAppear: z.boolean(),
      sample: z.string(),
    })
    .array(),
  languages: z
    .object({
      language: z.string(),
      state: z.enum(EmailTemplateLanguageState),
      version: z.number().int().nonnegative(),
      hasDraft: z.boolean(),
      editing: contentSchema,
      effective: contentSchema,
      updatedAt: z.string().nullable(),
      updatedBy: z.string().nullable(),
    })
    .array(),
  workspaceLanguage: z.string().nullable(),
  canEdit: z.boolean(),
  deliveryConfigured: z.boolean(),
  custom: z.boolean().optional().default(false),
})

export const emailTemplatePreviewSchema = z.object({
  subject: z.string(),
  html: z.string(),
  text: z.string(),
})

export const emailTemplateVersionSchema = z.object({
  version: z.number().int().positive(),
  subject: z.string(),
  publishedAt: z.string(),
  publishedBy: z.string().nullable(),
  isCurrent: z.boolean(),
})

export type EmailTemplateListItem = z.infer<typeof emailTemplateListItemSchema>
export type EmailTemplateDetail = z.infer<typeof emailTemplateDetailSchema>
export type EmailTemplateLanguageDetail =
  EmailTemplateDetail["languages"][number]
export type EmailTemplatePreview = z.infer<typeof emailTemplatePreviewSchema>
export type EmailTemplateVersion = z.infer<typeof emailTemplateVersionSchema>
export type EmailTemplateContent = Readonly<{
  subject: string
  preheader: string
  body: string
}>

/** The variables in content, as the server reads them (`{{ name }}`). */
export function placeholdersIn(content: string): string[] {
  return [
    ...new Set(
      [...content.matchAll(/\{\{\s*([a-z][a-z0-9_]*)\s*\}\}/g)].map(
        (match) => match[1]!
      )
    ),
  ]
}

/** Variables the content uses that the email does not have, and required ones it never mentions. */
export function contentIssues(
  variables: EmailTemplateDetail["variables"],
  content: EmailTemplateContent
): { unknown: string[]; missing: string[] } {
  const used = new Set([
    ...placeholdersIn(content.subject),
    ...placeholdersIn(content.preheader),
    ...placeholdersIn(content.body),
  ])
  const known = new Set(variables.map((variable) => variable.name))
  return {
    unknown: [...used].filter((name) => !known.has(name)),
    missing: variables
      .filter((variable) => variable.mustAppear && !used.has(variable.name))
      .map((variable) => variable.name),
  }
}

/** Inserts `{{name}}` at the cursor (or replaces the selection) and returns the new text and cursor. */
export function insertVariable(
  text: string,
  start: number,
  end: number,
  name: string
): { text: string; cursor: number } {
  const token = `{{${name}}}`
  const from = Math.max(0, Math.min(start, text.length))
  const to = Math.max(from, Math.min(end, text.length))
  return {
    text: text.slice(0, from) + token + text.slice(to),
    cursor: from + token.length,
  }
}

/** AI translation of a template (2026-11-28): the template afterwards, and which languages got a draft. */
export const emailTemplateTranslationSchema = z.object({
  template: emailTemplateDetailSchema,
  translated: z.array(z.string()),
  skipped: z.array(z.string()),
  failed: z.array(z.string()),
})
export type EmailTemplateTranslation = z.infer<
  typeof emailTemplateTranslationSchema
>
