import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

const source = await readFile(
  new URL(
    "../src/features/userManagement/model/roleAuthority.ts",
    import.meta.url
  ),
  "utf8"
)
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText
const { roleAuthority } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
)

const role = (id, codes, isActive = true) => ({
  id,
  isActive,
  permissions: codes.map((code) => ({ code })),
})
const member = role(1, ["CAN_CHAT_AGENT"])
const owner = role(2, [
  "CAN_CHAT_AGENT",
  "CAN_ASSIGN_ROLE",
  "CAN_DELETE_TENANT",
])
const superAdmin = role(3, ["CAN_MANAGE_PLATFORM_ROLES", "CAN_CREATE_TENANT"])
const roles = [member, owner, superAdmin]
// 2026-12-19 report: someone with "Manage roles" (and even "Manage platform roles") but nothing else.
const helper = [
  "CAN_CHAT_AGENT",
  "CAN_ASSIGN_ROLE",
  "CAN_MANAGE_PLATFORM_ROLES",
]

test("a role is offered only to someone holding all of its permissions", () => {
  const self = roleAuthority(helper, roles, [member.id], true)
  assert.equal(self.isAboveCaller, false)
  assert.equal(self.canChangeRole(member), true)
  assert.equal(self.canChangeRole(owner), false)
  assert.equal(self.canChangeRole(superAdmin), false)
})

test("a person holding more than the caller is read-only, unless the extra role is switched off", () => {
  const admin = roleAuthority(helper, roles, [superAdmin.id], false)
  assert.equal(admin.isAboveCaller, true)
  assert.equal(admin.canChangeRole(member), false)

  const offRoles = [member, owner, { ...superAdmin, isActive: false }]
  assert.equal(roleAuthority(helper, offRoles, [3], false).isAboveCaller, false)
  // Roles the caller cannot see are left to the server.
  assert.equal(
    roleAuthority(helper, [member], [99], false).isAboveCaller,
    false
  )
})

test("someone holding everything may change anything", () => {
  const all = roles.flatMap((item) => item.permissions.map(({ code }) => code))
  const authority = roleAuthority(all, roles, [superAdmin.id], false)
  assert.equal(authority.isAboveCaller, false)
  assert.ok(roles.every((item) => authority.canChangeRole(item)))
})
