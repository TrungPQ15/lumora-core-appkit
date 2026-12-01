import { z } from "zod"

/** Deletion and retention (2026-11-26): what the API sends for Settings → Retention and the trash. */
export enum DeletableScope {
  Tenant = "Tenant",
  Platform = "Platform",
}

export enum PurgeStatus {
  Queued = "Queued",
  Running = "Running",
  Done = "Done",
  Failed = "Failed",
}

/** Retention 0: kept in the trash until someone deletes it. */
export const maxRetentionDays = 3650

const dateTimeSchema = z.string().min(1)

export const retentionKindSchema = z.object({
  kind: z.string().min(1),
  name: z.string(),
  scope: z.enum(DeletableScope),
  days: z.number().int().min(0).max(maxRetentionDays),
  defaultDays: z.number().int().min(0),
  inTrash: z.boolean(),
  confirmByName: z.boolean(),
  trashCount: z.number().int().min(0),
  canManage: z.boolean(),
  updatedAt: dateTimeSchema.nullable(),
})

export const retentionSchema = z.object({ kinds: retentionKindSchema.array() })

export const trashItemSchema = z.object({
  kind: z.string().min(1),
  id: z.string().min(1),
  name: z.string(),
  deletedAt: dateTimeSchema,
  deletedByUserId: z.string().nullable(),
  deletedByName: z.string().nullable(),
  deletesAt: dateTimeSchema.nullable(),
  confirmByName: z.boolean(),
})

export const trashPageSchema = z.object({
  items: trashItemSchema.array(),
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1),
  total: z.number().int().min(0),
})

/** One page of the trash, newest first; `search` matches part of the name, any case. */
export type TrashQuery = Readonly<{
  kind?: string
  search?: string
  page: number
  pageSize: number
}>

export const deletionImpactSchema = z.object({
  key: z.string().min(1),
  count: z.number().int().min(0),
})

export const deletionPreviewSchema = z.object({
  kind: z.string().min(1),
  id: z.string().min(1),
  name: z.string(),
  impacts: deletionImpactSchema.array(),
  blocker: z.string().nullable(),
  inTrash: z.boolean(),
  confirmByName: z.boolean(),
})

export const purgeSchema = z.object({
  requestId: z.string().min(1),
  kind: z.string().min(1),
  targetId: z.string().min(1),
  name: z.string(),
  status: z.enum(PurgeStatus),
  requestedAt: dateTimeSchema,
  completedAt: dateTimeSchema.nullable(),
  error: z.string().nullable(),
})

export type RetentionKind = z.infer<typeof retentionKindSchema>
export type Retention = z.infer<typeof retentionSchema>
export type TrashItem = z.infer<typeof trashItemSchema>
export type TrashPage = z.infer<typeof trashPageSchema>
export type DeletionImpact = z.infer<typeof deletionImpactSchema>
export type DeletionPreview = z.infer<typeof deletionPreviewSchema>
export type Purge = z.infer<typeof purgeSchema>

/** A deletable object, as the pages that delete it name it. */
export type DeletableTarget = Readonly<{
  kind: string
  id: string
  name: string
}>
