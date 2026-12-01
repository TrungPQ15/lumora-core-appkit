import { z } from "zod"

export const agentFunctionMappingSchema = z.object({
  key: z.string().min(1),
  requiredMode: z.string(),
  agentId: z
    .string()
    .uuid()
    .nullish()
    .transform((value) => value ?? null),
  agentName: z
    .string()
    .nullish()
    .transform((value) => value ?? null),
  usable: z.boolean(),
  version: z
    .number()
    .int()
    .nonnegative()
    .nullish()
    .transform((value) => value ?? null),
  updatedAt: z
    .string()
    .nullish()
    .transform((value) => value ?? null),
  /** The chosen model of the agent; null uses the agent's default model. */
  modelDeploymentId: z
    .string()
    .uuid()
    .nullish()
    .transform((value) => value ?? null),
  /** The model the function uses now (the chosen one, or the agent's default). */
  modelName: z
    .string()
    .nullish()
    .transform((value) => value ?? null),
})

/** One of an agent's enabled models that a function can use. */
export const agentFunctionModelOptionSchema = z.object({
  id: z.string().uuid(),
  displayName: z.string(),
  deploymentName: z.string(),
  isDefault: z.boolean(),
})

export const agentFunctionCandidateSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  interactionMode: z
    .string()
    .nullish()
    .transform((value) => value ?? null),
  ready: z.boolean(),
  models: z
    .array(agentFunctionModelOptionSchema)
    .nullish()
    .transform((value) => value ?? []),
})

export const agentFunctionMappingsSchema = z.object({
  functions: z.array(agentFunctionMappingSchema),
  candidates: z.array(agentFunctionCandidateSchema),
})

export const updateAgentFunctionMappingSchema = z.object({
  key: z.string().min(1),
  agentId: z.string().uuid().nullable(),
  expectedVersion: z.number().int().nonnegative().nullable(),
  /** One of the agent's models; null uses its default model. */
  modelDeploymentId: z.string().uuid().nullable().optional(),
})

export type AgentFunctionMapping = z.infer<typeof agentFunctionMappingSchema>
export type AgentFunctionCandidate = z.infer<
  typeof agentFunctionCandidateSchema
>
export type AgentFunctionModelOption = z.infer<
  typeof agentFunctionModelOptionSchema
>
export type AgentFunctionMappings = z.infer<typeof agentFunctionMappingsSchema>
export type UpdateAgentFunctionMappingRequest = z.infer<
  typeof updateAgentFunctionMappingSchema
>

/** An agent can serve a function only when its live binding is ready and speaks the mode the function needs. */
export const isAssignableCandidate = (
  candidate: AgentFunctionCandidate,
  requiredMode: string
) =>
  candidate.ready &&
  candidate.interactionMode?.toLowerCase() === requiredMode.toLowerCase()

/** Assignable agents first, then alphabetical, so the right choice is at the top of the list. */
export function sortCandidates(
  candidates: readonly AgentFunctionCandidate[],
  requiredMode: string
) {
  return [...candidates].sort(
    (left, right) =>
      Number(isAssignableCandidate(right, requiredMode)) -
        Number(isAssignableCandidate(left, requiredMode)) ||
      left.name.localeCompare(right.name)
  )
}

/** Functions that already have an agent: these are the rows of the mapping table. */
export const mappedFunctions = (functions: readonly AgentFunctionMapping[]) =>
  functions.filter((mapping) => mapping.agentId !== null)

/** Catalog functions still waiting for an agent: the choices of the "add mapping" key select. */
export const unmappedFunctions = (functions: readonly AgentFunctionMapping[]) =>
  functions.filter((mapping) => mapping.agentId === null)
