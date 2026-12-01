import assert from "node:assert/strict"
import { test } from "node:test"
import {
  actionFieldKind,
  buildActionParameters,
  describeEdit,
  needsApproval,
  subjectParameter,
} from "../src/features/ontologyManagement/model/ontologyActions.ts"

const addNote = {
  apiName: "addNote",
  displayName: "Add note",
  confirmation: "None",
  revertible: true,
  canApply: true,
  canRequest: false,
  parameters: [
    {
      apiName: "project",
      displayName: "Project",
      objectType: "estimateProject",
      isRequired: true,
    },
    {
      apiName: "text",
      displayName: "Note",
      baseType: "String",
      isRequired: true,
    },
    {
      apiName: "hours",
      displayName: "Hours",
      baseType: "Decimal",
      isRequired: false,
    },
    {
      apiName: "urgent",
      displayName: "Urgent",
      baseType: "Boolean",
      isRequired: false,
    },
    { apiName: "due", displayName: "Due", baseType: "Date", isRequired: false },
    {
      apiName: "status",
      displayName: "Status",
      baseType: "String",
      isRequired: false,
      allowedValues: ["Draft", "Submitted"],
    },
  ],
}

test("parameters are entered by the kind of value they take", () => {
  assert.deepEqual(addNote.parameters.map(actionFieldKind), [
    "object",
    "text",
    "number",
    "boolean",
    "date",
    "choice",
  ])
  assert.equal(subjectParameter(addNote, "estimateProject").apiName, "project")
  assert.equal(subjectParameter(addNote, "office"), undefined)
})

test("form text becomes typed parameters; empty optional fields are left out", () => {
  const built = buildActionParameters(addNote, {
    project: "P-101",
    text: " Check coating ",
    hours: "2.5",
    urgent: "true",
    due: "",
  })
  assert.deepEqual(built.problems, [])
  assert.deepEqual(built.parameters, {
    project: "P-101",
    text: "Check coating",
    hours: 2.5,
    urgent: true,
  })
})

test("missing required values and bad numbers are reported per parameter", () => {
  const built = buildActionParameters(addNote, {
    project: "P-101",
    hours: "two",
  })
  assert.deepEqual(built.problems, [
    { parameter: "text", reason: "required" },
    { parameter: "hours", reason: "number" },
  ])
})

test("approval actions are recognized", () => {
  assert.equal(needsApproval({ confirmation: "ApproverConfirms" }), true)
  assert.equal(needsApproval({ confirmation: "UserConfirms" }), false)
})

test("edits read as before and after per property", () => {
  assert.deepEqual(
    describeEdit({
      objectType: "estimateProject",
      primaryKey: "P-301",
      operation: "Modified",
      before: { status: "Draft", submittedOn: null },
      after: { status: "Submitted", submittedOn: "2026-11-11" },
    }),
    ["status: Draft → Submitted", "submittedOn: — → 2026-11-11"]
  )
  assert.deepEqual(
    describeEdit({
      objectType: "estimateNote",
      primaryKey: "n1",
      operation: "Created",
      after: { text: "Hi" },
    }),
    ["text: Hi"]
  )
  assert.deepEqual(
    describeEdit({
      objectType: "estimateNote",
      primaryKey: "n1",
      operation: "Deleted",
      before: { text: "Hi" },
    }),
    []
  )
})
