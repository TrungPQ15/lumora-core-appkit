import { z } from "zod"
import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import { postRequest } from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import type { Locale } from "@trungpq15/lumora-core-web/shared/i18n"

/** AI translation of content (2026-11-28, Core docs/ai-translation-plan.md). */
export type ContentTextFormat = "Text" | "Html" | "Markdown"
export type ContentTranslationItem = Readonly<{
  key: string
  text: string
  format?: ContentTextFormat
}>
export type ContentTranslationRequest = Readonly<{
  sourceLanguage: Locale
  targetLanguages: readonly Locale[]
  items: readonly ContentTranslationItem[]
  /** What the content is, for the tone (for example "a Help Center article"). */
  context?: string
}>

export const contentTranslationSchema = z.object({
  languages: z
    .object({
      language: z.string(),
      items: z.record(z.string(), z.string()),
      failedKeys: z.array(z.string()),
    })
    .array(),
  agentName: z.string(),
})
export type ContentTranslation = z.infer<typeof contentTranslationSchema>

/** The API error when no agent is assigned to "Content translator" in Settings › Agents. */
export const translatorNotAssignedCode = "AI_TRANSLATOR_NOT_ASSIGNED"

export const aiTranslationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    translateContent: build.mutation<
      ContentTranslation,
      ContentTranslationRequest
    >({
      query: (body) => postRequest(apiEndpoints.aiTranslations, { body }),
      transformResponse: (response: unknown) =>
        contentTranslationSchema.parse(response),
    }),
  }),
})

export const { useTranslateContentMutation } = aiTranslationApi
