import assert from "node:assert/strict"
import { test } from "node:test"
import {
  buildObjectRequest,
  filterValue,
  followableLinks,
  formatFileSize,
  formatObjectValue,
  operatorsFor,
  propertyBaseType,
  sourceFileProblem,
  visibleDefinitions,
} from "../src/features/ontologyManagement/model/ontologyObjects.ts"
import { objectCitationHref } from "../src/features/agentChat/model/citationMarkdown.ts"

const project = {
  apiName: "estimateProject",
  displayName: "Estimate project",
  primaryKeyProperty: "projectCode",
  titleProperty: "name",
  properties: [
    { apiName: "projectCode", displayName: "Code", baseType: "String" },
    { apiName: "name", displayName: "Name", baseType: "String" },
    { apiName: "contractValue", displayName: "Value", valueType: "money" },
    { apiName: "submittedOn", displayName: "Submitted", baseType: "Date" },
    { apiName: "tags", displayName: "Tags", baseType: "String", isArray: true },
    { apiName: "officeCode", displayName: "Office", baseType: "String" },
  ],
}
const office = {
  apiName: "office",
  displayName: "Office",
  primaryKeyProperty: "officeCode",
  titleProperty: "name",
  properties: [],
}
const definitions = {
  valueTypes: [{ apiName: "money", displayName: "Money", baseType: "Decimal" }],
  objectTypes: [office, project],
  linkTypes: [
    {
      apiName: "officeProjects",
      cardinality: "OneToMany",
      foreignKeyProperty: "officeCode",
      source: {
        objectType: "office",
        apiName: "projects",
        displayName: "Projects",
      },
      target: {
        objectType: "estimateProject",
        apiName: "office",
        displayName: "Office",
      },
    },
    {
      apiName: "related",
      cardinality: "ManyToMany",
      foreignKeyProperty: null,
      source: {
        objectType: "estimateProject",
        apiName: "related",
        displayName: "Related",
      },
      target: {
        objectType: "estimateProject",
        apiName: "relatedBy",
        displayName: "Related by",
      },
    },
  ],
  actionTypes: [],
  functions: [],
  datasources: [],
}

test("a property's base type comes from its value type when it has one", () => {
  assert.equal(
    propertyBaseType(definitions, project, "contractValue"),
    "Decimal"
  )
  assert.equal(propertyBaseType(definitions, project, "submittedOn"), "Date")
  assert.equal(propertyBaseType(definitions, project, "missing"), null)
})

test("operators follow the property type like the object service does", () => {
  assert.ok(operatorsFor("Decimal").includes("GreaterThan"))
  assert.ok(!operatorsFor("Decimal").includes("Contains"))
  assert.ok(operatorsFor("String").includes("Contains"))
  assert.ok(!operatorsFor("String").includes("LessThan"))
  assert.ok(!operatorsFor("Boolean").includes("GreaterThan"))
  const array = operatorsFor("String", true)
  assert.ok(array.includes("Contains") && !array.includes("GreaterThan"))
})

test("typed text becomes the request value or is rejected", () => {
  assert.equal(filterValue("Decimal", "GreaterThan", " 300 "), 300)
  assert.equal(filterValue("Decimal", "Equals", "abc"), null)
  assert.equal(filterValue("Boolean", "Equals", "true"), true)
  assert.equal(filterValue("Boolean", "Equals", "yes"), null)
  assert.deepEqual(filterValue("Decimal", "In", "95, 880"), [95, 880])
  assert.equal(filterValue("Decimal", "In", "95, x"), null)
  assert.deepEqual(filterValue("String", "In", "Won,Lost"), ["Won", "Lost"])
  assert.equal(filterValue("String", "Equals", "  "), null)
})

test("list requests carry typed filters and page by key only without a sort", () => {
  const filters = [
    { property: "contractValue", operator: "GreaterThan", value: "300" },
    { property: "submittedOn", operator: "IsNull", value: "" },
  ]
  const request = buildObjectRequest(
    definitions,
    project,
    filters,
    null,
    "P-102"
  )
  assert.deepEqual(request, {
    objectType: "estimateProject",
    filters: [
      { property: "contractValue", operator: "GreaterThan", value: 300 },
      { property: "submittedOn", operator: "IsNull" },
    ],
    limit: 25,
    after: "P-102",
  })
  const sorted = buildObjectRequest(
    definitions,
    project,
    [],
    { property: "contractValue", descending: true },
    "P-102"
  )
  assert.deepEqual(sorted.orderBy, {
    property: "contractValue",
    descending: true,
  })
  assert.equal(sorted.after, undefined)
})

test("objects follow links with a foreign key from both sides", () => {
  assert.deepEqual(followableLinks(definitions, "office"), [
    {
      name: "projects",
      displayName: "Projects",
      objectType: "estimateProject",
      many: true,
    },
  ])
  assert.deepEqual(followableLinks(definitions, "estimateProject"), [
    {
      name: "office",
      displayName: "Office",
      objectType: "office",
      many: false,
    },
  ])
})

test("many-to-many links are followable from both sides only with a join type", () => {
  const manyToMany = {
    apiName: "estimatorProjects",
    description: null,
    cardinality: "ManyToMany",
    source: {
      objectType: "estimator",
      apiName: "projects",
      displayName: "Projects",
    },
    target: {
      objectType: "estimateProject",
      apiName: "estimators",
      displayName: "Estimators",
    },
  }
  const joined = {
    ...definitions,
    linkTypes: [
      {
        ...manyToMany,
        through: {
          objectType: "assignment",
          sourceKeyProperty: "estimatorId",
          targetKeyProperty: "projectCode",
        },
      },
    ],
  }
  assert.deepEqual(followableLinks(joined, "estimator"), [
    {
      name: "projects",
      displayName: "Projects",
      objectType: "estimateProject",
      many: true,
    },
  ])
  assert.deepEqual(followableLinks(joined, "estimateProject"), [
    {
      name: "estimators",
      displayName: "Estimators",
      objectType: "estimator",
      many: true,
    },
  ])
  assert.deepEqual(
    followableLinks({ ...definitions, linkTypes: [manyToMany] }, "estimator"),
    []
  )
})

test("values, sizes and source files are shown and checked", () => {
  assert.equal(formatObjectValue(null), "")
  assert.equal(formatObjectValue(["a", "b"]), "a; b")
  assert.equal(formatObjectValue({ x: 1 }), '{"x":1}')
  assert.equal(formatObjectValue(880.5), "880.5")
  assert.equal(formatFileSize(512), "512 B")
  assert.equal(formatFileSize(2048), "2 KB")
  assert.equal(formatFileSize(3 * 1024 * 1024), "3.0 MB")
  assert.equal(
    sourceFileProblem({ name: "estimates_2026.xlsx", size: 10 }),
    null
  )
  assert.equal(sourceFileProblem({ name: "Data.CSV", size: 10 }), null)
  assert.equal(sourceFileProblem({ name: "notes.pdf", size: 10 }), "type")
  assert.equal(sourceFileProblem({ name: "a.csv", size: 0 }), "empty")
  assert.equal(
    sourceFileProblem({ name: "a.csv", size: 10 * 1024 * 1024 + 1 }),
    "size"
  )
})

test("object citations open the object in its pack; file citations have no object link", () => {
  assert.equal(
    objectCitationHref({
      kind: "Object",
      packId: "p 1",
      objectType: "estimateProject",
      objectKey: "P-101 / A",
    }),
    "/ontology/packs/p%201?tab=data&objectType=estimateProject&key=P-101+%2F+A"
  )
  assert.equal(
    objectCitationHref({
      kind: "Knowledge",
      packId: "p",
      objectType: "x",
      objectKey: "y",
    }),
    undefined
  )
  assert.equal(
    objectCitationHref({
      kind: "Object",
      packId: null,
      objectType: "x",
      objectKey: "y",
    }),
    undefined
  )
})

test("properties a policy restricts from the caller's role are not offered", () => {
  const secured = {
    ...project,
    security: {
      restrictedProperties: [
        { properties: ["contractValue"], visibleTo: ["Editor", "Owner"] },
      ],
    },
  }
  const definitions = {
    valueTypes: [],
    objectTypes: [secured],
    linkTypes: [],
    actionTypes: [],
    functions: [],
    datasources: [],
  }
  const names = (role) =>
    visibleDefinitions(definitions, role).objectTypes[0].properties.map(
      (property) => property.apiName
    )

  const all = project.properties.map((property) => property.apiName)
  const withoutValue = all.filter((name) => name !== "contractValue")
  assert.deepEqual(names("Viewer"), withoutValue)
  assert.deepEqual(names(null), withoutValue)
  assert.deepEqual(names("Editor"), all)
  // Types without a policy are returned as they are.
  assert.equal(
    visibleDefinitions({ ...definitions, objectTypes: [project] }, "Viewer")
      .objectTypes[0],
    project
  )
})
