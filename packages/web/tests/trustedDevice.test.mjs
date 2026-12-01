import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { configureStore } from "@reduxjs/toolkit"
import ts from "typescript"

const dataUrl = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
async function moduleUrl(path, imports = {}) {
  const source = await readFile(new URL(path, import.meta.url), "utf8")
  const compiled = ts
    .transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        jsx: ts.JsxEmit.ReactJSX,
      },
    })
    .outputText.replace(
      /from "([^"]+)"/g,
      (_match, specifier) =>
        `from "${imports[specifier] ?? import.meta.resolve(specifier)}"`
    )
  return dataUrl(compiled)
}

const endpointUrl = await moduleUrl("../src/shared/api/endpointPaths.ts")
const requestBuildersUrl = await moduleUrl(
  "../src/shared/api/requestBuilders.ts"
)
const baseApiUrl = await moduleUrl("../src/shared/api/baseApi.ts", {
  "@trungpq15/lumora-core-web/shared/api/authEvents": dataUrl(
    "export const authSessionExpiredEvent = 'expired';"
  ),
  "@trungpq15/lumora-core-web/shared/config/clientEnv": dataUrl(
    "export const clientEnv = { apiBaseUrl: 'http://localhost:5091/api/' };"
  ),
  "@trungpq15/lumora-core-web/shared/api/endpointPaths": endpointUrl,
  "@trungpq15/lumora-core-web/shared/api/requestBuilders": requestBuildersUrl,
  "@trungpq15/lumora-core-web/shared/api/tenantContext": await moduleUrl(
    "../src/shared/api/tenantContext.ts"
  ),
  "@trungpq15/lumora-core-web/shared/api/eventStreamQuery": await moduleUrl(
    "../src/shared/api/eventStreamQuery.ts"
  ),
  "@trungpq15/lumora-core-web/shared/api/maintenance": await moduleUrl(
    "../src/shared/api/maintenance.ts"
  ),
})
const { baseApi } = await import(baseApiUrl)
const contractsUrl = await moduleUrl(
  "../src/features/auth/model/deviceContracts.ts"
)
const { deviceSessionsSchema } = await import(contractsUrl)
const { deviceApi } = await import(
  await moduleUrl("../src/features/auth/api/deviceApi.ts", {
    "@trungpq15/lumora-core-web/shared/api/baseApi": baseApiUrl,
    "@trungpq15/lumora-core-web/shared/api/endpointPaths": endpointUrl,
    "@trungpq15/lumora-core-web/shared/api/requestBuilders": requestBuildersUrl,
    "@trungpq15/lumora-core-web/features/auth/model/deviceContracts":
      contractsUrl,
  })
)
const testApi = baseApi.injectEndpoints({
  endpoints: (build) => ({ get: build.query({ query: (url) => ({ url }) }) }),
})

const device = (overrides = {}) => ({
  id: "019a0d00-0000-7000-8000-000000000101",
  deviceName: "Chrome / macOS",
  isTrusted: true,
  isCurrent: true,
  canTrust: false,
  createdAt: "2026-10-30T08:00:00+00:00",
  lastSeenAt: "2026-10-30T09:00:00+00:00",
  expiresAt: "2026-11-29T09:00:00+00:00",
  ...overrides,
})

function setup(t, respond, pathname = "/settings") {
  const previousWindow = globalThis.window
  const events = []
  const redirects = []
  globalThis.window = {
    location: {
      origin: "http://localhost:3000",
      pathname,
      search: "",
      hash: "",
      replace: (url) => redirects.push(url),
    },
    dispatchEvent: (event) => events.push(event.type),
  }
  const requests = []
  t.mock.method(globalThis, "fetch", async (request) => {
    requests.push(request)
    const path = new URL(request.url).pathname.replace("/api/", "")
    const [status, body] = respond(path, request, requests.length)
    return new Response(body === undefined ? null : JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json" },
    })
  })
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  })
  t.after(() => {
    store.dispatch(baseApi.util.resetApiState())
    if (previousWindow === undefined) delete globalThis.window
    else globalThis.window = previousWindow
  })
  return { store, requests, events, redirects }
}

test("initial profile load uses the persistent refresh cookie to restore a trusted session", async (t) => {
  let meCalls = 0
  const { store, requests, events } = setup(
    t,
    (path) => {
      if (path === "auth/me")
        return ++meCalls === 1
          ? [401, { code: "UNAUTHORIZED" }]
          : [200, { email: "a@b.c" }]
      if (path === "auth/refresh") return [200, { isTrusted: true }]
      return [404]
    },
    "/login"
  )

  const profile = await store
    .dispatch(testApi.endpoints.get.initiate("auth/me"))
    .unwrap()

  assert.deepEqual(profile, { email: "a@b.c" })
  assert.deepEqual(
    requests.map((request) => new URL(request.url).pathname),
    ["/api/auth/me", "/api/auth/refresh", "/api/auth/me"]
  )
  assert.equal(requests[1].method, "POST")
  assert.deepEqual(events, [])
})

test("a missing or revoked session on the profile probe stays on the login page without redirect loops", async (t) => {
  const { store, events, redirects } = setup(
    t,
    (path) =>
      path === "auth/refresh"
        ? [401, { code: "UNAUTHORIZED" }]
        : [401, { code: "UNAUTHORIZED" }],
    "/login"
  )

  const result = await store.dispatch(testApi.endpoints.get.initiate("auth/me"))

  assert.equal(result.error.status, 401)
  assert.deepEqual(events, [])
  assert.deepEqual(redirects, [])
})

test("other requests with a revoked device session end the session and return to the current page after login", async (t) => {
  const { store, requests, events, redirects } = setup(t, () => [
    401,
    { code: "UNAUTHORIZED" },
  ])

  await store.dispatch(deviceApi.endpoints.devices.initiate())

  assert.deepEqual(
    requests.map((request) => new URL(request.url).pathname),
    ["/api/auth/devices", "/api/auth/refresh"]
  )
  assert.deepEqual(events, ["expired"])
  assert.deepEqual(redirects, ["/login?next=%2Fsettings"])
})

test("device API lists, trusts and revokes device sessions through the auth endpoints", async (t) => {
  const { store, requests } = setup(t, (path, request) => {
    if (path === "auth/devices" && request.method === "GET") {
      return [
        200,
        [
          device(),
          device({
            id: "019a0d00-0000-7000-8000-000000000102",
            isCurrent: false,
            isTrusted: false,
          }),
        ],
      ]
    }
    return [204]
  })

  const devices = await store
    .dispatch(deviceApi.endpoints.devices.initiate())
    .unwrap()
  assert.equal(devices.length, 2)
  assert.equal(devices.filter((item) => item.isCurrent).length, 1)

  await store
    .dispatch(deviceApi.endpoints.trustCurrentDevice.initiate())
    .unwrap()
  await store
    .dispatch(
      deviceApi.endpoints.revokeDevice.initiate(
        "019a0d00-0000-7000-8000-000000000102"
      )
    )
    .unwrap()
  await store.dispatch(deviceApi.endpoints.revokeAllDevices.initiate()).unwrap()

  const calls = requests.map(
    (request) => `${request.method} ${new URL(request.url).pathname}`
  )
  assert.ok(calls.includes("POST /api/auth/devices/current/trust"))
  assert.ok(
    calls.includes(
      "DELETE /api/auth/devices/019a0d00-0000-7000-8000-000000000102"
    )
  )
  assert.ok(calls.includes("DELETE /api/auth/devices"))
  assert.ok(
    requests.every((request) => request.headers.get("Authorization") === null)
  )
})

test("device contract rejects malformed responses instead of rendering untrusted data", () => {
  assert.equal(deviceSessionsSchema.parse([device()]).length, 1)
  assert.throws(() =>
    deviceSessionsSchema.parse([device({ id: "not-a-uuid" })])
  )
  assert.throws(() =>
    deviceSessionsSchema.parse([device({ expiresAt: "tomorrow" })])
  )
  assert.throws(() =>
    deviceSessionsSchema.parse([device({ isTrusted: "yes" })])
  )
})
