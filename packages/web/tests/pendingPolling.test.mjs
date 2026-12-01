import assert from "node:assert/strict"
import { test } from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

const { anyPending, pollWhilePending } = await createSourceLoader(
  {}
).importSource("src/shared/api/pendingPolling.ts")

test("progress screens ask again only while something is pending, never while the tab is hidden", () => {
  const pending = new Set(["Queued", "Running"])
  assert.equal(
    anyPending([{ status: "Succeeded" }, { status: "Failed" }], pending),
    false
  )
  assert.equal(
    anyPending([{ status: "Succeeded" }, { status: "Running" }], pending),
    true
  )
  assert.equal(
    anyPending(undefined, pending),
    false,
    "nothing loaded yet: no polling"
  )
  assert.deepEqual(pollWhilePending(false, 5000), {
    pollingInterval: 0,
    skipPollingIfUnfocused: true,
  })
  assert.deepEqual(pollWhilePending(true, 5000), {
    pollingInterval: 5000,
    skipPollingIfUnfocused: true,
  })
})
