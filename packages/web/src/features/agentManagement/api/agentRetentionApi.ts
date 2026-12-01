import type { AgentRetentionSettings } from "@trungpq15/lumora-ai-sdk"
import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { runAiSdkQuery } from "@trungpq15/lumora-core-web/shared/api/aiSdkQuery"

const retentionTag = { type: ApiTag.Agents, id: "RETENTION" } as const

// Phase 14: the tenant's retention period for archived agents' files, edited in Settings.
export const agentRetentionApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    agentRetentionSettings: build.query<AgentRetentionSettings, void>({
      queryFn: (_argument, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.getRetentionSettings()
        ),
      providesTags: [retentionTag],
    }),
    updateAgentRetentionSettings: build.mutation<
      AgentRetentionSettings,
      number
    >({
      queryFn: (days, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.updateRetentionSettings(days)
        ),
      invalidatesTags: [retentionTag],
    }),
  }),
})

export const {
  useAgentRetentionSettingsQuery,
  useUpdateAgentRetentionSettingsMutation,
} = agentRetentionApi
