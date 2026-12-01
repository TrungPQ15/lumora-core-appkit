import { z } from "zod"
import { userResponseSchema } from "@trungpq15/lumora-core-web/shared/api/identityContracts"
import {
  pageQuerySchema,
  pagedResultSchema,
  type PageQuery,
  type PagedResult,
} from "@trungpq15/lumora-core-web/shared/api/paginationContracts"

/** A person of the current tenant: isActive = active account and active membership here. */
export const membershipStatusSchema = z.enum(["Invited", "Active", "Suspended"])
export const managedUserResponseSchema = userResponseSchema.extend({
  isActive: z.boolean(),
  isVerified: z.boolean(),
  membershipStatus: membershipStatusSchema.nullable().optional(),
})
export const pagedUserResponseSchema = pagedResultSchema(
  managedUserResponseSchema
)

export const userRoleResponseSchema = z.object({
  userId: z.uuid(),
  roleId: z.number().int().positive(),
  metadata: z.string().nullable(),
})

export const userIdSchema = z.uuid()
export const roleIdSchema = z.number().int().positive()
export const removeUserRoleArgsSchema = z.object({
  userId: userIdSchema,
  roleId: roleIdSchema,
})

export const createUserRoleRequestSchema = z.object({
  userId: z.uuid(),
  roleId: z.number().int().positive(),
  metadata: z.string().max(10_000).nullable(),
})

export const userListQuerySchema = pageQuerySchema

export const inviteUserRequestSchema = z.object({
  email: z.string().trim().email().max(150),
  portalOrigin: z.url().max(2048),
})
export const userInvitationResponseSchema = z.object({
  email: z.email(),
  expiresAt: z.iso.datetime({ offset: true }),
})
export const invitationStatusValues = [
  "Pending",
  "Joined",
  "Accepted",
  "Expired",
] as const
export const invitationStatusSchema = z.enum(invitationStatusValues)
export const invitationIdSchema = z.uuid()
export const userInvitationListItemSchema = z.object({
  id: invitationIdSchema,
  email: z.email(),
  status: invitationStatusSchema,
  invitedAt: z.iso.datetime({ offset: true }),
  sentAt: z.iso.datetime({ offset: true }).nullable(),
  expiresAt: z.iso.datetime({ offset: true }),
  acceptedAt: z.iso.datetime({ offset: true }).nullable(),
  // Set when the email is a member now, through the link or on its own.
  joinedAt: z.iso.datetime({ offset: true }).nullable(),
})
export const pagedInvitationResponseSchema = pagedResultSchema(
  userInvitationListItemSchema
)
export const invitationListQuerySchema = pageQuerySchema.extend({
  status: invitationStatusSchema.optional(),
})
export type InvitationStatus = z.infer<typeof invitationStatusSchema>
export type UserInvitationListItem = z.infer<
  typeof userInvitationListItemSchema
>
export type PagedInvitationResponse = PagedResult<UserInvitationListItem>
export type InvitationListQuery = z.infer<typeof invitationListQuerySchema>
export type InviteUserRequest = z.infer<typeof inviteUserRequestSchema>
export type UserInvitationResponse = z.infer<
  typeof userInvitationResponseSchema
>

export type UserId = z.infer<typeof userIdSchema>
export type RoleId = z.infer<typeof roleIdSchema>
export type ManagedUserResponse = z.infer<typeof managedUserResponseSchema>
export type PagedUserResponse = PagedResult<ManagedUserResponse>
export type UserRoleResponse = z.infer<typeof userRoleResponseSchema>
export type CreateUserRoleRequest = z.infer<typeof createUserRoleRequestSchema>
export type UserListQuery = PageQuery
export type RemoveUserRoleArgs = Readonly<{
  userId: UserId
  roleId: RoleId
}>
