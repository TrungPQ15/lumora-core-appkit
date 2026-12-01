import type {
  AgentToolApprovalDecision,
  AgentToolApprovalRequest,
} from "@trungpq15/lumora-ai-sdk"

/** Phase 19: the person's choice on one waiting connector call. */
export type ApprovalChoice = "allow" | "always" | "deny"

/** Pretty JSON arguments for display; anything that is not JSON is shown as it is. */
export function formatToolArguments(value: string | null | undefined): string {
  if (!value) return ""
  try {
    return JSON.stringify(JSON.parse(value), null, 2)
  } catch {
    return value
  }
}

/** The decisions to send and their readable summary (the person's message), once every call has a choice. */
export function approvalSubmission(
  requests: readonly AgentToolApprovalRequest[],
  choices: Readonly<Record<string, ApprovalChoice>>,
  labels: Readonly<{ allowed: string; denied: string }>
): { decisions: AgentToolApprovalDecision[]; message: string } | null {
  if (requests.length === 0 || requests.some((request) => !choices[request.id]))
    return null
  const decisions = requests.map((request) => {
    const choice = choices[request.id]!
    return {
      requestId: request.id,
      approved: choice !== "deny",
      ...(choice === "always" ? { remember: true } : {}),
    }
  })
  const name = (request: AgentToolApprovalRequest) =>
    `${request.serverLabel}.${request.toolName}`
  const allowed = requests
    .filter((request) => choices[request.id] !== "deny")
    .map(name)
  const denied = requests
    .filter((request) => choices[request.id] === "deny")
    .map(name)
  const message = [
    allowed.length ? `${labels.allowed}: ${allowed.join(", ")}` : null,
    denied.length ? `${labels.denied}: ${denied.join(", ")}` : null,
  ]
    .filter(Boolean)
    .join("; ")
  return { decisions, message }
}

const approvalNote = /\n*Waiting for your approval to use: ([^\n]*)\.\s*$/

/** The server's English note on an approval reply, replaced with the person's language. */
export function localizeApprovalNote(
  content: string,
  note: (tools: string) => string
): string {
  return content.replace(
    approvalNote,
    (match, tools: string) =>
      `${match.startsWith("\n") ? "\n\n" : ""}${note(tools)}`
  )
}
