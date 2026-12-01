import assert from "node:assert/strict"
import { test } from "node:test"
import {
  filterSessions,
  timelineAt,
} from "../src/features/agentChat/model/sessionTimeline.ts"

const at = (sequence, type, payload = null) => ({
  sequence,
  type,
  actor: "Agent",
  createdAt: "2026-11-19T00:00:00Z",
  payload,
})
const timeline = {
  session: {
    id: "s",
    title: "Triage",
    state: "Completed",
    output: { priority: "high" },
    agentVersionNumber: 2,
  },
  events: [
    at(1, "session.started"),
    at(2, "message.user"),
    at(3, "clarification.asked"),
    at(4, "clarification.answered"),
    at(5, "version.changed", { versionNumber: 2 }),
    at(6, "output.returned", { output: { priority: "high" } }),
  ],
  messages: [],
}

test("the point-in-time view replays the events up to the chosen one", () => {
  assert.equal(timelineAt(timeline, 3).state, "WaitingForInput")
  assert.equal(timelineAt(timeline, 3).events.length, 3)
  assert.equal(timelineAt(timeline, 4).state, "Idle")
  assert.equal(timelineAt(timeline, 4).output, null)
  assert.equal(timelineAt(timeline, 5).versionNumber, 2)
  assert.deepEqual(timelineAt(timeline, 6), {
    events: timeline.events,
    state: "Completed",
    output: { priority: "high" },
    versionNumber: 2,
  })
  assert.equal(timelineAt(timeline, null).state, "Completed")
})

test("sessions filter by state and by title text", () => {
  const sessions = [
    { title: "Late project P-1", state: "Idle" },
    { title: "Triage", state: "Completed" },
  ]
  assert.deepEqual(
    filterSessions(sessions, "Completed", "").map((item) => item.title),
    ["Triage"]
  )
  assert.deepEqual(
    filterSessions(sessions, "all", "  p-1 ").map((item) => item.title),
    ["Late project P-1"]
  )
})
