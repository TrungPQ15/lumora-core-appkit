import { z } from "zod"
import type { AuditRecord } from "./auditLog"

const base = {
  id: z.uuid(),
  createdAt: z.iso.datetime({ offset: true }),
  userId: z.uuid().nullable(),
  actorName: z.string().nullable(),
  actorEmail: z.string().nullable(),
  correlationId: z.string().nullable(),
}
const paymentStatus = z.enum(["Pending", "Succeeded", "Failed"])
const recordSchema: z.ZodType<AuditRecord> = z.discriminatedUnion("source", [
  z.object({
    ...base,
    source: z.literal("system"),
    tenantId: z.uuid(),
    action: z.string(),
    entityType: z.string(),
    entityId: z.uuid().nullable(),
    outcome: z.enum(["Succeeded", "Failed", "Denied"]),
    ipAddress: z.string().nullable(),
    userAgent: z.string().nullable(),
    metadata: z.record(z.string(), z.unknown()).nullable(),
    // The audited object's name (2026-12-07); older APIs omit it.
    entityName: z.string().max(120).nullish(),
  }),
  z.object({
    ...base,
    source: z.literal("payment"),
    userId: z.uuid(),
    paymentId: z.uuid(),
    idempotencyKey: z.string().nullable(),
    // A string, not an enum: a new action on the server (such as ManualGrant) must not break the whole page.
    action: z.string(),
    fromStatus: paymentStatus.nullable(),
    toStatus: paymentStatus.nullable(),
    message: z.string().nullable(),
  }),
])

export const auditLogQuerySchema = z
  .object({
    page: z.number().int().min(1).max(100_000),
    pageSize: z.number().int().min(1).max(100),
    search: z.string().max(200).optional(),
    source: z.enum(["all", "system", "payment"]),
    outcome: z.enum(["all", "Succeeded", "Failed", "Denied", "Pending"]),
    dateFrom: z.iso.date().optional(),
    dateTo: z.iso.date().optional(),
  })
  .refine(
    (query) =>
      !query.dateFrom || !query.dateTo || query.dateFrom <= query.dateTo
  )

export const auditLogPageSchema = z.object({
  items: z.array(recordSchema),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  totalCount: z.number().int().nonnegative(),
  summary: z.object({
    total: z.number().int().nonnegative(),
    system: z.number().int().nonnegative(),
    payment: z.number().int().nonnegative(),
    exceptions: z.number().int().nonnegative(),
  }),
})

export type AuditLogQuery = z.infer<typeof auditLogQuerySchema>
export type AuditLogPage = z.infer<typeof auditLogPageSchema>
