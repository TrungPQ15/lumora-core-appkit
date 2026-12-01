import assert from "node:assert/strict"
import { test } from "node:test"
import { shownSteps } from "../src/features/agentChat/model/activityDisplay.ts"
import { cleanSessionSetup } from "../src/features/agentManagement/model/agentSessionSetupForm.ts"

const steps = [
  { id: "r", kind: "Reasoning" },
  { id: "f", kind: "ToolCall" },
]
const ids = (agent) => shownSteps(steps, agent).map((step) => step.id)

test("an agent can hide its function calls; reasoning summaries follow the model, and calls show unless turned off", () => {
  assert.deepEqual(ids({}), ["r", "f"])
  assert.deepEqual(ids({ hideFunctionCalls: true }), ["r"])
  // Nothing flashes up while the agent is still loading.
  assert.deepEqual(ids(undefined), [])
})

test("the saved setup keeps whether the chat hides function calls", () => {
  assert.equal(
    cleanSessionSetup({ inputs: [], variables: [], hideFunctionCalls: true })
      .hideFunctionCalls,
    true
  )
  assert.equal(
    cleanSessionSetup({ inputs: [], variables: [] }).hideFunctionCalls,
    false
  )
})
