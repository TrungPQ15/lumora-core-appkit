import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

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
  return `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
}

const contracts = await moduleUrl(
  "../src/features/tenantManagement/model/tenantContracts.ts"
)
const { categoryDraftError, moveDraft, removedAgentCount } = await import(
  await moduleUrl(
    "../src/features/tenantManagement/model/tenantAgentCategories.ts",
    { "./tenantContracts": contracts }
  )
)
const {
  tenantAgentSettingsSchema,
  updateTenantAgentCategoriesSchema,
  updateTenantAgentPersonalPluginsSchema,
} = await import(contracts)

const id = (n) => `11111111-1111-4111-8111-${String(n).padStart(12, "0")}`
const drafts = [
  { key: "a", id: id(1), name: "General" },
  { key: "b", id: id(2), name: "Rentals" },
  { key: "c", id: null, name: "Repairs" },
]

test("rows move one place and stay put at the ends", () => {
  assert.deepEqual(
    moveDraft(drafts, 1, -1).map((draft) => draft.key),
    ["b", "a", "c"]
  )
  assert.deepEqual(
    moveDraft(drafts, 1, 1).map((draft) => draft.key),
    ["a", "c", "b"]
  )
  assert.deepEqual(
    moveDraft(drafts, 0, -1).map((draft) => draft.key),
    ["a", "b", "c"]
  )
  assert.deepEqual(
    moveDraft(drafts, 2, 1).map((draft) => draft.key),
    ["a", "b", "c"]
  )
})

test("removing a saved category counts the agents that lose it", () => {
  const saved = [
    { id: id(1), name: "General", sortOrder: 0, agentCount: 4 },
    { id: id(2), name: "Rentals", sortOrder: 1, agentCount: 2 },
  ]
  assert.equal(removedAgentCount(saved, drafts), 0)
  assert.equal(
    removedAgentCount(
      saved,
      drafts.filter((draft) => draft.key !== "b")
    ),
    2
  )
  assert.equal(removedAgentCount(saved, []), 6)
})

test("the list is checked like the API: names required, short, and unique ignoring case", () => {
  assert.equal(categoryDraftError(drafts), null)
  assert.equal(
    categoryDraftError([...drafts, { key: "d", id: null, name: "  " }]),
    "tenants.agentNameInvalid"
  )
  assert.equal(
    categoryDraftError([
      ...drafts,
      { key: "d", id: null, name: "x".repeat(61) },
    ]),
    "tenants.agentNameInvalid"
  )
  assert.equal(
    categoryDraftError([...drafts, { key: "d", id: null, name: " rentals " }]),
    "tenants.agentNameDuplicate"
  )
  assert.equal(
    categoryDraftError(
      Array.from({ length: 51 }, (_, n) => ({
        key: `k${n}`,
        id: null,
        name: `C${n}`,
      }))
    ),
    "tenants.agentTooMany"
  )
})

test("settings accept 'every tool' as null and the save body keeps order and ids", () => {
  const settings = {
    tenantId: id(9),
    categories: [{ id: id(1), name: "General", sortOrder: 0, agentCount: 1 }],
    allowedFunctions: null,
    functions: [
      {
        apiName: "files.analyze",
        displayName: "File analysis",
        description: "Run Python.",
        kind: "ProviderHosted",
      },
    ],
    personalPluginLimit: 5,
  }
  assert.equal(tenantAgentSettingsSchema.parse(settings).allowedFunctions, null)
  assert.equal(
    updateTenantAgentPersonalPluginsSchema.safeParse({ limit: 0 }).success,
    true
  )
  assert.equal(
    updateTenantAgentPersonalPluginsSchema.safeParse({ limit: 10 }).success,
    true
  )
  assert.equal(
    updateTenantAgentPersonalPluginsSchema.safeParse({ limit: 11 }).success,
    false
  )
  const body = updateTenantAgentCategoriesSchema.parse({
    categories: [
      { id: null, name: " Repairs " },
      { id: id(1), name: "General" },
    ],
  })
  assert.deepEqual(body.categories, [
    { id: null, name: "Repairs" },
    { id: id(1), name: "General" },
  ])
})
