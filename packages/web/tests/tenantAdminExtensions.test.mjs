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

const stub = `data:text/javascript;base64,${Buffer.from("export const pagedResultSchema = () => null;").toString("base64")}`
const departmentContracts = await moduleUrl(
  "../src/features/departments/model/departmentContracts.ts",
  { "@trungpq15/lumora-core-web/shared/api/paginationContracts": stub }
)
const { flattenTree, pathOf, selfAndDescendants } = await import(
  await moduleUrl("../src/features/departments/model/departmentTree.ts", {
    "./departmentContracts": departmentContracts,
  })
)
const { personName } = await import(departmentContracts)
const { contentIssues, insertVariable, placeholdersIn } = await import(
  await moduleUrl(
    "../src/features/emailTemplates/model/emailTemplateContracts.ts"
  )
)
const { targetSize } = await import(
  await moduleUrl("../src/shared/lib/brandingImage.ts")
)
const { isValidTenantHost, normalizeTenantHost } = await import(
  await moduleUrl("../src/features/tenantManagement/model/tenantContracts.ts")
)

const department = (id, name, parentId = null) => ({
  id,
  name,
  parentId,
  description: null,
  memberCount: 0,
  createdAt: "",
  updatedAt: "",
})
const departments = [
  department("s", "Sales"),
  department("r", "Repairs"),
  department("n", "North", "s"),
  department("h", "Hanoi", "n"),
  department("e", "East", "s"),
]

test("departments list in tree order with depth, and a department never moves under itself or below", () => {
  assert.deepEqual(
    flattenTree(departments).map(
      (node) => `${"-".repeat(node.depth)}${node.name}`
    ),
    ["Repairs", "Sales", "-East", "-North", "--Hanoi"]
  )
  assert.equal(
    flattenTree(departments).find((node) => node.id === "s").childCount,
    2
  )
  assert.deepEqual([...selfAndDescendants(departments, "s")].sort(), [
    "e",
    "h",
    "n",
    "s",
  ])
  assert.deepEqual(pathOf(departments, "h"), ["Sales", "North", "Hanoi"])
  assert.equal(
    personName({ firstName: null, lastName: null, email: "lan@example.test" }),
    "lan@example.test"
  )
})

test("email content variables are found, checked against the email and inserted at the cursor", () => {
  assert.deepEqual(
    placeholdersIn("Hi {{ workspace_name }}, {{accept_url}} {{accept_url}}"),
    ["workspace_name", "accept_url"]
  )
  const variables = [
    { name: "accept_url", required: true, mustAppear: true, sample: "" },
    { name: "workspace_name", required: true, mustAppear: false, sample: "" },
  ]
  assert.deepEqual(
    contentIssues(variables, {
      subject: "{{nope}}",
      preheader: "",
      body: "<p>Hello</p>",
    }),
    { unknown: ["nope"], missing: ["accept_url"] }
  )
  assert.deepEqual(
    contentIssues(variables, {
      subject: "Hi",
      preheader: "",
      body: "{{accept_url}}",
    }),
    { unknown: [], missing: [] }
  )
  assert.deepEqual(insertVariable("Hello !", 6, 6, "workspace_name"), {
    text: "Hello {{workspace_name}}!",
    cursor: 24,
  })
  assert.deepEqual(insertVariable("Hello there", 6, 11, "x"), {
    text: "Hello {{x}}",
    cursor: 11,
  })
})

test("avatars become a centred 256 px square and logos keep their shape within 512 px", () => {
  assert.deepEqual(targetSize("avatar", 800, 600), {
    width: 256,
    height: 256,
    crop: { x: 100, y: 0, size: 600 },
  })
  assert.deepEqual(targetSize("logo", 1024, 256), {
    width: 512,
    height: 128,
    crop: null,
  })
  assert.deepEqual(targetSize("logo", 200, 100), {
    width: 200,
    height: 100,
    crop: null,
  })
})

test("pasted addresses become host names and only real hosts are accepted", () => {
  assert.equal(
    normalizeTenantHost(" https://Staging.Example.com/app?x=1 "),
    "staging.example.com"
  )
  assert.equal(normalizeTenantHost("localhost:3000"), "localhost:3000")
  assert.equal(isValidTenantHost("localhost"), true)
  assert.equal(isValidTenantHost("staging.example.com"), true)
  assert.equal(isValidTenantHost("localhost:3000"), true)
  assert.equal(isValidTenantHost("not a host"), false)
  assert.equal(isValidTenantHost("-bad.example.com"), false)
})

const { personDisplayName, personSublineText } = await import(
  await moduleUrl("../src/features/people/model/personText.ts")
)

test("the line under a name shows department paths, then the email", () => {
  assert.equal(
    personSublineText("pqtrung@example.test", ["LHMC.LHO"]),
    "LHMC.LHO | pqtrung@example.test"
  )
  assert.equal(
    personSublineText("pqtrung@example.test", ["LHMC", "Repairs"]),
    "LHMC, Repairs | pqtrung@example.test"
  )
  assert.equal(
    personSublineText("pqtrung@example.test", []),
    "pqtrung@example.test"
  )
  assert.equal(
    personSublineText("pqtrung@example.test", undefined),
    "pqtrung@example.test"
  )
  assert.equal(
    personDisplayName({
      firstName: "Trung",
      lastName: "Pham",
      email: "pqtrung@example.test",
    }),
    "Trung Pham"
  )
  assert.equal(
    personDisplayName({ fullName: " ", email: "pqtrung@example.test" }),
    "pqtrung@example.test"
  )
})
