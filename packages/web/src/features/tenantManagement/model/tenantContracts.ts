import { z } from "zod"
import type { ProfileResponse } from "@trungpq15/lumora-core-web/shared/api/identityContracts"
import {
  pageQuerySchema,
  type PagedResult,
} from "@trungpq15/lumora-core-web/shared/api/paginationContracts"

export enum TenantAccessMode {
  Public = "Public",
  Private = "Private",
}

export enum TenantUserStatus {
  Invited = "Invited",
  Active = "Active",
  Suspended = "Suspended",
  Removed = "Removed",
}

export const tenantResolutionResponseSchema = z.object({
  iconName: z.string().nullable().optional(),
  tenantId: z.uuid(),
  name: z.string().min(1),
  slug: z.string().min(1),
  displayName: z.string().nullable(),
  accessMode: z.enum(TenantAccessMode),
  isActive: z.boolean(),
  primaryDomain: z.string().nullable(),
  logoBlobContainer: z.string().nullable(),
  logoBlobName: z.string().nullable(),
  primaryColor: z.string().nullable(),
  logoUrl: z.string().nullable().optional(),
})

export const tenantResolveQuerySchema = z.object({
  host: z.string().trim().min(1),
})

export const tenantMembershipResponseSchema = z.object({
  iconName: z.string().nullable().optional(),
  tenantId: z.uuid(),
  name: z.string().min(1),
  slug: z.string().min(1),
  displayName: z.string().nullable(),
  accessMode: z.enum(TenantAccessMode),
  status: z.enum(TenantUserStatus),
  isDefault: z.boolean(),
  /** The tenant's uploaded logo, shown in the tenant picker. */
  logoUrl: z.string().nullable().optional(),
})

export const selectTenantContextRequestSchema = z.object({ tenantId: z.uuid() })

export const tenantListItemSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1),
  slug: z.string().min(1),
  displayName: z.string().nullable(),
  accessMode: z.enum(TenantAccessMode),
  isActive: z.boolean(),
  primaryColor: z.string().nullable(),
  primaryDomain: z.string().nullable(),
  domainCount: z.number().int().nonnegative(),
  activeMemberCount: z.number().int().nonnegative(),
  hostNames: z.string().array().nullable().optional(),
  logoUrl: z.string().nullable().optional(),
})

export const tenantDomainManagementResponseSchema = z.object({
  id: z.uuid(),
  hostName: z.string().min(1),
  isPrimary: z.boolean(),
  isActive: z.boolean(),
})

export const tenantManagementResponseSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1),
  slug: z.string().min(1),
  displayName: z.string().nullable(),
  description: z.string().nullable(),
  accessMode: z.enum(TenantAccessMode),
  isActive: z.boolean(),
  primaryColor: z.string().nullable(),
  domains: tenantDomainManagementResponseSchema.array(),
  logoUrl: z.string().nullable().optional(),
  preferredLanguage: z.string().nullable().optional(),
})

export const tenantManagementMemberResponseSchema = z.object({
  userId: z.uuid(),
  email: z.email(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  status: z.enum(TenantUserStatus),
  isDefault: z.boolean(),
  isVerified: z.boolean(),
  isUserActive: z.boolean(),
})

export const createTenantRequestSchema = z.object({
  name: z.string().trim().min(1).max(200),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .regex(/^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/),
  displayName: z.string().trim().max(200).nullable(),
  description: z.string().trim().max(2000).nullable(),
  accessMode: z.enum(TenantAccessMode),
  primaryColor: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .nullable(),
  /** The email language (en, vi, ja, ko, zh); null means English. */
  preferredLanguage: z
    .enum(["en", "vi", "ja", "ko", "zh"])
    .nullable()
    .optional(),
})

/** A host name the tenant answers on, like localhost or staging.example.com (an optional :port is allowed). */
export const tenantHostNameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(253)
  .regex(
    /^(?=.{1,253}$)(localhost|(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*)(?::\d{1,5})?$/
  )

export const createTenantWithHostsRequestSchema =
  createTenantRequestSchema.extend({
    hostNames: tenantHostNameSchema
      .array()
      .max(10)
      .refine(
        (hosts) => new Set(hosts).size === hosts.length,
        "Each host name can be listed once."
      )
      .optional(),
  })

export const updateTenantRequestSchema = createTenantRequestSchema.extend({
  isActive: z.boolean(),
})

export const createTenantDomainRequestSchema = z.object({
  hostName: z.string().trim().min(1).max(253),
  isPrimary: z.boolean(),
})

export const updateTenantDomainRequestSchema =
  createTenantDomainRequestSchema.extend({
    isActive: z.boolean(),
  })

/** An account that can be added to a tenant (2026-11-27: picked, not typed). */
export const tenantMemberCandidateSchema = z.object({
  userId: z.uuid(),
  email: z.string(),
  fullName: z.string().nullable(),
  avatarUrl: z.string().nullable().optional(),
})
export type TenantMemberCandidate = z.infer<typeof tenantMemberCandidateSchema>

export const addTenantMemberRequestSchema = z.object({
  email: z.email().trim().max(254),
})

export const updateTenantMemberRequestSchema = z.object({
  status: z.enum([
    TenantUserStatus.Invited,
    TenantUserStatus.Active,
    TenantUserStatus.Suspended,
  ]),
  isDefault: z.boolean(),
})

export type TenantResolutionResponse = z.infer<
  typeof tenantResolutionResponseSchema
>
export type TenantResolveQuery = z.infer<typeof tenantResolveQuerySchema>
export type TenantMembershipResponse = z.infer<
  typeof tenantMembershipResponseSchema
>
export type SelectTenantContextRequest = z.infer<
  typeof selectTenantContextRequestSchema
>
export type TenantContextResponse = ProfileResponse
export type TenantListQuery = z.infer<typeof pageQuerySchema>
export type TenantListItemResponse = z.infer<typeof tenantListItemSchema>
export type TenantListResponse = PagedResult<TenantListItemResponse>
export type TenantManagementResponse = z.infer<
  typeof tenantManagementResponseSchema
>
export type TenantDomainManagementResponse = z.infer<
  typeof tenantDomainManagementResponseSchema
>
export type TenantManagementMemberResponse = z.infer<
  typeof tenantManagementMemberResponseSchema
>
export type CreateTenantRequest = z.input<
  typeof createTenantWithHostsRequestSchema
>
export type UpdateTenantRequest = z.infer<typeof updateTenantRequestSchema>
export type CreateTenantDomainRequest = z.infer<
  typeof createTenantDomainRequestSchema
>
export type UpdateTenantDomainRequest = z.infer<
  typeof updateTenantDomainRequestSchema
>
export type AddTenantMemberRequest = z.infer<
  typeof addTenantMemberRequestSchema
>
export type UpdateTenantMemberRequest = z.infer<
  typeof updateTenantMemberRequestSchema
>
/** Limits the API applies to a tenant's agent categories. */
export const agentCategoryLimits = {
  maxNameLength: 60,
  maxCategories: 50,
} as const

export const tenantAgentCategorySchema = z.object({
  id: z.uuid(),
  name: z.string(),
  sortOrder: z.number().int().nonnegative(),
  agentCount: z.number().int().nonnegative(),
})

export const tenantAgentFunctionSchema = z.object({
  apiName: z.string(),
  displayName: z.string(),
  description: z.string(),
  kind: z.string(),
})

/** `allowedFunctions` null means every function tool in `functions` is allowed. */
export const tenantAgentSettingsSchema = z.object({
  tenantId: z.uuid(),
  categories: tenantAgentCategorySchema.array(),
  allowedFunctions: z.string().array().nullable(),
  functions: tenantAgentFunctionSchema.array(),
  personalPluginLimit: z.number().int().min(0),
})

/** The most personal plugins a workspace may let each person have on (the API's own bound). */
export const maxPersonalPlugins = 10

export const updateTenantAgentPersonalPluginsSchema = z.object({
  limit: z.number().int().min(0).max(maxPersonalPlugins),
})

export const updateTenantAgentCategoriesSchema = z.object({
  categories: z
    .object({
      id: z.uuid().nullable(),
      name: z.string().trim().min(1).max(agentCategoryLimits.maxNameLength),
    })
    .array()
    .max(agentCategoryLimits.maxCategories),
})

export const updateTenantAgentFunctionsSchema = z.object({
  allowedFunctions: z.string().array().nullable(),
})

export type TenantAgentCategory = z.infer<typeof tenantAgentCategorySchema>
export type TenantAgentFunction = z.infer<typeof tenantAgentFunctionSchema>
export type TenantAgentSettings = z.infer<typeof tenantAgentSettingsSchema>
export type UpdateTenantAgentPersonalPlugins = z.infer<
  typeof updateTenantAgentPersonalPluginsSchema
>
export type UpdateTenantAgentCategories = z.infer<
  typeof updateTenantAgentCategoriesSchema
>
export type UpdateTenantAgentFunctions = z.infer<
  typeof updateTenantAgentFunctionsSchema
>

/** Email languages a tenant can choose. */
export const tenantEmailLanguages = ["en", "vi", "ja", "ko", "zh"] as const
export type TenantEmailLanguage = (typeof tenantEmailLanguages)[number]

/** Keeps only the host of what people paste ("https://staging.example.com/app" → "staging.example.com"). */
export function normalizeTenantHost(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/^[a-z][a-z0-9+.-]*:\/\//, "")
    .replace(/[/?#].*$/, "")
    .replace(/\.$/, "")
}

export function isValidTenantHost(value: string): boolean {
  return tenantHostNameSchema.safeParse(value).success
}
