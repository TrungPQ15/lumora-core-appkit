import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

const source = await readFile(
  new URL(
    "../src/features/navigation/model/navigationArrange.ts",
    import.meta.url
  ),
  "utf8"
)
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText
const { arrangeNavigation, defaultNavigationGroups } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
)
const links = (...hrefs) => hrefs.map((href) => ({ href }))
const shape = (entries) =>
  entries.map((entry) =>
    entry.kind === "link"
      ? entry.link.href
      : `${entry.group.id}[${entry.links.map((link) => link.href).join(",")}]`
  )

test("pages outside any group stay on their own, in menu order", () => {
  assert.deepEqual(
    shape(
      arrangeNavigation(links("/dashboard", "/chat"), defaultNavigationGroups)
    ),
    ["/dashboard", "/chat"]
  )
})

test("a group shows where its first page is, with its pages in menu order", () => {
  const groups = [
    { id: "people", label: "People", hrefs: ["/permissions", "/users"] },
  ]
  assert.deepEqual(
    shape(
      arrangeNavigation(
        links("/agents", "/users", "/ontology", "/permissions"),
        groups
      )
    ),
    ["/agents", "people[/users,/permissions]", "/ontology"]
  )
})

test("a group with one page the viewer may open shows that page alone", () => {
  assert.deepEqual(
    shape(
      arrangeNavigation(links("/users", "/ontology"), defaultNavigationGroups)
    ),
    ["/users", "/ontology"]
  )
})

test("a page listed in two groups belongs to the first", () => {
  const groups = [
    { id: "a", label: "A", hrefs: ["/x", "/y"] },
    { id: "b", label: "B", hrefs: ["/y", "/z"] },
  ]
  assert.deepEqual(shape(arrangeNavigation(links("/x", "/y", "/z"), groups)), [
    "a[/x,/y]",
    "/z",
  ])
})

test("the default groups gather people, AI and email pages", () => {
  assert.deepEqual(
    defaultNavigationGroups.map((group) => group.id),
    ["people", "ai", "email"]
  )
  assert.ok(
    defaultNavigationGroups.every((group) =>
      group.labelKey?.startsWith("nav.group.")
    )
  )
})
