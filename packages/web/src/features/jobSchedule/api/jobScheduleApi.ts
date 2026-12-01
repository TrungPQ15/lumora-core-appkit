import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  jobChangeHistoryPageSchema,
  jobDetailSchema,
  jobFeatureSchema,
  jobHistoryCountsSchema,
  jobListSchema,
  jobRunHistoryPageSchema,
  jobSchedulePreviewSchema,
  jobSchema,
  jobSettingsSchema,
  type AssignJobRequest,
  type Job,
  type JobChangeHistoryPage,
  type JobDetail,
  type JobFeature,
  type JobHistoryCounts,
  type JobHistoryFilters,
  type JobList,
  type JobRunHistoryPage,
  type JobSchedulePreview,
  type JobSettings,
  type SaveJobScheduleRequest,
} from "@trungpq15/lumora-core-web/features/jobSchedule/model/jobScheduleContracts"

const listTag = { type: ApiTag.JobSchedule, id: "LIST" } as const
const historyTag = { type: ApiTag.JobSchedule, id: "HISTORY" } as const
const settingsTag = { type: ApiTag.JobSchedule, id: "SETTINGS" } as const
const jobTag = (key: string) =>
  ({ type: ApiTag.JobSchedule, id: `JOB:${key}` }) as const

type Paging = Readonly<{ page: number; pageSize: number }>

function historyParams(filters: JobHistoryFilters) {
  return {
    search: filters.search || undefined,
    jobKeys: filters.jobKeys?.length ? filters.jobKeys.join(",") : undefined,
    featureKey: filters.featureKey || undefined,
    jobKey: filters.jobKey || undefined,
    result: filters.result,
    trigger: filters.trigger,
    kind: filters.kind,
    from: filters.from,
    to: filters.to,
  }
}

const csv = (response: Response) => response.text()

export const jobScheduleApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listJobs: build.query<JobList, void>({
      query: () => getRequest(apiEndpoints.jobSchedule.list),
      transformResponse: (response: unknown) => jobListSchema.parse(response),
      providesTags: [listTag],
    }),
    getJob: build.query<JobDetail, string>({
      query: (jobKey) => getRequest(apiEndpoints.jobSchedule.job(jobKey)),
      transformResponse: (response: unknown) => jobDetailSchema.parse(response),
      providesTags: (_result, _error, jobKey) => [jobTag(jobKey)],
    }),
    getJobCatalog: build.query<JobFeature[], void>({
      query: () => getRequest(apiEndpoints.jobSchedule.catalog),
      transformResponse: (response: unknown) =>
        jobFeatureSchema.array().parse(response),
      providesTags: [listTag],
    }),
    previewJobSchedule: build.query<JobSchedulePreview, string>({
      query: (cron) =>
        postRequest(apiEndpoints.jobSchedule.preview, { body: { cron } }),
      transformResponse: (response: unknown) =>
        jobSchedulePreviewSchema.parse(response),
      // The next runs move with the clock and the time zone.
      keepUnusedDataFor: 30,
      providesTags: [settingsTag],
    }),
    assignJob: build.mutation<Job, AssignJobRequest>({
      query: (body) => postRequest(apiEndpoints.jobSchedule.list, { body }),
      transformResponse: (response: unknown) => jobSchema.parse(response),
      invalidatesTags: [listTag, historyTag],
    }),
    updateJobSchedule: build.mutation<
      Job,
      SaveJobScheduleRequest & Readonly<{ jobKey: string }>
    >({
      query: ({ jobKey, ...body }) =>
        putRequest(apiEndpoints.jobSchedule.job(jobKey), { body }),
      transformResponse: (response: unknown) => jobSchema.parse(response),
      invalidatesTags: (_result, _error, { jobKey }) => [
        listTag,
        historyTag,
        jobTag(jobKey),
      ],
    }),
    runJobNow: build.mutation<Job, string>({
      query: (jobKey) =>
        postRequest(apiEndpoints.jobSchedule.run(jobKey), { body: {} }),
      transformResponse: (response: unknown) => jobSchema.parse(response),
      invalidatesTags: (_result, _error, jobKey) => [
        listTag,
        historyTag,
        jobTag(jobKey),
      ],
    }),
    unassignJob: build.mutation<void, string>({
      query: (jobKey) => deleteRequest(apiEndpoints.jobSchedule.job(jobKey)),
      invalidatesTags: (_result, _error, jobKey) => [
        listTag,
        historyTag,
        jobTag(jobKey),
      ],
    }),
    getJobSettings: build.query<JobSettings, void>({
      query: () => getRequest(apiEndpoints.jobSchedule.settings),
      transformResponse: (response: unknown) =>
        jobSettingsSchema.parse(response),
      providesTags: [settingsTag],
    }),
    updateJobSettings: build.mutation<JobSettings, string>({
      query: (timeZone) =>
        putRequest(apiEndpoints.jobSchedule.settings, { body: { timeZone } }),
      transformResponse: (response: unknown) =>
        jobSettingsSchema.parse(response),
      invalidatesTags: [settingsTag, listTag, historyTag],
    }),
    listJobRuns: build.query<JobRunHistoryPage, JobHistoryFilters & Paging>({
      query: ({ page, pageSize, ...filters }) =>
        getRequest(apiEndpoints.jobSchedule.runs, {
          params: { ...historyParams(filters), page, pageSize },
        }),
      transformResponse: (response: unknown) =>
        jobRunHistoryPageSchema.parse(response),
      providesTags: [historyTag],
    }),
    listJobChanges: build.query<
      JobChangeHistoryPage,
      JobHistoryFilters & Paging
    >({
      query: ({ page, pageSize, ...filters }) =>
        getRequest(apiEndpoints.jobSchedule.changes, {
          params: { ...historyParams(filters), page, pageSize },
        }),
      transformResponse: (response: unknown) =>
        jobChangeHistoryPageSchema.parse(response),
      providesTags: [historyTag],
    }),
    getJobHistoryCounts: build.query<JobHistoryCounts, JobHistoryFilters>({
      query: (filters) =>
        getRequest(apiEndpoints.jobSchedule.historyCounts, {
          params: historyParams(filters),
        }),
      transformResponse: (response: unknown) =>
        jobHistoryCountsSchema.parse(response),
      providesTags: [historyTag],
    }),
    exportJobRuns: build.mutation<string, JobHistoryFilters>({
      query: (filters) => ({
        ...getRequest(apiEndpoints.jobSchedule.runsExport, {
          params: historyParams(filters),
        }),
        responseHandler: csv,
      }),
    }),
    exportJobChanges: build.mutation<string, JobHistoryFilters>({
      query: (filters) => ({
        ...getRequest(apiEndpoints.jobSchedule.changesExport, {
          params: historyParams(filters),
        }),
        responseHandler: csv,
      }),
    }),
  }),
})

export const {
  useListJobsQuery,
  useGetJobQuery,
  useGetJobCatalogQuery,
  usePreviewJobScheduleQuery,
  useAssignJobMutation,
  useUpdateJobScheduleMutation,
  useRunJobNowMutation,
  useUnassignJobMutation,
  useGetJobSettingsQuery,
  useUpdateJobSettingsMutation,
  useListJobRunsQuery,
  useListJobChangesQuery,
  useGetJobHistoryCountsQuery,
  useExportJobRunsMutation,
  useExportJobChangesMutation,
} = jobScheduleApi
