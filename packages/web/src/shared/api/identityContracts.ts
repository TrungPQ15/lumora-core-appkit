import { z } from "zod"
import type {
  IdentityProfile,
  IdentityUser,
} from "@trungpq15/lumora-identity-sdk"

export const userResponseSchema = z.object({
  email: z.email(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  id: z.uuid(),
  avatarUrl: z.string().nullable().optional(),
})

export const profileResponseSchema = z.object({
  email: z.email(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  id: z.uuid(),
  roles: z.array(z.string()),
  permissions: z.array(z.string()),
  tenantId: z.uuid().nullable(),
  avatarUrl: z.string().nullable().optional(),
})

export const currentProfileResponseSchema = profileResponseSchema

export type UserResponse = IdentityUser
export type ProfileResponse = IdentityProfile
export type CurrentProfileResponse = z.infer<
  typeof currentProfileResponseSchema
>
