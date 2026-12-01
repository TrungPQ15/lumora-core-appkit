import assert from "node:assert/strict"
import { test } from "node:test"
import {
  datasourceLabel,
  layoutModel,
  linkView,
  objectTypeViews,
  sqlTables,
} from "../src/features/ontologyManagement/model/ontologyModelView.ts"

const definitions = {
  valueTypes: [],
  objectTypes: [
    {
      apiName: "strategicAccount",
      displayName: "Strategic Account",
      primaryKeyProperty: "groupId",
      titleProperty: "accountName",
      groups: ["Sales"],
      status: "Active",
      properties: [
        { apiName: "accountName", displayName: "account_name" },
        { apiName: "groupId", displayName: "group_id", visibility: "Hidden" },
        { apiName: "signedTcvYtd", displayName: "signed_tcv_ytd" },
      ],
    },
    {
      apiName: "customer",
      displayName: "Customer",
      primaryKeyProperty: "customerId",
      titleProperty: "customerName",
      groups: ["Sales"],
      properties: [{ apiName: "customerId", displayName: "customer_id" }],
    },
  ],
  linkTypes: [
    {
      apiName: "customerStrategicAccount",
      cardinality: "OneToMany",
      foreignKeyProperty: "customerGroupId",
      source: {
        objectType: "strategicAccount",
        apiName: "customers",
        displayName: "Customer",
      },
      target: {
        objectType: "customer",
        apiName: "strategicAccount",
        displayName: "strategic_account",
      },
    },
  ],
  actionTypes: [],
  functions: [],
  datasources: [
    {
      objectType: "strategicAccount",
      kind: "Sql",
      source: "StrategicAccount",
      primaryKeyField: "group_id",
      sqlSources: [
        {
          name: "StrategicAccount",
          query: "SELECT 1",
          keyColumns: ["group_id"],
        },
        {
          name: "MetricSignedTcvYtd",
          query: "SELECT 2",
          keyColumns: ["group_id"],
        },
      ],
      mappings: [
        { sourceField: "account_name", property: "accountName" },
        {
          sourceField: "signed_tcv_ytd",
          property: "signedTcvYtd",
          sourceName: "MetricSignedTcvYtd",
        },
      ],
    },
  ],
}

test("object type views hide key columns, name backing columns and list both link sides", () => {
  const [customer, account] = objectTypeViews(definitions)
  assert.equal(customer.type.apiName, "customer")
  assert.equal(customer.datasource, null)
  assert.deepEqual(
    account.properties.map((property) => property.apiName),
    ["accountName", "signedTcvYtd"]
  )
  assert.equal(account.columns.get("accountName"), "account_name")
  assert.equal(
    account.columns.get("signedTcvYtd"),
    "MetricSignedTcvYtd.signed_tcv_ytd"
  )
  assert.equal(account.links.length, 1)
  assert.equal(customer.links.length, 1)
  assert.equal(datasourceLabel(account.datasource), "SQL · StrategicAccount")
})

test("links read from the pointing type to the type it points at", () => {
  const names = new Map([
    ["strategicAccount", "Strategic Account"],
    ["customer", "Customer"],
  ])
  assert.deepEqual(linkView(definitions.linkTypes[0], names), {
    name: "strategic_account",
    from: "Customer",
    to: "Strategic Account",
    foreignKey: "customerGroupId",
  })
})

test("lineage lists the tables a query reads, without its own CTE names or subqueries", () => {
  assert.deepEqual(
    sqlTables(
      `SELECT t."a" FROM sales.customer_group t JOIN sales.daily_snapshot p ON p.id = t.id WHERE x`
    ),
    ["sales.customer_group", "sales.daily_snapshot"]
  )
  assert.deepEqual(
    sqlTables(
      `SELECT v.x FROM (WITH a AS (SELECT max(d) FROM sales.fact p), m AS (SELECT 1 FROM "sales"."customer" c) SELECT * FROM a JOIN m ON true) v`
    ),
    ["sales.fact", "sales.customer"]
  )
  // Functions, EXTRACT(… FROM column), LATERAL and alias-qualified columns are not tables.
  assert.deepEqual(
    sqlTables(`WITH a AS (SELECT max(d) AS as_of FROM sales.daily_snapshot p), as_of AS (SELECT 1)
    SELECT CAST(EXTRACT(YEAR FROM as_of) AS integer), x FROM a JOIN LATERAL unnest(c.d) u ON true
    JOIN sales.opportunity o ON o.id = 1, jsonb_array_elements_text(o.codes) labels WHERE trim(BOTH FROM o.name) <> '' AND k.d IN (SELECT 1 FROM m.asof)`),
    ["sales.daily_snapshot", "sales.opportunity"]
  )
})

test("the canvas layout is deterministic, inside the area and keeps nodes apart", () => {
  const ids = Array.from({ length: 21 }, (_, i) => `t${i}`)
  const edges = ids.slice(1).map((id, i) => [id, `t${i % 3}`])
  const first = layoutModel(ids, edges, 1600, 1000)
  assert.deepEqual(layoutModel(ids, edges, 1600, 1000), first)
  for (const node of first)
    assert.ok(
      node.x >= 100 && node.x <= 1500 && node.y >= 45 && node.y <= 955,
      `${node.id} ${node.x},${node.y}`
    )
  let closest = Infinity
  for (let i = 0; i < first.length; i++)
    for (let j = i + 1; j < first.length; j++)
      closest = Math.min(
        closest,
        Math.hypot(first[i].x - first[j].x, first[i].y - first[j].y)
      )
  assert.ok(closest > 60, `closest pair ${closest}`)
  for (let i = 0; i < first.length; i++)
    for (let j = i + 1; j < first.length; j++)
      assert.ok(
        Math.abs(first[i].x - first[j].x) >= 190 ||
          Math.abs(first[i].y - first[j].y) >= 75,
        `${first[i].id} overlaps ${first[j].id}`
      )
  assert.deepEqual(layoutModel([], []), [])
})
