import assert from "node:assert/strict"
import { test } from "node:test"
import {
  definitionApiName,
  definitionTemplate,
  definitionsOfKind,
  exportFileName,
  OntologyFileError,
  parseJsonObject,
  parseLines,
  readJsonFile,
} from "../src/features/ontologyManagement/model/ontologyEditing.ts"

test("definitions are named by their API name, datasources by their object type", () => {
  assert.equal(definitionApiName("ObjectType", { apiName: "office" }), "office")
  assert.equal(
    definitionApiName("Datasource", { objectType: "office", source: "x" }),
    "office"
  )
  const definitions = {
    valueTypes: [1],
    objectTypes: [2],
    linkTypes: [3],
    actionTypes: [4],
    functions: [5],
    datasources: [6],
  }
  assert.deepEqual(
    [
      "ValueType",
      "ObjectType",
      "LinkType",
      "ActionType",
      "Function",
      "Datasource",
    ].map((kind) => definitionsOfKind(definitions, kind)[0]),
    [1, 2, 3, 4, 5, 6]
  )
})

test("JSON templates refer to the pack's first object type", () => {
  const action = definitionTemplate("ActionType", "estimateProject")
  assert.equal(action.parameters[0].objectType, "estimateProject")
  assert.equal(action.rules[0].objectType, "estimateProject")
  assert.equal(definitionTemplate("Datasource", "office").objectType, "office")
  assert.equal(
    definitionTemplate("Function").implementationKey,
    "knowledge.search"
  )
})

test("only JSON objects are accepted as definitions and files", async () => {
  assert.deepEqual(parseJsonObject('{"apiName":"x"}'), { apiName: "x" })
  for (const text of ["[1]", "null", '"x"', "{oops"])
    assert.equal(parseJsonObject(text), null)
  assert.deepEqual(
    await readJsonFile(
      new File(['{"format":"lumora.ontology/v1"}'], "pack.json")
    ),
    { format: "lumora.ontology/v1" }
  )
  await assert.rejects(
    readJsonFile(new File(["[]"], "pack.json")),
    (error) =>
      error instanceof OntologyFileError &&
      error.code === "ONTOLOGY_FILE_INVALID"
  )
  await assert.rejects(
    readJsonFile(new File([new Uint8Array(2 * 1024 * 1024 + 1)], "big.json")),
    (error) =>
      error instanceof OntologyFileError &&
      error.code === "ONTOLOGY_FILE_TOO_LARGE"
  )
})

test("allowed values are one per line, trimmed and distinct; export names carry the version", () => {
  assert.deepEqual(parseLines(" Draft \nWon\n\nDraft\nLost "), [
    "Draft",
    "Won",
    "Lost",
  ])
  assert.equal(
    exportFileName("Estimates_Demo", 3),
    "Estimates_Demo.v3.ontology.json"
  )
})
