import {
  AgentRunStepKind,
  type AgentActivityStep,
} from "@trungpq15/lumora-ai-sdk"

/** What an agent's settings leave out of the chat under its replies. */
export type ActivityDisplay = Readonly<{ hideFunctionCalls?: boolean }>

/**
 * The steps the chat shows for an agent: all of them, or only the reasoning summaries when the agent hides its function
 * calls. Nothing shows while the agent is not known, so hidden calls never appear for a moment while it loads.
 */
export function shownSteps(
  steps: readonly AgentActivityStep[],
  agent: ActivityDisplay | undefined
): AgentActivityStep[] {
  if (!agent) return []
  return steps.filter(
    (step) =>
      !agent.hideFunctionCalls || step.kind === AgentRunStepKind.Reasoning
  )
}
