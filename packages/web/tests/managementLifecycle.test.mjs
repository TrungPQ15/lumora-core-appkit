import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

const inlineModule = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
async function moduleUrl(path, imports = {}) {
  const source = await readFile(new URL(path, import.meta.url), "utf8")
  return inlineModule(
    ts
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
  )
}

const id = "11111111-1111-4111-8111-111111111111"
const pagination = await moduleUrl("../src/shared/api/paginationContracts.ts")
const identity = await moduleUrl("../src/shared/api/identityContracts.ts")
const contracts = await moduleUrl(
  "../src/features/userManagement/model/userManagementContracts.ts",
  {
    "@trungpq15/lumora-core-web/shared/api/paginationContracts": pagination,
    "@trungpq15/lumora-core-web/shared/api/identityContracts": identity,
  }
)
const endpoints = await moduleUrl("../src/shared/api/endpointPaths.ts")
const requests = await moduleUrl("../src/shared/api/requestBuilders.ts")
const fakeApi = inlineModule(`
  export const ApiTag = { Users: "Users", UserRoles: "UserRoles", Roles: "Roles" };
  export const ApiTagId = { List: "LIST" };
  export const baseApi = {
    injectEndpoints: ({ endpoints }) => endpoints({ query: value => value, mutation: value => value }),
  };
`)
const { userManagementApi } = await import(
  await moduleUrl("../src/features/userManagement/api/userManagementApi.ts", {
    "@trungpq15/lumora-core-web/shared/api/baseApi": fakeApi,
    "@trungpq15/lumora-core-web/shared/api/endpointPaths": endpoints,
    "@trungpq15/lumora-core-web/shared/api/requestBuilders": requests,
    "@trungpq15/lumora-core-web/features/userManagement/model/userManagementContracts":
      contracts,
  })
)

test("user lifecycle requests validate IDs, use separate routes and invalidate the live list", () => {
  for (const [action, method, suffix] of [
    ["activateUser", "POST", "/activate"],
    ["deactivateUser", "POST", "/deactivate"],
    ["deleteUser", "DELETE", ""],
  ]) {
    assert.deepEqual(userManagementApi[action].query(id), {
      method,
      url: `users/${id}${suffix}`,
    })
    assert.throws(() => userManagementApi[action].query("invalid"))
    assert.deepEqual(userManagementApi[action].invalidatesTags, [
      { type: "Users", id: "LIST" },
    ])
  }
})

const user = {
  id,
  email: "member@example.test",
  firstName: null,
  lastName: null,
  isActive: true,
  isVerified: true,
}
const { managedUserResponseSchema } = await import(contracts)
test("administrative account status must come from the API, never a fabricated default", () => {
  assert.deepEqual(managedUserResponseSchema.parse(user), user)
  const oldProfile = { id, email: user.email, firstName: null, lastName: null }
  assert.throws(() => managedUserResponseSchema.parse(oldProfile))
})

const permissionUrl = await moduleUrl(
  "../src/features/accessControl/model/permissionCodes.ts"
)
const helpersUrl = await moduleUrl(
  "../src/features/accessControl/model/permissionHelpers.ts",
  {
    "@trungpq15/lumora-core-web/features/accessControl/model/permissionCodes":
      permissionUrl,
  }
)
const accessUrl = inlineModule(
  `export * from "${permissionUrl}"; export * from "${helpersUrl}";`
)
const mutations = inlineModule(`
  const mutation = () => [() => { throw new Error("Unexpected request during render"); }, { isLoading: false }];
  export const useActivateUserMutation = mutation;
  export const useDeactivateUserMutation = mutation;
  export const useDeleteUserMutation = mutation;
  export const useActivateRoleMutation = mutation;
  export const useDeactivateRoleMutation = mutation;
`)
const { userLifecycleOptions } = await import(
  await moduleUrl(
    "../src/features/userManagement/model/userLifecycleOptions.ts",
    {
      "@trungpq15/lumora-core-web/features/accessControl": accessUrl,
    }
  )
)
const options = (permissions, account = user, actorId = "other") =>
  userLifecycleOptions(account, { id: actorId, permissions })

test("Manage alone only removes people from the tenant; exact permission selects only its action", () => {
  assert.deepEqual(options(["CAN_MANAGE_USER"]), {
    status: null,
    leave: { disabledReason: undefined },
    remove: null,
  })
  assert.equal(
    options(["CAN_MANAGE_USER"], user, id).leave.disabledReason,
    "lifecycle.selfBlocked"
  )
  const deactivate = options(["CAN_DEACTIVATE_USER"])
  assert.deepEqual(deactivate.status, {
    action: "deactivate",
    disabledReason: undefined,
  })
  assert.equal(deactivate.remove, null)
  assert.equal(deactivate.leave, null)
  // Roles per tenant: a suspended membership is reactivated; invited people have no status action.
  assert.equal(
    options(["CAN_ACTIVATE_USER"], {
      ...user,
      isActive: false,
      membershipStatus: "Suspended",
    }).status.action,
    "activate"
  )
  assert.equal(
    options(["CAN_ACTIVATE_USER", "CAN_DEACTIVATE_USER"], {
      ...user,
      membershipStatus: "Invited",
    }).status,
    null
  )
  assert.deepEqual(
    options(["CAN_ACTIVATE_USER"], { ...user, isActive: false }).status,
    { action: "activate", disabledReason: undefined }
  )
  assert.equal(options(["CAN_ACTIVATE_USER"]).status, null)
})

test("only deleting yourself is blocked; any other account can be moved to the trash (deactivated there)", () => {
  assert.deepEqual(options(["CAN_DELETE_USER"]).remove, {
    disabledReason: undefined,
  })
  assert.equal(
    options(["CAN_DELETE_USER"], { ...user, isActive: false }, id).remove
      .disabledReason,
    "lifecycle.selfBlocked"
  )
  assert.equal(
    options(["CAN_DEACTIVATE_USER"], user, id).status.disabledReason,
    "lifecycle.selfBlocked"
  )
  assert.deepEqual(
    options(["CAN_DELETE_USER"], { ...user, isActive: false }).remove,
    { disabledReason: undefined }
  )
})

test("unverified accounts cannot be administratively activated to bypass email verification", () => {
  assert.equal(
    options(["CAN_ACTIVATE_USER"], {
      ...user,
      isActive: false,
      isVerified: false,
    }).status,
    null
  )
})

const roleContracts = await moduleUrl(
  "../src/features/accessControl/model/accessControlContracts.ts",
  {
    "@trungpq15/lumora-core-web/shared/api/paginationContracts": pagination,
  }
)
const { accessControlApi } = await import(
  await moduleUrl("../src/features/accessControl/api/accessControlApi.ts", {
    "@trungpq15/lumora-core-web/shared/api/baseApi": fakeApi,
    "@trungpq15/lumora-core-web/shared/api/endpointPaths": endpoints,
    "@trungpq15/lumora-core-web/shared/api/requestBuilders": requests,
    "@trungpq15/lumora-core-web/features/accessControl/model/accessControlContracts":
      roleContracts,
  })
)

test("role status actions have separate routes, integer validation and live-list invalidation", async () => {
  for (const [action, suffix] of [
    ["activateRole", "activate"],
    ["deactivateRole", "deactivate"],
  ]) {
    assert.deepEqual(accessControlApi[action].query(1), {
      method: "POST",
      url: `roles/1/${suffix}`,
    })
    assert.throws(() => accessControlApi[action].query(0))
    assert.throws(() => accessControlApi[action].query(1.5))
    assert.deepEqual(accessControlApi[action].invalidatesTags, [
      { type: "Roles", id: "LIST" },
    ])
  }
  const { roleResponseSchema } = await import(roleContracts)
  assert.throws(() =>
    roleResponseSchema.parse({
      id: 1,
      name: "Admin",
      description: "",
      permissions: [],
    })
  )
})

const { RoleLifecycleAction } = await import(
  await moduleUrl(
    "../src/features/accessControl/components/roleLifecycleAction.tsx",
    {
      "@trungpq15/lumora-core-web/components/controls": import.meta
        .resolve("@trungpq15/lumora-ui"),
      "@trungpq15/lumora-core-web/features/auth": inlineModule(
        `export const useAuthSession = () => globalThis.__managementLifecycle;`
      ),
      "@trungpq15/lumora-core-web/shared/api/apiError": inlineModule(
        `export const getApiErrorMessage = (_error, fallback) => fallback;`
      ),
      "@trungpq15/lumora-core-web/shared/i18n/useLocale": inlineModule(
        `export const useLocale = () => ({ t: key => key });`
      ),
      "../api/accessControlApi": mutations,
      "../model/permissionHelpers": helpersUrl,
      "../model/permissionCodes": permissionUrl,
    }
  )
)

test("role status buttons require exact permissions and allow system-role requests for backend last-admin validation", () => {
  const role = {
    id: 1,
    name: "SuperAdmin",
    description: "",
    permissions: [],
    isActive: true,
  }
  globalThis.__managementLifecycle = {
    permissions: ["CAN_UPDATE_ROLE", "CAN_ASSIGN_ROLE"],
  }
  assert.equal(
    renderToStaticMarkup(createElement(RoleLifecycleAction, { role })),
    ""
  )
  globalThis.__managementLifecycle = { permissions: ["CAN_DEACTIVATE_ROLE"] }
  const html = renderToStaticMarkup(
    createElement(RoleLifecycleAction, { role })
  )
  assert.match(html, /aria-label="lifecycle.deactivate: SuperAdmin"/)
  assert.doesNotMatch(
    html.match(/<button[^>]*>/)?.[0] ?? "",
    / disabled(?:=|[ >])/
  )
  globalThis.__managementLifecycle = { permissions: ["CAN_ACTIVATE_ROLE"] }
  assert.match(
    renderToStaticMarkup(
      createElement(RoleLifecycleAction, { role: { ...role, isActive: false } })
    ),
    /aria-label="lifecycle.activate: SuperAdmin"/
  )
})

test("all locale catalogs retain matching keys and translated role lifecycle guidance", async () => {
  const catalogs = await Promise.all(
    ["en", "vi", "ja", "zh", "ko"].map(
      async (locale) =>
        (
          await import(
            await moduleUrl(`../src/shared/i18n/locales/${locale}.ts`)
          )
        )[locale]
    )
  )
  for (const catalog of catalogs) {
    assert.deepEqual(
      Object.keys(catalog).sort(),
      Object.keys(catalogs[0]).sort()
    )
    assert.ok(catalog["lifecycle.roleStatusHelp"].trim())
  }
})
