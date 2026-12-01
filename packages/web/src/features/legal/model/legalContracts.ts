import { z } from "zod"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

export enum LegalDocumentKind {
  Privacy = "Privacy",
  Terms = "Terms",
}

/** The URL segment of each document: /privacy and /terms. */
export const legalSlugs: Readonly<
  Record<LegalDocumentKind, "privacy" | "terms">
> = {
  [LegalDocumentKind.Privacy]: "privacy",
  [LegalDocumentKind.Terms]: "terms",
}

export const legalTitleKeys: Readonly<Record<LegalDocumentKind, MessageKey>> = {
  [LegalDocumentKind.Privacy]: "legal.privacy",
  [LegalDocumentKind.Terms]: "legal.terms",
}

export const legalLimits = { title: 200, body: 200_000, note: 500 } as const

export const legalDocumentSchema = z.object({
  kind: z.enum(LegalDocumentKind),
  version: z.number(),
  language: z.string(),
  title: z.string(),
  body: z.string(),
  publishedAt: z.string().nullable(),
  isFallback: z.boolean(),
})
export type LegalDocument = z.infer<typeof legalDocumentSchema>

export const legalLanguageSchema = z.object({
  language: z.string(),
  title: z.string(),
  body: z.string(),
  hasDraft: z.boolean(),
  draftUpdatedAt: z.string().nullable(),
  draftUpdatedBy: z.string().nullable(),
  publishedTitle: z.string(),
})
export type LegalLanguage = z.infer<typeof legalLanguageSchema>

export const legalAdminSchema = z.object({
  kind: z.enum(LegalDocumentKind),
  version: z.number(),
  publishedAt: z.string().nullable(),
  requiredVersion: z.number(),
  languages: z.array(legalLanguageSchema),
})
export type LegalAdmin = z.infer<typeof legalAdminSchema>

export const legalVersionSchema = z.object({
  version: z.number(),
  note: z.string().nullable(),
  requiresAcceptance: z.boolean(),
  publishedAt: z.string(),
  publishedBy: z.string().nullable(),
  isCurrent: z.boolean(),
})
export type LegalVersion = z.infer<typeof legalVersionSchema>

export const pendingLegalDocumentSchema = z.object({
  kind: z.enum(LegalDocumentKind),
  version: z.number(),
  title: z.string(),
  note: z.string().nullable(),
})
export type PendingLegalDocument = z.infer<typeof pendingLegalDocumentSchema>

/** The /privacy or /terms segment as a document kind, or null. */
export function legalKindFromSlug(
  slug: string | undefined
): LegalDocumentKind | null {
  if (slug === "privacy") return LegalDocumentKind.Privacy
  if (slug === "terms") return LegalDocumentKind.Terms
  return null
}

/** A stable anchor for a heading: lower case, letters and digits of any script, words joined by "-". */
export function legalHeadingId(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize("NFC")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "section"
  )
}

/** The second-level headings of a Markdown document, for the table of contents. */
export function legalHeadings(body: string): { id: string; text: string }[] {
  return body
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.slice(3).trim())
    .map((text) => ({ id: legalHeadingId(text), text }))
}

/** "I agree to the {terms} and {privacy}." split around the two links. */
export function splitAgreement(sentence: string): [string, string, string] {
  const [before = "", rest = ""] = sentence.split("{terms}")
  const [middle = "", after = ""] = rest.split("{privacy}")
  return [before, middle, after]
}
