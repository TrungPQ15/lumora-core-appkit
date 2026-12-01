import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import { getRequest } from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  systemStatusResponseSchema,
  type SystemStatusResponse,
} from "@trungpq15/lumora-core-web/features/system/model/systemContracts"

export const systemApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSystemStatus: build.query<SystemStatusResponse, void>({
      query: () => getRequest(apiEndpoints.system.status),
      transformResponse: (response: unknown) =>
        systemStatusResponseSchema.parse(response),
      keepUnusedDataFor: 60 * 60,
    }),
  }),
})

export const getSystemStatus = systemApi.endpoints.getSystemStatus.initiate
export const { useGetSystemStatusQuery } = systemApi
