import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import { getRequest } from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  statisticsSchema,
  type StatisticsPeriod,
  type WorkspaceStatistics,
} from "@trungpq15/lumora-core-web/features/statistics/model/statisticsContracts"

export const statisticsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getStatistics: build.query<WorkspaceStatistics, StatisticsPeriod>({
      query: (days) =>
        getRequest(apiEndpoints.statistics, {
          // Days start at the reader's midnight: getTimezoneOffset() is minutes behind UTC, so it is negated.
          params: { days, offsetMinutes: -new Date().getTimezoneOffset() },
        }),
      transformResponse: (response: unknown) =>
        statisticsSchema.parse(response),
      keepUnusedDataFor: 60,
    }),
  }),
})

export const { useGetStatisticsQuery } = statisticsApi
