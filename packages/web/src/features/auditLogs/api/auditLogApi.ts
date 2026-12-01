import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import { getRequest } from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  auditLogPageSchema,
  auditLogQuerySchema,
  type AuditLogPage,
  type AuditLogQuery,
} from "../model/auditLogContracts"

export const auditLogApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listAuditLogs: build.query<AuditLogPage, AuditLogQuery>({
      query: (query) =>
        getRequest(apiEndpoints.auditLogs.list, {
          params: auditLogQuerySchema.parse(query),
        }),
      transformResponse: (response: unknown) =>
        auditLogPageSchema.parse(response),
      keepUnusedDataFor: 0,
    }),
  }),
})

export const { useListAuditLogsQuery } = auditLogApi
