import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { configureStore } from "@reduxjs/toolkit"
import ts from "typescript"

const inlineModule = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
async function moduleUrl(path, imports = {}) {
  const source = await readFile(new URL(path, import.meta.url), "utf8")
  return inlineModule(
    ts
      .transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext },
      })
      .outputText.replace(
        /from "([^"]+)"/g,
        (_match, specifier) =>
          `from "${imports[specifier] ?? import.meta.resolve(specifier)}"`
      )
  )
}
const identity = await moduleUrl("../src/shared/api/identityContracts.ts")
const authContractsUrl = await moduleUrl(
  "../src/features/auth/model/authContracts.ts",
  {
    "@trungpq15/lumora-core-web/shared/api/identityContracts": identity,
  }
)
const contracts = await import(authContractsUrl)
const managementUrl = await moduleUrl(
  "../src/features/userManagement/model/userManagementContracts.ts",
  {
    "@trungpq15/lumora-core-web/shared/api/identityContracts": identity,
    "@trungpq15/lumora-core-web/shared/api/paginationContracts":
      await moduleUrl("../src/shared/api/paginationContracts.ts"),
  }
)
const management = await import(managementUrl)
const token = "A".repeat(64)

test("invitation contracts distinguish new-password setup from existing-account acceptance", () => {
  assert.deepEqual(contracts.acceptInvitationRequestSchema.parse({ token }), {
    token,
  })
  assert.equal(
    contracts.acceptInvitationRequestSchema.parse({
      token,
      password: "Synthetic123! ",
    }).password,
    "Synthetic123! "
  )
  assert.throws(() =>
    contracts.acceptInvitationRequestSchema.parse({ token, password: "short" })
  )
  assert.throws(() =>
    contracts.acceptInvitationRequestSchema.parse({ token: "short" })
  )
  assert.throws(() =>
    contracts.acceptInvitationRequestSchema.parse({
      token,
      password: "A".repeat(257),
    })
  )
  assert.throws(() =>
    contracts.invitationDetailsResponseSchema.parse({
      email: "member@example.test",
    })
  )
})

test("invitation-bound sign-in preserves the token for the backend and rejects malformed tokens", () => {
  const request = {
    email: "member@example.test",
    password: "Synthetic123!",
    invitationToken: token,
  }
  assert.deepEqual(contracts.userLoginRequestSchema.parse(request), request)
  assert.throws(() =>
    contracts.userLoginRequestSchema.parse({
      ...request,
      invitationToken: "invalid",
    })
  )
})

test("invite requires a real email and reports queue acceptance, not delivery", () => {
  const request = management.inviteUserRequestSchema.parse({
    email: " invited@example.test ",
    portalOrigin: "https://portal.example.test",
  })
  assert.equal(request.email, "invited@example.test")
  assert.throws(() =>
    management.inviteUserRequestSchema.parse({ ...request, email: "invalid" })
  )
  assert.throws(() =>
    management.userInvitationResponseSchema.parse({ email: request.email })
  )
})

const endpointUrl = await moduleUrl("../src/shared/api/endpointPaths.ts")
const requestsUrl = await moduleUrl("../src/shared/api/requestBuilders.ts")
const fakeApi = inlineModule(`
  export const ApiTag = { Users: "Users", UserRoles: "UserRoles" };
  export const ApiTagId = { List: "LIST" };
  export const baseApi = {
    injectEndpoints: ({ endpoints }) => endpoints({ query: value => value, mutation: value => value }),
  };
`)
const { authApi } = await import(
  await moduleUrl("../src/features/auth/api/authApi.ts", {
    "@trungpq15/lumora-core-web/shared/api/baseApi": fakeApi,
    "@trungpq15/lumora-core-web/shared/api/endpointPaths": endpointUrl,
    "@trungpq15/lumora-core-web/shared/api/requestBuilders": requestsUrl,
    "@trungpq15/lumora-core-web/features/auth/model/authContracts":
      authContractsUrl,
  })
)
const { userManagementApi } = await import(
  await moduleUrl("../src/features/userManagement/api/userManagementApi.ts", {
    "@trungpq15/lumora-core-web/shared/api/baseApi": fakeApi,
    "@trungpq15/lumora-core-web/shared/api/endpointPaths": endpointUrl,
    "@trungpq15/lumora-core-web/shared/api/requestBuilders": requestsUrl,
    "@trungpq15/lumora-core-web/features/userManagement/model/userManagementContracts":
      managementUrl,
  })
)

test("invitation secrets use POST bodies, never API URLs, and inspection is not retained after leaving", () => {
  for (const [endpoint, body, path] of [
    [authApi.inspectInvitation, { token }, "inspect"],
    [authApi.acceptInvitation, { token }, "accept"],
  ]) {
    assert.deepEqual(endpoint.query(body), {
      method: "POST",
      url: `user-invitations/${path}`,
      body,
    })
  }
  assert.equal(authApi.inspectInvitation.keepUnusedDataFor, 0)
  const body = {
    email: "invited@example.test",
    portalOrigin: "https://portal.example.test",
  }
  assert.deepEqual(userManagementApi.inviteUser.query(body), {
    method: "POST",
    url: "user-invitations",
    body,
  })
})

test("invitation management lists by status and resends or revokes by id, never exposing the link", () => {
  const id = "0196f2a4-7c1e-7a10-9b3c-2f6d8e4a1b20"
  const list = userManagementApi.listInvitations.query({
    page: 1,
    pageSize: 10,
    status: "Pending",
  })
  assert.equal(list.url, "user-invitations")
  assert.equal(list.params.status, "Pending")
  assert.deepEqual(userManagementApi.resendInvitation.query(id), {
    method: "POST",
    url: `user-invitations/${id}/resend`,
  })
  assert.equal(userManagementApi.revokeInvitation.query(id).method, "DELETE")
  assert.equal(
    userManagementApi.revokeInvitation.query(id).url,
    `user-invitations/${id}`
  )
  assert.throws(() => userManagementApi.resendInvitation.query("not-an-id"))
  assert.deepEqual(
    userManagementApi.inviteUser.invalidatesTags,
    userManagementApi.listInvitations.providesTags
  )

  const item = {
    id,
    email: "invited@example.test",
    status: "Expired",
    invitedAt: "2026-11-16T10:00:00Z",
    sentAt: null,
    expiresAt: "2026-11-18T10:00:00Z",
    acceptedAt: null,
    joinedAt: null,
  }
  assert.equal(
    management.userInvitationListItemSchema.parse(item).status,
    "Expired"
  )
  // Someone who signed up without the link shows as a member, with the date they joined.
  const joined = management.userInvitationListItemSchema.parse({
    ...item,
    status: "Joined",
    joinedAt: "2026-11-17T08:00:00Z",
  })
  assert.equal(joined.status, "Joined")
  assert.throws(() =>
    management.userInvitationListItemSchema.parse({
      ...item,
      joinedAt: undefined,
    })
  )
  assert.throws(() =>
    management.userInvitationListItemSchema.parse({
      ...item,
      status: "Revoked",
    })
  )
  assert.throws(() =>
    management.invitationListQuerySchema.parse({ status: "Unknown" })
  )
})

const { baseApi } = await import(
  await moduleUrl("../src/shared/api/baseApi.ts", {
    "@trungpq15/lumora-core-web/shared/api/authEvents": inlineModule(
      "export const authSessionExpiredEvent = 'expired';"
    ),
    "@trungpq15/lumora-core-web/shared/config/clientEnv": inlineModule(
      "export const clientEnv = { apiBaseUrl: 'http://localhost:5091/api/' };"
    ),
    "@trungpq15/lumora-core-web/shared/api/endpointPaths": endpointUrl,
    "@trungpq15/lumora-core-web/shared/api/requestBuilders": requestsUrl,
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
)
const transportApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    inviteTransport: build.mutation({
      query: (url) => ({ url, method: "POST", body: { token } }),
    }),
  }),
})

test("unauthenticated invitation acceptance surfaces its error instead of refreshing or redirecting away", async (t) => {
  const calls = []
  t.mock.method(globalThis, "fetch", async (request) => {
    calls.push(new URL(request.url).pathname)
    return new Response(
      JSON.stringify({
        code: "UNAUTHORIZED",
        message: "Sign in with the invited account.",
      }),
      {
        status: 401,
        headers: { "Content-Type": "application/json" },
      }
    )
  })
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  })
  t.after(() => store.dispatch(baseApi.util.resetApiState()))
  await assert.rejects(
    store
      .dispatch(
        transportApi.endpoints.inviteTransport.initiate(
          "user-invitations/accept"
        )
      )
      .unwrap()
  )
  assert.deepEqual(calls, ["/api/user-invitations/accept"])
})
