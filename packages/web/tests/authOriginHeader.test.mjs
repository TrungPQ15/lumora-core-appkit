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
      compilerOptions: { module: ts.ModuleKind.ESNext },
    })
    .outputText.replace(
      /from "([^"]+)"/g,
      (_match, specifier) =>
        `from "${imports[specifier] ?? import.meta.resolve(specifier)}"`
    )
  return dataUrl(compiled)
}

const endpointUrl = await moduleUrl("../src/shared/api/endpointPaths.ts")
const { apiEndpoints } = await import(endpointUrl)
const tenantUrl = await moduleUrl("../src/shared/api/tenantContext.ts")
const { setCurrentTenantId } = await import(tenantUrl)
const { baseApi } = await import(
  await moduleUrl("../src/shared/api/baseApi.ts", {
    "@trungpq15/lumora-core-web/shared/api/authEvents": dataUrl(
      "export const authSessionExpiredEvent = 'expired';"
    ),
    "@trungpq15/lumora-core-web/shared/config/clientEnv": dataUrl(
      "export const clientEnv = { apiBaseUrl: 'http://localhost:5091/api/' };"
    ),
    "@trungpq15/lumora-core-web/shared/api/endpointPaths": endpointUrl,
    "@trungpq15/lumora-core-web/shared/api/requestBuilders": await moduleUrl(
      "../src/shared/api/requestBuilders.ts"
    ),
    "@trungpq15/lumora-core-web/shared/api/tenantContext": tenantUrl,
    "@trungpq15/lumora-core-web/shared/api/eventStreamQuery": await moduleUrl(
      "../src/shared/api/eventStreamQuery.ts"
    ),
    "@trungpq15/lumora-core-web/shared/api/maintenance": await moduleUrl(
      "../src/shared/api/maintenance.ts"
    ),
  })
)
const testApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    request: build.mutation({
      query: ({ url, headers }) => ({ url, method: "POST", headers }),
    }),
  }),
})

test("auth transport sends only the browser origin, includes automatic refresh, and preserves tenant headers", async (t) => {
  const previousWindow = globalThis.window
  globalThis.window = {
    location: {
      origin: "http://localhost:3000",
      href: "http://localhost:3000/verify-email?email=private@example.com#secret",
    },
  }
  const requests = []
  let protectedCalls = 0
  t.mock.method(globalThis, "fetch", async (request) => {
    requests.push(request)
    const isProtected = new URL(request.url).pathname === "/api/notifications"
    const status = isProtected && ++protectedCalls === 1 ? 401 : 200
    return new Response(JSON.stringify({ ok: true }), {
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
    setCurrentTenantId(null)
    if (previousWindow === undefined) delete globalThis.window
    else globalThis.window = previousWindow
  })
  setCurrentTenantId("current-tenant")

  for (const url of Object.values(apiEndpoints.auth)) {
    await store.dispatch(testApi.endpoints.request.initiate({ url })).unwrap()
    const request = requests.at(-1)
    assert.equal(
      request.headers.get("X-OriginUrl"),
      "http://localhost:3000",
      url
    )
    assert.equal(request.headers.get("X-Tenant-Id"), "current-tenant", url)
  }

  await store
    .dispatch(
      testApi.endpoints.request.initiate({
        url: "notifications",
        headers: { "X-Tenant-Id": "explicit-tenant" },
      })
    )
    .unwrap()
  const [initial, refresh, retry] = requests.slice(-3)
  assert.equal(initial.headers.get("X-OriginUrl"), null)
  assert.equal(initial.headers.get("X-Tenant-Id"), "explicit-tenant")
  assert.equal(new URL(refresh.url).pathname, "/api/auth/refresh")
  assert.equal(refresh.headers.get("X-OriginUrl"), "http://localhost:3000")
  assert.equal(retry.headers.get("X-OriginUrl"), null)
  assert.equal(retry.headers.get("X-Tenant-Id"), "explicit-tenant")

  delete globalThis.window
  await store
    .dispatch(
      testApi.endpoints.request.initiate({ url: apiEndpoints.auth.signin })
    )
    .unwrap()
  assert.equal(requests.at(-1).headers.get("X-OriginUrl"), null)
})
