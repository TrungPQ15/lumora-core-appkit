import { z } from "zod"

export const maintenanceStatusResponseSchema = z.object({
  enabled: z.boolean(),
  message: z.string().nullable().optional(),
  startedAt: z.iso.datetime({ offset: true }).nullable().optional(),
  estimatedEndAt: z.iso.datetime({ offset: true }).nullable().optional(),
})

export const systemStatusResponseSchema = z.object({
  maintenance: maintenanceStatusResponseSchema,
})

export type MaintenanceStatusResponse = z.infer<
  typeof maintenanceStatusResponseSchema
>
export type SystemStatusResponse = z.infer<typeof systemStatusResponseSchema>
