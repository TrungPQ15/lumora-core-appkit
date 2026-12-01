import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { runAiSdkQuery } from "@trungpq15/lumora-core-web/shared/api/aiSdkQuery"
import { AgentMessageFeedback } from "@trungpq15/lumora-ai-sdk"
import type {
  AgentChatModel,
  AgentFeedbackSummary,
  AgentRatedAnswer,
  EvaluationCaseRequest,
  EvaluationRun,
  EvaluationSuite,
} from "@trungpq15/lumora-ai-sdk"

const suitesTag = (agentId: string) =>
  ({ type: ApiTag.Agents, id: `EVAL-SUITES-${agentId}` }) as const
const runsTag = (suiteId: string) =>
  ({ type: ApiTag.Agents, id: `EVAL-RUNS-${suiteId}` }) as const
const feedbackTag = (agentId: string) =>
  ({ type: ApiTag.Agents, id: `FEEDBACK-${agentId}` }) as const

type SuiteArgs = Readonly<{ agentId: string; suiteId: string }>

/** Evaluation suites of an agent (Phase 8). */
export const agentEvaluationsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listEvaluationModels: build.query<AgentChatModel[], string>({
      queryFn: (agentId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.chat.listModels(agentId)
        ),
    }),
    listEvaluationSuites: build.query<EvaluationSuite[], string>({
      queryFn: (agentId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.listSuites(agentId)
        ),
      providesTags: (_result, _error, agentId) => [suitesTag(agentId)],
    }),
    createEvaluationSuite: build.mutation<
      EvaluationSuite,
      Readonly<{ agentId: string; name: string }>
    >({
      queryFn: ({ agentId, name }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.createSuite(agentId, { name })
        ),
      invalidatesTags: (_result, _error, { agentId }) => [suitesTag(agentId)],
    }),
    // Phase 17: rename a suite or change its pass score.
    updateEvaluationSuite: build.mutation<
      EvaluationSuite,
      SuiteArgs &
        Readonly<{
          name: string
          description: string | null
          passScore: number
        }>
    >({
      queryFn: (
        { agentId, suiteId, name, description, passScore },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.updateSuite(agentId, suiteId, {
            name,
            description,
            passScore,
          })
        ),
      invalidatesTags: (_result, _error, { agentId }) => [suitesTag(agentId)],
    }),
    // Phase 17: counts of rated answers (managers) and the caller's own not-helpful answers.
    getFeedbackSummary: build.query<AgentFeedbackSummary, string>({
      queryFn: (agentId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.feedbackSummary(agentId)
        ),
      providesTags: (_result, _error, agentId) => [feedbackTag(agentId)],
    }),
    listMyNotHelpfulAnswers: build.query<AgentRatedAnswer[], string>({
      queryFn: (agentId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.myRatedAnswers(
            agentId,
            AgentMessageFeedback.NotHelpful
          )
        ),
      providesTags: (_result, _error, agentId) => [feedbackTag(agentId)],
    }),
    saveEvaluationSchedule: build.mutation<
      EvaluationSuite,
      SuiteArgs &
        Readonly<{ cron: string | null; modelDeploymentIds: string[] }>
    >({
      queryFn: (
        { agentId, suiteId, cron, modelDeploymentIds },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.saveSchedule(agentId, suiteId, {
            cron,
            modelDeploymentIds,
          })
        ),
      invalidatesTags: (_result, _error, { agentId }) => [suitesTag(agentId)],
    }),
    archiveEvaluationSuite: build.mutation<void, SuiteArgs>({
      queryFn: ({ agentId, suiteId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.archiveSuite(agentId, suiteId)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [suitesTag(agentId)],
    }),
    addEvaluationCase: build.mutation<
      EvaluationSuite,
      SuiteArgs & Readonly<{ body: EvaluationCaseRequest }>
    >({
      queryFn: ({ agentId, suiteId, body }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.addCase(agentId, suiteId, body)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [suitesTag(agentId)],
    }),
    deleteEvaluationCase: build.mutation<
      EvaluationSuite,
      SuiteArgs & Readonly<{ caseId: string }>
    >({
      queryFn: ({ agentId, suiteId, caseId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.deleteCase(agentId, suiteId, caseId)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [suitesTag(agentId)],
    }),
    promoteEvaluationRun: build.mutation<
      EvaluationSuite,
      SuiteArgs & Readonly<{ runId: string }>
    >({
      queryFn: ({ agentId, suiteId, runId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.promoteRun(agentId, suiteId, runId)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [suitesTag(agentId)],
    }),
    listEvaluationRuns: build.query<EvaluationRun[], SuiteArgs>({
      queryFn: ({ agentId, suiteId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.listRuns(agentId, suiteId)
        ),
      providesTags: (_result, _error, { suiteId }) => [runsTag(suiteId)],
    }),
    startEvaluationRun: build.mutation<
      EvaluationRun,
      SuiteArgs & Readonly<{ modelDeploymentIds: string[]; caseIds?: string[] }>
    >({
      queryFn: (
        { agentId, suiteId, modelDeploymentIds, caseIds },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.startRun(
            agentId,
            suiteId,
            caseIds?.length
              ? { modelDeploymentIds, caseIds }
              : { modelDeploymentIds }
          )
        ),
      invalidatesTags: (_result, _error, { suiteId }) => [runsTag(suiteId)],
    }),
    getEvaluationRun: build.query<
      EvaluationRun,
      Readonly<{ agentId: string; runId: string }>
    >({
      queryFn: ({ agentId, runId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.evaluations.getRun(agentId, runId)
        ),
    }),
  }),
})

export const {
  useListEvaluationModelsQuery,
  useListEvaluationSuitesQuery,
  useCreateEvaluationSuiteMutation,
  useArchiveEvaluationSuiteMutation,
  useSaveEvaluationScheduleMutation,
  useAddEvaluationCaseMutation,
  useDeleteEvaluationCaseMutation,
  usePromoteEvaluationRunMutation,
  useListEvaluationRunsQuery,
  useStartEvaluationRunMutation,
  useGetEvaluationRunQuery,
  useUpdateEvaluationSuiteMutation,
  useGetFeedbackSummaryQuery,
  useListMyNotHelpfulAnswersQuery,
} = agentEvaluationsApi
