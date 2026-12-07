import { z } from "zod"

export const deviceSessionSchema = z.object({
  id: z.uuid(),
  deviceName: z.string().min(1),
  isTrusted: z.boolean(),
  isCurrent: z.boolean(),
  canTrust: z.boolean(),
  createdAt: z.iso.datetime({ offset: true }),
  lastSeenAt: z.iso.datetime({ offset: true }),
  expiresAt: z.iso.datetime({ offset: true }),
})

export const deviceSessionsSchema = z.array(deviceSessionSchema)
export type DeviceSession = z.infer<typeof deviceSessionSchema>

/** The server's setting for trusted browsers (Auth:DeviceTrust), which the explanations mention. */
export const deviceTrustSettingsSchema = z.object({
  idleDays: z.number().int().positive(),
})
export type DeviceTrustSettings = z.infer<typeof deviceTrustSettingsSchema>
