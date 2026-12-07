import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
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

const agentId = "11111111-1111-4111-8111-111111111111"
const userId = "22222222-2222-4222-8222-222222222222"
const fakeApi = inlineModule(`
  export const ApiTag = { Agents: "Agents", ChatSessions: "ChatSessions" };
  export const ApiTagId = { List: "LIST" };
  export const baseApi = {
    injectEndpoints: ({ endpoints }) => ({ endpoints: endpoints({ query: value => value, mutation: value => value }) }),
  };
`)
const fakeQuery = inlineModule(`
  export const runAiSdkQuery = (_baseQuery, _api, _extra, call) => call(globalThis.__agentClient);
`)
const { agentManagementApi } = await import(
  await moduleUrl("../src/features/agentManagement/api/agentManagementApi.ts", {
    "@trungpq15/lumora-core-web/shared/api/baseApi": fakeApi,
    "@trungpq15/lumora-core-web/shared/api/aiSdkQuery": fakeQuery,
  })
)
const endpoints = agentManagementApi.endpoints

function recordingClient() {
  const calls = []
  const record =
    (name) =>
    (...args) => {
      calls.push([name, ...args])
      return Promise.resolve(name)
    }
  globalThis.__agentClient = {
    agentMembers: {
      list: record("list"),
      listCandidates: record("listCandidates"),
      add: record("add"),
      updateRole: record("updateRole"),
      remove: record("remove"),
    },
  }
  return calls
}

test("agent member endpoints call the SDK with the agent, member and permissions (or an earlier role)", async () => {
  const calls = recordingClient()
  await endpoints.listAgentMembers.queryFn(agentId)
  await endpoints.listAgentMemberCandidates.queryFn({ agentId, search: "" })
  await endpoints.listAgentMemberCandidates.queryFn({ agentId, search: "ann" })
  await endpoints.addAgentMember.queryFn({ agentId, userId, role: "Use" })
  await endpoints.updateAgentMemberRole.queryFn({
    agentId,
    userId,
    role: "Manage",
  })
  await endpoints.updateAgentMemberRole.queryFn({
    agentId,
    userId,
    permissions: ["AGENT_USE", "AGENT_SHARE"],
  })
  await endpoints.removeAgentMember.queryFn({ agentId, userId })

  assert.deepEqual(calls, [
    ["list", agentId],
    ["listCandidates", agentId, {}],
    ["listCandidates", agentId, { search: "ann" }],
    ["add", agentId, { userId, role: "Use" }],
    ["updateRole", agentId, userId, { role: "Manage", permissions: undefined }],
    [
      "updateRole",
      agentId,
      userId,
      { role: undefined, permissions: ["AGENT_USE", "AGENT_SHARE"] },
    ],
    ["remove", agentId, userId],
  ])
})

test("member changes refresh that agent's members, and leaving also refreshes the agent list", () => {
  const members = { type: "Agents", id: `MEMBERS-${agentId}` }
  assert.deepEqual(
    endpoints.listAgentMembers.providesTags(undefined, undefined, agentId),
    [members]
  )
  assert.deepEqual(
    endpoints.addAgentMember.invalidatesTags(undefined, undefined, { agentId }),
    [members]
  )
  assert.deepEqual(
    endpoints.updateAgentMemberRole.invalidatesTags(undefined, undefined, {
      agentId,
    }),
    [members]
  )
  assert.deepEqual(
    endpoints.removeAgentMember.invalidatesTags(undefined, undefined, {
      agentId,
    }),
    [members, { type: "Agents", id: "LIST" }]
  )
})

test("the agent catalog lets agent roles, not only tenant-wide permissions, drive row actions", async () => {
  // Since 2026-11-20 the rights are shared by the list and the agent page, and the editor has its own file.
  const page = await readFile(
    new URL(
      "../src/features/agentManagement/components/agentCatalogPage.tsx",
      import.meta.url
    ),
    "utf8"
  )
  const rights = await readFile(
    new URL(
      "../src/features/agentManagement/model/agentRights.ts",
      import.meta.url
    ),
    "utf8"
  )
  const editor = await readFile(
    new URL(
      "../src/features/agentManagement/components/agentEditorForm.tsx",
      import.meta.url
    ),
    "utf8"
  )
  const menu = await readFile(
    new URL(
      "../src/features/navigation/model/navigationCatalog.ts",
      import.meta.url
    ),
    "utf8"
  )

  assert.match(page, /const rights = useAgentRights\(\)/)
  assert.match(rights, /update: canUpdate \|\| manages/)
  assert.match(
    rights,
    /delete: canDelete \|\| agent\?\.access\?\.canDelete === true/
  )
  assert.match(
    rights,
    /manageMembers: canUpdate \|\| agent\?\.access\?\.canManageMembers === true/
  )
  assert.match(
    editor,
    // Whitespace-tolerant: the formatter may break the call over lines.
    /useState<AgentVisibility>\(\s*\(\) => agent\?\.visibility \?\? AgentVisibility\.Private\s*\)/
  )
  assert.match(
    menu,
    // Within the same menu entry (no closing brace in between), across its lines.
    /href: "\/agents",[^}]*requiredPermissions: \[PermissionCode\.AgentView, PermissionCode\.AgentChat\]/
  )
})
