import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  legalAdminSchema,
  legalDocumentSchema,
  legalSlugs,
  legalVersionSchema,
  pendingLegalDocumentSchema,
  type LegalAdmin,
  type LegalDocument,
  type LegalDocumentKind,
  type LegalVersion,
  type PendingLegalDocument,
} from "@trungpq15/lumora-core-web/features/legal/model/legalContracts"

const adminTag = (kind: LegalDocumentKind) =>
  ({ type: ApiTag.Legal, id: `ADMIN-${kind}` }) as const
const publicTag = (kind: LegalDocumentKind) =>
  ({ type: ApiTag.Legal, id: `PUBLIC-${kind}` }) as const
const pendingTag = { type: ApiTag.Legal, id: "PENDING" } as const
const parseAdmin = (response: unknown) => legalAdminSchema.parse(response)

export const legalApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getLegalDocument: build.query<
      LegalDocument,
      { kind: LegalDocumentKind; language: string; version?: number }
    >({
      query: ({ kind, language, version }) =>
        getRequest(apiEndpoints.legal.document(legalSlugs[kind]), {
          params: { language, version },
        }),
      transformResponse: (response: unknown) =>
        legalDocumentSchema.parse(response),
      providesTags: (_result, _error, { kind }) => [publicTag(kind)],
    }),
    pendingLegalDocuments: build.query<PendingLegalDocument[], string>({
      query: (language) =>
        getRequest(apiEndpoints.legal.pending, { params: { language } }),
      transformResponse: (response: unknown) =>
        pendingLegalDocumentSchema.array().parse(response),
      providesTags: [pendingTag],
    }),
    acceptLegalDocuments: build.mutation<void, LegalDocumentKind[]>({
      query: (kinds) =>
        postRequest(apiEndpoints.legal.accept, { body: { kinds } }),
      invalidatesTags: [pendingTag],
    }),
    getLegalAdmin: build.query<LegalAdmin, LegalDocumentKind>({
      query: (kind) => getRequest(apiEndpoints.legal.admin(legalSlugs[kind])),
      transformResponse: parseAdmin,
      providesTags: (_result, _error, kind) => [adminTag(kind)],
    }),
    saveLegalDraft: build.mutation<
      LegalAdmin,
      { kind: LegalDocumentKind; language: string; title: string; body: string }
    >({
      query: ({ kind, language, title, body }) =>
        putRequest(apiEndpoints.legal.draft(legalSlugs[kind], language), {
          body: { title, body },
        }),
      transformResponse: parseAdmin,
      invalidatesTags: (_result, _error, { kind }) => [adminTag(kind)],
    }),
    discardLegalDraft: build.mutation<
      LegalAdmin,
      { kind: LegalDocumentKind; language: string }
    >({
      query: ({ kind, language }) =>
        deleteRequest(apiEndpoints.legal.draft(legalSlugs[kind], language)),
      transformResponse: parseAdmin,
      invalidatesTags: (_result, _error, { kind }) => [adminTag(kind)],
    }),
    publishLegalDocument: build.mutation<
      LegalAdmin,
      {
        kind: LegalDocumentKind
        note: string | null
        requiresAcceptance: boolean
      }
    >({
      query: ({ kind, note, requiresAcceptance }) =>
        postRequest(apiEndpoints.legal.publish(legalSlugs[kind]), {
          body: { note, requiresAcceptance },
        }),
      transformResponse: parseAdmin,
      invalidatesTags: (_result, _error, { kind }) => [
        adminTag(kind),
        publicTag(kind),
        { type: ApiTag.Legal, id: `VERSIONS-${kind}` },
        pendingTag,
      ],
    }),
    listLegalVersions: build.query<LegalVersion[], LegalDocumentKind>({
      query: (kind) =>
        getRequest(apiEndpoints.legal.versions(legalSlugs[kind])),
      transformResponse: (response: unknown) =>
        legalVersionSchema.array().parse(response),
      providesTags: (_result, _error, kind) => [
        { type: ApiTag.Legal, id: `VERSIONS-${kind}` },
      ],
    }),
  }),
})

export const {
  useGetLegalDocumentQuery,
  usePendingLegalDocumentsQuery,
  useAcceptLegalDocumentsMutation,
  useGetLegalAdminQuery,
  useSaveLegalDraftMutation,
  useDiscardLegalDraftMutation,
  usePublishLegalDocumentMutation,
  useListLegalVersionsQuery,
} = legalApi
