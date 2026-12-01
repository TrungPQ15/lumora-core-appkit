import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import {
  queryWithContract,
  queryWithoutBody,
} from "@trungpq15/lumora-core-web/shared/api/contractQuery"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  deletionPreviewSchema,
  purgeSchema,
  retentionKindSchema,
  retentionSchema,
  trashPageSchema,
  type DeletableTarget,
  type DeletionPreview,
  type Purge,
  type Retention,
  type RetentionKind,
  type TrashPage,
  type TrashQuery,
} from "../model/dataLifecycleContracts"

const paths = apiEndpoints.dataLifecycle
const retentionTag = { type: ApiTag.DataLifecycle, id: "RETENTION" } as const
const trashTag = { type: ApiTag.DataLifecycle, id: "TRASH" } as const
const purgesTag = { type: ApiTag.DataLifecycle, id: "PURGES" } as const

/** Settings → Retention: days per kind, the trash, permanent deletions (2026-11-26). */
export const dataLifecycleApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    retention: build.query<Retention, void>({
      queryFn: (_argument, _api, _extra, baseQuery) =>
        queryWithContract(
          baseQuery,
          getRequest(paths.retention),
          retentionSchema
        ),
      providesTags: [retentionTag],
    }),
    updateRetention: build.mutation<
      RetentionKind,
      Readonly<{ kind: string; days: number }>
    >({
      queryFn: ({ kind, days }, _api, _extra, baseQuery) =>
        queryWithContract(
          baseQuery,
          putRequest(paths.retentionKind(kind), { body: { days } }),
          retentionKindSchema
        ),
      invalidatesTags: [retentionTag, trashTag],
    }),
    trash: build.query<TrashPage, TrashQuery>({
      queryFn: ({ kind, search, page, pageSize }, _api, _extra, baseQuery) =>
        queryWithContract(
          baseQuery,
          getRequest(paths.trash, {
            params: { kind, search: search || undefined, page, pageSize },
          }),
          trashPageSchema
        ),
      providesTags: [trashTag],
    }),
    purges: build.query<Purge[], void>({
      queryFn: (_argument, _api, _extra, baseQuery) =>
        queryWithContract(
          baseQuery,
          getRequest(paths.purges),
          purgeSchema.array()
        ),
      providesTags: [purgesTag],
    }),
    deletionPreview: build.query<
      DeletionPreview,
      Readonly<{ kind: string; id: string }>
    >({
      queryFn: ({ kind, id }, _api, _extra, baseQuery) =>
        queryWithContract(
          baseQuery,
          getRequest(paths.preview(kind, id)),
          deletionPreviewSchema
        ),
      keepUnusedDataFor: 0,
    }),
    moveToTrash: build.mutation<null, DeletableTarget>({
      queryFn: ({ kind, id }, _api, _extra, baseQuery) =>
        queryWithoutBody(baseQuery, postRequest(paths.moveToTrash(kind, id))),
      // Lists of the deleted kind (users, tenants, AI models, content) refresh through their own tags as well.
      invalidatesTags: [
        retentionTag,
        trashTag,
        ApiTag.Users,
        ApiTag.AiModelDeployments,
        ApiTag.Agents,
        ApiTag.Ontology,
      ],
    }),
    restoreFromTrash: build.mutation<null, DeletableTarget>({
      queryFn: ({ kind, id }, _api, _extra, baseQuery) =>
        queryWithoutBody(baseQuery, postRequest(paths.restore(kind, id))),
      invalidatesTags: [
        retentionTag,
        trashTag,
        ApiTag.Users,
        ApiTag.AiModelDeployments,
        ApiTag.Agents,
        ApiTag.Ontology,
      ],
    }),
    purgeFromTrash: build.mutation<
      Purge,
      DeletableTarget & Readonly<{ confirmName: string | null }>
    >({
      queryFn: ({ kind, id, confirmName }, _api, _extra, baseQuery) =>
        queryWithContract(
          baseQuery,
          postRequest(paths.purge(kind, id), { body: { confirmName } }),
          purgeSchema
        ),
      invalidatesTags: [retentionTag, trashTag, purgesTag],
    }),
  }),
})

export const {
  useRetentionQuery,
  useUpdateRetentionMutation,
  useTrashQuery,
  usePurgesQuery,
  useDeletionPreviewQuery,
  useMoveToTrashMutation,
  useRestoreFromTrashMutation,
  usePurgeFromTrashMutation,
} = dataLifecycleApi
