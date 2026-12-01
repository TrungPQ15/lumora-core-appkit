import { z } from "zod"
import type { UserResponse } from "@trungpq15/lumora-core-web/shared/api/identityContracts"

export const updateProfileRequestSchema = z.object({
  firstName: z.string().max(250).nullable(),
  lastName: z.string().max(250).nullable(),
})

export const changePasswordRequestSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8),
})

export type UpdateProfileRequest = z.infer<typeof updateProfileRequestSchema>
export type ChangePasswordRequest = z.infer<typeof changePasswordRequestSchema>
export type UpdatedUserResponse = UserResponse
