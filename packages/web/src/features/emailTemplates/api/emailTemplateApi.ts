import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  emailTemplateDetailSchema,
  emailTemplateListItemSchema,
  emailTemplatePreviewSchema,
  emailTemplateTranslationSchema,
  emailTemplateVersionSchema,
  type EmailTemplateContent,
  type EmailTemplateDetail,
  type EmailTemplateListItem,
  type EmailTemplatePreview,
  type EmailTemplateTranslation,
  EmailTemplateScope,
  type EmailTemplateVersion,
} from "@trungpq15/lumora-core-web/features/emailTemplates/model/emailTemplateContracts"

type Target = { eventKey: string; scope: EmailTemplateScope }
type LanguageTarget = Target & { language: string }
const listTag = (scope: EmailTemplateScope) =>
  ({ type: ApiTag.EmailTemplates, id: `LIST-${scope}` }) as const
const detailTag = ({ eventKey, scope }: Target) =>
  ({ type: ApiTag.EmailTemplates, id: `${scope}-${eventKey}` }) as const
const versionsTag = ({ eventKey, scope, language }: LanguageTarget) =>
  ({
    type: ApiTag.EmailTemplates,
    id: `${scope}-${eventKey}-${language}-VERSIONS`,
  }) as const
const parseDetail = (response: unknown) =>
  emailTemplateDetailSchema.parse(response)
// Every change returns the fresh detail: store it and refresh the list.
const changed = (target: Target) => [detailTag(target), listTag(target.scope)]

export const emailTemplateApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listEmailTemplates: build.query<
      EmailTemplateListItem[],
      EmailTemplateScope
    >({
      query: (scope) =>
        getRequest(apiEndpoints.emailTemplates.list, { params: { scope } }),
      transformResponse: (response: unknown) =>
        emailTemplateListItemSchema.array().parse(response),
      providesTags: (_result, _error, scope) => [listTag(scope)],
    }),
    // 2026-11-28: the workspace's own templates, for email campaigns.
    createCustomEmailTemplate: build.mutation<EmailTemplateListItem, string>({
      query: (name) =>
        postRequest(apiEndpoints.emailTemplates.custom, { body: { name } }),
      transformResponse: (response: unknown) =>
        emailTemplateListItemSchema.parse(response),
      invalidatesTags: [
        listTag(EmailTemplateScope.Tenant),
        { type: ApiTag.EmailCampaigns, id: "TEMPLATES" },
      ],
    }),
    renameCustomEmailTemplate: build.mutation<
      EmailTemplateListItem,
      { eventKey: string; name: string }
    >({
      query: ({ eventKey, name }) =>
        putRequest(apiEndpoints.emailTemplates.rename(eventKey), {
          body: { name },
        }),
      transformResponse: (response: unknown) =>
        emailTemplateListItemSchema.parse(response),
      invalidatesTags: (_result, _error, { eventKey }) => [
        listTag(EmailTemplateScope.Tenant),
        detailTag({ eventKey, scope: EmailTemplateScope.Tenant }),
        { type: ApiTag.EmailCampaigns, id: "TEMPLATES" },
      ],
    }),
    translateEmailTemplate: build.mutation<
      EmailTemplateTranslation,
      Target & {
        sourceLanguage: string
        targetLanguages: string[]
        replace: boolean
      }
    >({
      query: ({ eventKey, scope, sourceLanguage, targetLanguages, replace }) =>
        postRequest(apiEndpoints.emailTemplates.translate(eventKey), {
          params: { scope },
          body: { sourceLanguage, targetLanguages, replace },
        }),
      transformResponse: (response: unknown) =>
        emailTemplateTranslationSchema.parse(response),
      invalidatesTags: (_result, _error, target) => changed(target),
    }),
    getEmailTemplate: build.query<EmailTemplateDetail, Target>({
      query: ({ eventKey, scope }) =>
        getRequest(apiEndpoints.emailTemplates.byKey(eventKey), {
          params: { scope },
        }),
      transformResponse: parseDetail,
      providesTags: (_result, _error, target) => [detailTag(target)],
    }),
    saveEmailTemplateDraft: build.mutation<
      EmailTemplateDetail,
      LanguageTarget & { content: EmailTemplateContent }
    >({
      query: ({ eventKey, scope, language, content }) =>
        putRequest(apiEndpoints.emailTemplates.draft(eventKey, language), {
          params: { scope },
          body: {
            subject: content.subject,
            preheader: content.preheader || null,
            body: content.body,
          },
        }),
      transformResponse: parseDetail,
      invalidatesTags: (_result, _error, target) => changed(target),
    }),
    discardEmailTemplateDraft: build.mutation<
      EmailTemplateDetail,
      LanguageTarget
    >({
      query: ({ eventKey, scope, language }) =>
        deleteRequest(apiEndpoints.emailTemplates.draft(eventKey, language), {
          params: { scope },
        }),
      transformResponse: parseDetail,
      invalidatesTags: (_result, _error, target) => changed(target),
    }),
    publishEmailTemplate: build.mutation<EmailTemplateDetail, LanguageTarget>({
      query: ({ eventKey, scope, language }) =>
        postRequest(apiEndpoints.emailTemplates.publish(eventKey, language), {
          params: { scope },
          body: {},
        }),
      transformResponse: parseDetail,
      invalidatesTags: (_result, _error, target) => [
        ...changed(target),
        versionsTag(target),
      ],
    }),
    removeEmailTemplateOverride: build.mutation<
      EmailTemplateDetail,
      LanguageTarget
    >({
      query: ({ eventKey, language }) =>
        deleteRequest(apiEndpoints.emailTemplates.override(eventKey, language)),
      transformResponse: parseDetail,
      invalidatesTags: (_result, _error, target) => [
        ...changed(target),
        versionsTag(target),
      ],
    }),
    listEmailTemplateVersions: build.query<
      EmailTemplateVersion[],
      LanguageTarget
    >({
      query: ({ eventKey, scope, language }) =>
        getRequest(apiEndpoints.emailTemplates.versions(eventKey, language), {
          params: { scope },
        }),
      transformResponse: (response: unknown) =>
        emailTemplateVersionSchema.array().parse(response),
      providesTags: (_result, _error, target) => [versionsTag(target)],
    }),
    restoreEmailTemplateVersion: build.mutation<
      EmailTemplateDetail,
      LanguageTarget & { version: number }
    >({
      query: ({ eventKey, scope, language, version }) =>
        postRequest(
          apiEndpoints.emailTemplates.restore(eventKey, language, version),
          { params: { scope }, body: {} }
        ),
      transformResponse: parseDetail,
      invalidatesTags: (_result, _error, target) => changed(target),
    }),
    previewEmailTemplate: build.mutation<
      EmailTemplatePreview,
      {
        eventKey: string
        language: string
        content: EmailTemplateContent
        sampleData: Record<string, string>
      }
    >({
      query: ({ eventKey, language, content, sampleData }) =>
        postRequest(apiEndpoints.emailTemplates.preview(eventKey), {
          body: {
            language,
            subject: content.subject,
            preheader: content.preheader || null,
            body: content.body,
            sampleData,
          },
        }),
      transformResponse: (response: unknown) =>
        emailTemplatePreviewSchema.parse(response),
    }),
    sendEmailTemplateTest: build.mutation<
      { sent: number },
      LanguageTarget & {
        content: EmailTemplateContent
        recipients: string[]
        sampleData: Record<string, string>
      }
    >({
      query: ({ eventKey, scope, language, content, recipients, sampleData }) =>
        postRequest(apiEndpoints.emailTemplates.test(eventKey), {
          params: { scope },
          body: {
            language,
            subject: content.subject,
            preheader: content.preheader || null,
            body: content.body,
            recipients,
            sampleData,
          },
        }),
    }),
  }),
})

export const {
  useListEmailTemplatesQuery,
  useGetEmailTemplateQuery,
  useCreateCustomEmailTemplateMutation,
  useTranslateEmailTemplateMutation,
  useRenameCustomEmailTemplateMutation,
  useSaveEmailTemplateDraftMutation,
  useDiscardEmailTemplateDraftMutation,
  usePublishEmailTemplateMutation,
  useRemoveEmailTemplateOverrideMutation,
  useListEmailTemplateVersionsQuery,
  useRestoreEmailTemplateVersionMutation,
  usePreviewEmailTemplateMutation,
  useSendEmailTemplateTestMutation,
} = emailTemplateApi
