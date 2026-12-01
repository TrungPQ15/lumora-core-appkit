import {
  AgentSessionState,
  type AgentSessionEvent,
  type AgentSessionTimeline,
} from "@trungpq15/lumora-ai-sdk"

export type TimelinePoint = Readonly<{
  events: readonly AgentSessionEvent[]
  state: AgentSessionState
  output: unknown
  versionNumber: number | null
}>

function payloadField(event: AgentSessionEvent, name: string): unknown {
  const payload = event.payload
  return payload && typeof payload === "object" && !Array.isArray(payload)
    ? (payload as Record<string, unknown>)[name]
    : undefined
}

/**
 * The session as it stood after the event numbered `sequence` (Phase 16, Agent Manager's point-in-time view): the events
 * up to it, the state they lead to, the output once returned, and the version after a change. Null: the latest point.
 */
export function timelineAt(
  timeline: AgentSessionTimeline,
  sequence: number | null
): TimelinePoint {
  const events =
    sequence === null
      ? timeline.events
      : timeline.events.filter((event) => event.sequence <= sequence)
  if (sequence === null) {
    return {
      events,
      state: timeline.session.state,
      output: timeline.session.output ?? null,
      versionNumber: timeline.session.agentVersionNumber ?? null,
    }
  }
  let state = AgentSessionState.Idle
  let output: unknown = null
  // Before any change the session ran the version it started with; only changes carry a number, so the start is unknown.
  let versionNumber: number | null = null
  for (const event of events) {
    if (event.type === "clarification.asked")
      state = AgentSessionState.WaitingForInput
    else if (event.type === "clarification.answered")
      state = AgentSessionState.Idle
    else if (event.type === "output.returned") {
      state = AgentSessionState.Completed
      output = payloadField(event, "output") ?? null
    } else if (event.type === "version.changed") {
      const number = payloadField(event, "versionNumber")
      versionNumber = typeof number === "number" ? number : versionNumber
    }
  }
  return { events, state, output, versionNumber }
}

/** Sessions narrowed by state and by a text in the title. */
export function filterSessions<
  T extends Readonly<{ title: string; state: AgentSessionState }>,
>(
  sessions: readonly T[],
  state: AgentSessionState | "all",
  search: string
): T[] {
  const text = search.trim().toLocaleLowerCase()
  return sessions.filter(
    (session) =>
      (state === "all" || session.state === state) &&
      (!text || session.title.toLocaleLowerCase().includes(text))
  )
}
