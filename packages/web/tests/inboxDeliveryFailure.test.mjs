import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

const source = await readFile(
  new URL("../src/features/channels/model/deliveryFailure.ts", import.meta.url),
  "utf8"
)
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText
const { deliveryFailureKey } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
)

test("a failed send is explained from the platform's error code", () => {
  assert.equal(deliveryFailureKey(null), null)
  assert.equal(
    deliveryFailureKey("HTTP 401, Telegram code 401"),
    "inbox.failure.token"
  )
  assert.equal(
    deliveryFailureKey("HTTP 403, Telegram code 403"),
    "inbox.failure.blocked"
  )
  assert.equal(
    deliveryFailureKey("HTTP 429, Telegram code 429"),
    "inbox.failure.rateLimited"
  )
  assert.equal(
    deliveryFailureKey("HTTP 400, Telegram code 400"),
    "inbox.failure.rejected"
  )
  assert.equal(
    deliveryFailureKey("HTTP 400, Facebook code 10/2018278"),
    "inbox.failure.window"
  )
  assert.equal(
    deliveryFailureKey("HTTP 400, Facebook code 190"),
    "inbox.failure.token"
  )
  assert.equal(
    deliveryFailureKey("HTTP 400, Facebook code 551/1545041"),
    "inbox.failure.blocked"
  )
  assert.equal(
    deliveryFailureKey("HTTP 400, Facebook code 613"),
    "inbox.failure.rateLimited"
  )
  assert.equal(deliveryFailureKey("TokenUnreadable"), "inbox.failure.token")
  assert.equal(
    deliveryFailureKey("TaskCanceledException"),
    "inbox.failure.network"
  )
  assert.equal(deliveryFailureKey("HTTP 502"), "inbox.failure.rejected")
})
