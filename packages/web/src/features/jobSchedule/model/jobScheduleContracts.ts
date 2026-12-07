import { z } from "zod"
import { pagedResultSchema } from "@trungpq15/lumora-core-web/shared/api/paginationContracts"

export enum JobRunStatus {
  Running = "Running",
  Succeeded = "Succeeded",
  Failed = "Failed",
  Interrupted = "Interrupted",
}

export enum JobRunTrigger {
  Schedule = "Schedule",
  RunNow = "RunNow",
}

export enum JobScheduleChangeKind {
  Assigned = "Assigned",
  ScheduleChanged = "ScheduleChanged",
  TurnedOn = "TurnedOn",
  TurnedOff = "TurnedOff",
  MaxDurationChanged = "MaxDurationChanged",
  Unassigned = "Unassigned",
  TimeZoneChanged = "TimeZoneChanged",
}

/** The result filter of the run history: a status, or Overtime. */
export enum JobRunResultFilter {
  Running = "Running",
  Succeeded = "Succeeded",
  Failed = "Failed",
  Interrupted = "Interrupted",
  Overtime = "Overtime",
}

/** Server limits, mirrored so the form stops bad values before saving. */
export const jobLimits = {
  minIntervalMinutes: 5,
  minMaxDuration: 5,
  maxMaxDuration: 720,
  cron: 100,
} as const

/** Appended to the cron of an "Assigned" change when the job was assigned off. */
export const assignedOffSuffix = ";off"

export const jobPersonSchema = z.object({
  userId: z.string(),
  name: z.string(),
  email: z.string(),
  avatarUrl: z.string().nullable().optional(),
})
export type JobPerson = z.infer<typeof jobPersonSchema>

export const jobRunSchema = z.object({
  id: z.string(),
  jobKey: z.string(),
  trigger: z.enum(JobRunTrigger),
  triggeredBy: jobPersonSchema.nullable(),
  status: z.enum(JobRunStatus),
  isOvertime: z.boolean(),
  startedAt: z.string(),
  finishedAt: z.string().nullable(),
  durationMs: z.number().nullable(),
  maxDurationMinutes: z.number(),
  output: z.string().nullable(),
  errorType: z.string().nullable(),
  /** What the run reports as a code (JobOutputs on the server), worded by the web; null for free text. */
  outputKind: z.string().nullish(),
  outputCount: z.number().int().nullish(),
})
export type JobRun = z.infer<typeof jobRunSchema>

export const jobSchema = z.object({
  key: z.string(),
  name: z.string(),
  description: z.string(),
  featureKey: z.string(),
  featureName: z.string(),
  cron: z.string(),
  isEnabled: z.boolean(),
  maxDurationMinutes: z.number().nullable(),
  defaultMaxDurationMinutes: z.number(),
  defaultCron: z.string(),
  nextRunAt: z.string().nullable(),
  runNowPending: z.boolean(),
  currentRun: jobRunSchema.nullable(),
  lastRunAt: z.string().nullable(),
  lastRunStatus: z.enum(JobRunStatus).nullable(),
  updatedAt: z.string(),
  updatedBy: jobPersonSchema.nullable(),
  /** The settings the description mentions (for example days), from the server's configuration. */
  descriptionValues: z.record(z.string(), z.string()).nullish(),
})
export type Job = z.infer<typeof jobSchema>

export const jobListSchema = z.object({
  timeZone: z.string(),
  jobs: z.array(jobSchema),
  unassignedCount: z.number(),
})
export type JobList = z.infer<typeof jobListSchema>

export const jobDetailSchema = z.object({
  job: jobSchema,
  recentRuns: z.array(jobRunSchema),
})
export type JobDetail = z.infer<typeof jobDetailSchema>

export const jobDefinitionSchema = z.object({
  key: z.string(),
  name: z.string(),
  description: z.string(),
  defaultCron: z.string(),
  defaultMaxDurationMinutes: z.number(),
  isAssigned: z.boolean(),
  descriptionValues: z.record(z.string(), z.string()).nullish(),
})
export type JobDefinition = z.infer<typeof jobDefinitionSchema>

export const jobFeatureSchema = z.object({
  key: z.string(),
  name: z.string(),
  jobs: z.array(jobDefinitionSchema),
})
export type JobFeature = z.infer<typeof jobFeatureSchema>

export const jobSchedulePreviewSchema = z.object({
  cron: z.string(),
  isValid: z.boolean(),
  error: z.string().nullable(),
  nextRuns: z.array(z.string()),
  /** What is wrong (CRON_*), worded by the web; `error` is the server's English text. */
  errorCode: z.string().nullish(),
  errorValues: z.record(z.string(), z.string()).nullish(),
})
export type JobSchedulePreview = z.infer<typeof jobSchedulePreviewSchema>

export const jobSettingsSchema = z.object({
  timeZone: z.string(),
  updatedAt: z.string().nullable(),
  updatedBy: jobPersonSchema.nullable(),
})
export type JobSettings = z.infer<typeof jobSettingsSchema>

export const jobRunHistorySchema = z.object({
  id: z.string(),
  jobKey: z.string(),
  jobName: z.string(),
  featureKey: z.string(),
  featureName: z.string(),
  trigger: z.enum(JobRunTrigger),
  triggeredBy: jobPersonSchema.nullable(),
  status: z.enum(JobRunStatus),
  isOvertime: z.boolean(),
  startedAt: z.string(),
  finishedAt: z.string().nullable(),
  durationMs: z.number().nullable(),
  output: z.string().nullable(),
  errorType: z.string().nullable(),
  /** What the run reports as a code (JobOutputs on the server), worded by the web; null for free text. */
  outputKind: z.string().nullish(),
  outputCount: z.number().int().nullish(),
})
export type JobRunHistory = z.infer<typeof jobRunHistorySchema>
export const jobRunHistoryPageSchema = pagedResultSchema(jobRunHistorySchema)
export type JobRunHistoryPage = z.infer<typeof jobRunHistoryPageSchema>

export const jobChangeHistorySchema = z.object({
  id: z.string(),
  changedAt: z.string(),
  changedBy: jobPersonSchema.nullable(),
  jobKey: z.string().nullable(),
  jobName: z.string().nullable(),
  featureKey: z.string().nullable(),
  featureName: z.string().nullable(),
  kind: z.enum(JobScheduleChangeKind),
  before: z.string().nullable(),
  after: z.string().nullable(),
})
export type JobChangeHistory = z.infer<typeof jobChangeHistorySchema>
export const jobChangeHistoryPageSchema = pagedResultSchema(
  jobChangeHistorySchema
)
export type JobChangeHistoryPage = z.infer<typeof jobChangeHistoryPageSchema>

export const jobHistoryCountsSchema = z.object({
  runs: z.number(),
  changes: z.number(),
})
export type JobHistoryCounts = z.infer<typeof jobHistoryCountsSchema>

export type SaveJobScheduleRequest = Readonly<{
  cron: string
  isEnabled: boolean
  maxDurationMinutes: number | null
}>
export type AssignJobRequest = SaveJobScheduleRequest &
  Readonly<{ jobKey: string }>

/** History filters; `from` is inclusive and `to` exclusive (ISO instants). */
export type JobHistoryFilters = Readonly<{
  search?: string
  /** Limits to these jobs (the jobs whose names, as the reader sees them, match the search). */
  jobKeys?: readonly string[]
  featureKey?: string
  jobKey?: string
  result?: JobRunResultFilter
  trigger?: JobRunTrigger
  kind?: JobScheduleChangeKind
  from?: string
  to?: string
}>
