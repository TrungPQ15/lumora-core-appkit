import assert from "node:assert/strict"
import { test } from "node:test"
import {
  OTHER,
  pick,
  submitQuestionForm,
} from "../src/features/agentChat/model/questionForm.ts"
import { withAgentEffect } from "../src/features/ontologyManagement/model/ontologyEditing.ts"

const labels = { yes: "Yes", no: "No" }
const fields = [
  {
    id: "address",
    question: "Pickup address",
    type: "text",
    required: true,
    allowOther: false,
  },
  {
    id: "start",
    question: "Pickup time",
    type: "dateTime",
    required: true,
    allowOther: false,
  },
  {
    id: "days",
    question: "Rental days",
    type: "number",
    required: true,
    allowOther: false,
  },
  {
    id: "bike",
    question: "Bike type",
    type: "choice",
    options: ["City", "Mountain"],
    allowOther: true,
    required: true,
  },
  {
    id: "extras",
    question: "Extras",
    type: "multiChoice",
    options: ["Helmet", "Lock"],
    allowOther: false,
    required: false,
  },
  {
    id: "delivery",
    question: "Deliver it?",
    type: "yesNo",
    required: false,
    allowOther: false,
  },
]

test("the form answers every field at once and names the required ones still empty", () => {
  const empty = submitQuestionForm(fields, {}, labels)
  assert.deepEqual(empty.missing, ["address", "start", "days", "bike"])
  let bike = pick(fields[3], undefined, OTHER)
  bike = { ...bike, other: " Electric " }
  let extras = pick(fields[4], undefined, "Helmet")
  extras = pick(fields[4], extras, "Lock")
  extras = pick(fields[4], extras, "Helmet")
  const done = submitQuestionForm(
    fields,
    {
      address: { text: " Binh Thanh ", picked: [], other: "" },
      start: { text: "2026-11-20T15:00", picked: [], other: "" },
      days: { text: "7", picked: [], other: "" },
      bike,
      extras,
      delivery: pick(fields[5], undefined, "no"),
    },
    labels
  )
  assert.deepEqual(done.missing, [])
  assert.deepEqual(done.answers, {
    address: "Binh Thanh",
    start: "2026-11-20T15:00",
    days: "7",
    bike: "Electric",
    extras: "Lock",
    delivery: "No",
  })
  assert.equal(done.message.split("\n")[0], "Pickup address: Binh Thanh")
  assert.equal(done.message.split("\n")[5], "Deliver it: No")
})

test("a single question sends the bare answer as the message", () => {
  const one = submitQuestionForm(
    [fields[0]],
    { address: { text: "District 1", picked: [], other: "" } },
    labels
  )
  assert.equal(one.message, "District 1")
})

test("the agent effect form replaces only the automation's effect", () => {
  const text = JSON.stringify({
    apiName: "late",
    trigger: { kind: "ObjectChanged", objectType: "rental" },
    effect: { kind: "Notify" },
  })
  const run = JSON.parse(
    withAgentEffect(text, {
      kind: "RunAgent",
      agent: "a1",
      inputs: { rental: " $object ", note: " " },
    })
  )
  assert.deepEqual(run.effect, {
    kind: "RunAgent",
    agent: "a1",
    parameters: { rental: "$object" },
  })
  assert.equal(run.trigger.objectType, "rental")
  const send = JSON.parse(
    withAgentEffect(text, {
      kind: "SendSessionEvent",
      agent: "a1",
      message: " {object} is late ",
      session: "",
    })
  )
  assert.deepEqual(send.effect, {
    kind: "SendSessionEvent",
    agent: "a1",
    message: "{object} is late",
  })
  assert.equal(
    withAgentEffect("not json", { kind: "RunAgent", agent: "a1", inputs: {} }),
    null
  )
})
