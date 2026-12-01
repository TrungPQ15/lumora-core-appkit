import { z } from "zod"
import { pagedResultSchema } from "@trungpq15/lumora-core-web/shared/api/paginationContracts"

export const departmentLimits = {
  maxNameLength: 120,
  maxDescriptionLength: 500,
  maxMembersPerAdd: 100,
} as const

export const departmentSchema = z.object({
  id: z.uuid(),
  parentId: z.uuid().nullable(),
  name: z.string(),
  description: z.string().nullable(),
  memberCount: z.number().int().nonnegative(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export const saveDepartmentSchema = z.object({
  name: z.string().trim().min(1).max(departmentLimits.maxNameLength),
  description: z
    .string()
    .trim()
    .max(departmentLimits.maxDescriptionLength)
    .nullable(),
  parentId: z.uuid().nullable(),
})

export const departmentMemberSchema = z.object({
  userId: z.uuid(),
  email: z.string(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  addedAt: z.string(),
})

/** `currentDepartment` is set for people already in another department (adding them transfers them). */
export const departmentCandidateSchema = departmentMemberSchema
  .omit({ addedAt: true })
  .extend({
    currentDepartment: z.string().nullable().optional(),
  })

export const departmentMembersPageSchema = pagedResultSchema(
  departmentMemberSchema
)

export const addDepartmentMembersResponseSchema = z.object({
  added: z.number().int().nonnegative(),
  alreadyMembers: z.number().int().nonnegative(),
  moved: z.number().int().nonnegative().default(0),
})

export type Department = z.infer<typeof departmentSchema>
export type SaveDepartment = z.infer<typeof saveDepartmentSchema>
export type DepartmentMember = z.infer<typeof departmentMemberSchema>
export type DepartmentCandidate = z.infer<typeof departmentCandidateSchema>
export type DepartmentMembersPage = z.infer<typeof departmentMembersPageSchema>

export function personName(
  person: Readonly<{
    firstName: string | null
    lastName: string | null
    email: string
  }>
): string {
  return (
    [person.firstName, person.lastName]
      .filter((part) => part?.trim())
      .join(" ") || person.email
  )
}
