import assert from "node:assert/strict"
import { test } from "node:test"
import {
  cleanSessionSetup,
  formatFilterValue,
  newOutputField,
  newSkill,
  newVariable,
  parseFilterValue,
  parseNameList,
  setupPlaceholders,
} from "../src/features/agentManagement/model/agentSessionSetupForm.ts"

test("filter values keep input references, parse JSON literals and fall back to text", () => {
  assert.equal(parseFilterValue("$input.office"), "$input.office")
  assert.equal(parseFilterValue("12"), 12)
  assert.equal(parseFilterValue("true"), true)
  assert.deepEqual(parseFilterValue('["A","B"]'), ["A", "B"])
  assert.equal(parseFilterValue("Open"), "Open")
  assert.equal(parseFilterValue("  "), null)
  assert.equal(formatFilterValue(12), "12")
  assert.equal(formatFilterValue("Open"), "Open")
  assert.equal(formatFilterValue(["A"]), '["A"]')
})

test("name lists split on commas without duplicates; empty means every property", () => {
  assert.deepEqual(parseNameList(" status, name ,status,"), ["status", "name"])
  assert.equal(parseNameList("  "), null)
})

test("new variables get unique names; link steps start from the last variable", () => {
  const first = newVariable("query", [])
  assert.equal(first.name, "objects1")
  const link = newVariable("link", [first])
  assert.equal(link.name, "objects2")
  assert.equal(link.fromVariable, "objects1")
})

test("the request setup drops blanks and keeps only the fields of each variable kind", () => {
  const clean = cleanSessionSetup({
    inputs: [
      {
        name: " office ",
        label: " Office ",
        type: "Text",
        required: true,
        objectType: "office",
        description: " ",
      },
    ],
    variables: [
      {
        name: "rows",
        objectType: " office ",
        filters: [{ property: "status", operator: "IsNull", value: "x" }],
        hidden: false,
        link: "stray",
      },
      {
        name: "linked",
        fromVariable: "rows",
        link: " projects ",
        objectType: "stray",
        filters: [],
        hidden: true,
      },
    ],
    initialMessage: "  ",
    objectScope: [
      { objectType: " office ", properties: [] },
      { objectType: " " },
    ],
  })
  assert.deepEqual(clean.inputs[0], {
    name: "office",
    label: "Office",
    type: "Text",
    required: true,
    objectType: null,
    description: null,
  })
  assert.equal(clean.variables[0].objectType, "office")
  assert.equal(clean.variables[0].filters[0].value, null)
  assert.equal("link" in clean.variables[0], false)
  assert.deepEqual(
    [
      clean.variables[1].fromVariable,
      clean.variables[1].link,
      "objectType" in clean.variables[1],
    ],
    ["rows", "projects", false]
  )
  assert.equal(clean.initialMessage, null)
  assert.deepEqual(clean.objectScope, [
    { objectType: "office", properties: null },
  ])
  assert.deepEqual(setupPlaceholders(clean), [
    "{{input.office}}",
    "{{var.rows}}",
  ])
})

test("output fields are trimmed, keep values only on Enum fields, and no fields means a conversation", () => {
  const clean = cleanSessionSetup({
    initialMessage: "Triage the ticket.",
    output: [
      {
        name: " priority ",
        type: "Enum",
        required: true,
        description: " How urgent ",
        values: ["low", "high"],
      },
      {
        name: "summary",
        type: "Text",
        required: false,
        description: " ",
        values: ["stray"],
      },
    ],
  })
  assert.deepEqual(clean.output, [
    {
      name: "priority",
      type: "Enum",
      required: true,
      description: "How urgent",
      values: ["low", "high"],
    },
    {
      name: "summary",
      type: "Text",
      required: false,
      description: null,
      values: null,
    },
  ])
  assert.equal(cleanSessionSetup({ output: [] }).output, null)
  assert.equal(
    newOutputField([{ name: "field1", type: "Text", required: true }]).name,
    "field2"
  )
})

test("starters and skills survive cleaning, blank starters are dropped and new skills get a free name (Phase 17)", () => {
  const cleaned = cleanSessionSetup({
    inputPlaceholder: "  Ask about rentals ",
    starterPrompts: [" Rent a bike ", "", "  "],
    skills: [
      {
        name: " check-damage ",
        description: " Damaged bikes. ",
        content: " Ask for photos. ",
      },
    ],
  })
  assert.equal(cleaned.inputPlaceholder, "Ask about rentals")
  assert.deepEqual(cleaned.starterPrompts, ["Rent a bike"])
  assert.deepEqual(cleaned.skills, [
    {
      name: "check-damage",
      description: "Damaged bikes.",
      content: "Ask for photos.",
    },
  ])
  const empty = cleanSessionSetup({
    inputPlaceholder: " ",
    starterPrompts: [""],
    skills: [],
  })
  assert.equal(empty.inputPlaceholder, null)
  assert.equal(empty.starterPrompts, null)
  assert.equal(empty.skills, null)
  assert.equal(newSkill(["skill-2"]).name, "skill-3")
  assert.equal(newSkill([]).name, "skill-1")
})

test("an agent keeps whether it takes people's own plugins, off unless chosen", () => {
  assert.equal(
    cleanSessionSetup({ inputs: [], variables: [] }).personalPlugins,
    false
  )
  assert.equal(
    cleanSessionSetup({ inputs: [], variables: [], personalPlugins: true })
      .personalPlugins,
    true
  )
})
