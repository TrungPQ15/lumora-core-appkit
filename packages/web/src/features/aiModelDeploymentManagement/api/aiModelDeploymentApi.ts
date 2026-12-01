import {
  ApiTag,
  ApiTagId,
  baseApi,
} from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { runAiSdkQuery } from "@trungpq15/lumora-core-web/shared/api/aiSdkQuery"
import type {
  AiModelDeploymentDetails,
  AiModelDeploymentFilters,
  AiModelDeploymentId,
  CreateAiModelDeploymentRequest,
  UpdateAiModelDeploymentRequest,
} from "@trungpq15/lumora-ai-sdk"

export const aiModelDeploymentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listAiModelDeployments: build.query<
      AiModelDeploymentDetails[],
      AiModelDeploymentFilters
    >({
      queryFn: (filters, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.aiModelDeployments.list(filters)
        ),
      providesTags: [{ type: ApiTag.AiModelDeployments, id: ApiTagId.List }],
    }),
    getAiModelDeployment: build.query<
      AiModelDeploymentDetails,
      AiModelDeploymentId
    >({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.aiModelDeployments.getById(id)
        ),
      providesTags: (result) =>
        result ? [{ type: ApiTag.AiModelDeployments, id: result.id }] : [],
    }),
    createAiModelDeployment: build.mutation<
      AiModelDeploymentDetails,
      CreateAiModelDeploymentRequest
    >({
      queryFn: (body, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.aiModelDeployments.create(body)
        ),
      invalidatesTags: [{ type: ApiTag.AiModelDeployments, id: ApiTagId.List }],
    }),
    updateAiModelDeployment: build.mutation<
      AiModelDeploymentDetails,
      UpdateAiModelDeploymentRequest & { id: AiModelDeploymentId }
    >({
      queryFn: ({ id, ...body }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.aiModelDeployments.update(id, body)
        ),
      invalidatesTags: (_result, _error, request) => [
        { type: ApiTag.AiModelDeployments, id: ApiTagId.List },
        { type: ApiTag.AiModelDeployments, id: request.id },
      ],
    }),
    enableAiModelDeployment: build.mutation<
      AiModelDeploymentDetails,
      AiModelDeploymentId
    >({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.aiModelDeployments.enable(id)
        ),
      invalidatesTags: (_result, _error, id) => [
        { type: ApiTag.AiModelDeployments, id: ApiTagId.List },
        { type: ApiTag.AiModelDeployments, id },
      ],
    }),
    disableAiModelDeployment: build.mutation<
      AiModelDeploymentDetails,
      AiModelDeploymentId
    >({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.aiModelDeployments.disable(id)
        ),
      invalidatesTags: (_result, _error, id) => [
        { type: ApiTag.AiModelDeployments, id: ApiTagId.List },
        { type: ApiTag.AiModelDeployments, id },
      ],
    }),
    deleteAiModelDeployment: build.mutation<void, AiModelDeploymentId>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.aiModelDeployments.delete(id)
        ),
      invalidatesTags: (_result, _error, id) => [
        { type: ApiTag.AiModelDeployments, id: ApiTagId.List },
        { type: ApiTag.AiModelDeployments, id },
      ],
    }),
  }),
})

export const {
  useDeleteAiModelDeploymentMutation,
  useCreateAiModelDeploymentMutation,
  useDisableAiModelDeploymentMutation,
  useEnableAiModelDeploymentMutation,
  useGetAiModelDeploymentQuery,
  useListAiModelDeploymentsQuery,
  useUpdateAiModelDeploymentMutation,
} = aiModelDeploymentApi
