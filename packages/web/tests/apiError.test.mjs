import assert from "node:assert/strict"
import test from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

const loader = createSourceLoader()
const { getApiErrorMessage, normalizeApiError } = await loader.importSource(
  "src/shared/api/apiError.ts"
)

test("response schema errors use the safe fallback instead of exposing validation details", () => {
  const error = {
    name: "ZodError",
    message: '[{"expected":"object","code":"invalid_type","path":[]}]',
  }

  assert.equal(
    getApiErrorMessage(error, "Could not load notifications."),
    "Could not load notifications."
  )
  assert.equal(
    normalizeApiError(error, "Could not load notifications.").message,
    "Could not load notifications."
  )
})

test("normalized API messages remain available to users", () => {
  const error = { status: 400, data: { message: "Email address is invalid." } }

  assert.equal(
    getApiErrorMessage(error, "Request failed."),
    "Email address is invalid."
  )
})
