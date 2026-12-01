import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import {
  queryWithContract,
  rejectInvalidRequest,
} from "@trungpq15/lumora-core-web/shared/api/contractQuery"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  getRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  agentFunctionMappingSchema,
  agentFunctionMappingsSchema,
  updateAgentFunctionMappingSchema,
  type AgentFunctionMapping,
  type AgentFunctionMappings,
  type UpdateAgentFunctionMappingRequest,
} from "../model/agentMappingContracts"

const mappingsTag = { type: ApiTag.Agents, id: "MAPPINGS" } as const

export const agentMappingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    agentFunctionMappings: build.query<AgentFunctionMappings, void>({
      queryFn: (_argument, _api, _extra, baseQuery) =>
        queryWithContract(
          baseQuery,
          getRequest(apiEndpoints.agents.mappings),
          agentFunctionMappingsSchema
        ),
      providesTags: [mappingsTag],
      keepUnusedDataFor: 0,
    }),
    updateAgentFunctionMapping: build.mutation<
      AgentFunctionMapping,
      UpdateAgentFunctionMappingRequest
    >({
      queryFn: (request, _api, _extra, baseQuery) =>
        updateAgentFunctionMappingSchema.safeParse(request).success
          ? queryWithContract(
              baseQuery,
              putRequest(apiEndpoints.agents.mapping(request.key), {
                body: {
                  agentId: request.agentId,
                  expectedVersion: request.expectedVersion,
                  modelDeploymentId: request.modelDeploymentId ?? null,
                },
              }),
              agentFunctionMappingSchema
            )
          : rejectInvalidRequest(),
      // The learner roadmap exposes whether speaking is available, so it must refresh with the mapping.
      invalidatesTags: [
        mappingsTag,
        { type: ApiTag.IntegratedStudy, id: "LEARNER" },
      ],
    }),
  }),
})

export const {
  useAgentFunctionMappingsQuery,
  useUpdateAgentFunctionMappingMutation,
} = agentMappingApi
