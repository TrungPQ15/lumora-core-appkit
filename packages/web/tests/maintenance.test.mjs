import assert from "node:assert/strict"
import { test } from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

const loader = createSourceLoader({})
const { isMaintenanceError, safeReturnPath, openMaintenancePage } =
  await loader.importSource("src/shared/api/maintenance.ts")

test("only a 503 with the MAINTENANCE code counts as maintenance", () => {
  assert.equal(
    isMaintenanceError({
      status: 503,
      data: {
        code: "MAINTENANCE",
        message: "Lumora is currently under maintenance.",
      },
    }),
    true
  )
  assert.equal(
    isMaintenanceError({
      status: 503,
      data: { code: "INTERNAL_SERVER_ERROR" },
    }),
    false,
    "an overloaded server is not maintenance"
  )
  assert.equal(
    isMaintenanceError({ status: 500, data: { code: "MAINTENANCE" } }),
    false
  )
  assert.equal(
    isMaintenanceError({ status: "FETCH_ERROR", error: "offline" }),
    false
  )
  assert.equal(isMaintenanceError(undefined), false)
})

test("the way back after maintenance stays inside the app", () => {
  assert.equal(safeReturnPath("/agents?tab=runs#top"), "/agents?tab=runs#top")
  for (const value of [
    "//evil.example",
    "/\\evil.example",
    "https://evil.example",
    "agents",
    "",
    null,
    "/maintenance",
    "/maintenance?returnTo=/x",
  ])
    assert.equal(safeReturnPath(value), null, String(value))
})

test("the maintenance page opens once, with the page to come back to", () => {
  const replaced = []
  globalThis.window = {
    location: {
      pathname: "/agents",
      search: "?tab=runs",
      hash: "",
      replace: (url) => replaced.push(url),
    },
  }
  openMaintenancePage()
  assert.deepEqual(replaced, ["/maintenance?returnTo=%2Fagents%3Ftab%3Druns"])
  globalThis.window.location.pathname = "/maintenance"
  openMaintenancePage()
  assert.equal(replaced.length, 1, "already there: no reload loop")
  delete globalThis.window
})
