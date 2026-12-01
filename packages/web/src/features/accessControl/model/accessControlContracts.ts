import { z } from "zod"
import {
  pageQuerySchema,
  pagedResultSchema,
  type PageQuery,
  type PagedResult,
} from "@trungpq15/lumora-core-web/shared/api/paginationContracts"

/** Platform permissions are held through platform roles; tenant permissions through roles in a tenant. */
export const permissionScopeSchema = z.enum(["Platform", "Tenant"])

export const permissionResponseSchema = z.object({
  id: z.number().int(),
  code: z.string().min(1),
  type: z.string(),
  metadata: z.unknown().nullable(),
  scope: permissionScopeSchema.default("Tenant"),
})

export const permissionGroupResponseSchema = z.object({
  type: z.string(),
  permissions: z.array(permissionResponseSchema),
})

export const permissionGroupResponseListSchema = z.array(
  permissionGroupResponseSchema
)

export const roleIdSchema = z.number().int().positive()

export const roleResponseSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  description: z.string(),
  permissions: z.array(permissionResponseSchema).nullable(),
  isActive: z.boolean(),
  scope: permissionScopeSchema.default("Tenant"),
  /** A role every tenant shares (Owner, Admin, Member). */
  isBuiltIn: z.boolean().default(false),
  /** Whether the signed-in person may change it here. */
  isEditable: z.boolean().default(true),
})

export const pagedRoleResponseSchema = pagedResultSchema(roleResponseSchema)
export const roleListQuerySchema = pageQuerySchema
export const allRolesQuery: RoleListQuery = { page: 1, pageSize: 100 }
export const createRoleRequestSchema = z.object({
  name: z.string().trim().min(1).max(100),
  description: z.string().trim().max(500).nullable(),
  permissionIds: z.array(z.number().int().positive()),
  scope: permissionScopeSchema.optional(),
})
export const updateRoleRequestSchema = createRoleRequestSchema.pick({
  name: true,
  description: true,
})
export const setRolePermissionsRequestSchema = z.object({
  permissionIds: z.array(z.number().int().positive()),
})

export type PermissionScope = z.infer<typeof permissionScopeSchema>
export type PermissionResponse = z.infer<typeof permissionResponseSchema>
export type PermissionGroupResponse = z.infer<
  typeof permissionGroupResponseSchema
>
export type RoleResponse = z.infer<typeof roleResponseSchema>
export type RoleId = z.infer<typeof roleIdSchema>
export type PagedRoleResponse = PagedResult<RoleResponse>
export type RoleListQuery = PageQuery
export type CreateRoleRequest = z.infer<typeof createRoleRequestSchema>
export type UpdateRoleRequest = z.infer<typeof updateRoleRequestSchema>
export type SetRolePermissionsRequest = z.infer<
  typeof setRolePermissionsRequestSchema
>
