import { z } from "zod"

export {
  AgentChatMessageRole,
  agentChatResponseSchema,
  sendAgentChatMessageRequestSchema,
  type AgentChatMessage,
  type AgentChatResponse,
  type SendAgentChatMessageRequest,
} from "@trungpq15/lumora-ai-sdk"

/** Whether the person can talk with the agent by voice (Core 2026-12-19). */
export const agentVoiceAvailabilitySchema = z.object({
  available: z.boolean(),
})

export type AgentVoiceAvailability = z.infer<
  typeof agentVoiceAvailabilitySchema
>
