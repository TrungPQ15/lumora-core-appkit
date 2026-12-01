import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

async function moduleUrl(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8")
  const compiled = ts
    .transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ESNext },
    })
    .outputText.replace(
      /from "([^"]+)"/g,
      (_match, specifier) => `from "${import.meta.resolve(specifier)}"`
    )
  return `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
}

const contracts = await import(
  await moduleUrl(
    "../src/features/emailSettings/model/emailSettingsContracts.ts"
  )
)
const slots = ["body", "subject", "brand", "footer"]

test("layout HTML needs {{body}} exactly once and only known slots", () => {
  assert.equal(contracts.layoutProblem("", slots), "empty")
  assert.equal(contracts.layoutProblem("<div>no body</div>", slots), "body")
  assert.equal(contracts.layoutProblem("{{body}}{{ body }}", slots), "body")
  assert.equal(
    contracts.layoutProblem("{{body}}{{nope}}", slots),
    "unknownSlot"
  )
  assert.equal(
    contracts.layoutProblem(
      "<main>{{brand}}{{ body }}{{footer}}</main>",
      slots
    ),
    null
  )
  assert.equal(
    contracts.layoutProblem(`{{body}}${"x".repeat(100_001)}`, slots),
    "tooLong"
  )
})

test("delivery reasons map to messages, unknown codes to a generic one", () => {
  assert.equal(
    contracts.deliveryReasonKey("suppressed"),
    "emailDeliveries.reason.suppressed"
  )
  assert.equal(
    contracts.deliveryReasonKey("recipient_rejected"),
    "emailDeliveries.reason.rejected"
  )
  assert.equal(
    contracts.deliveryReasonKey("something_new"),
    "emailDeliveries.reason.other"
  )
  assert.equal(contracts.deliveryReasonKey(null), null)
})

test("a date filter starts at local midnight and the end day is included", () => {
  const start = new Date(contracts.dayStartIso("2026-11-17"))
  assert.deepEqual(
    [start.getFullYear(), start.getMonth(), start.getDate(), start.getHours()],
    [2026, 10, 17, 0]
  )
  const end = new Date(contracts.dayStartIso("2026-11-17", 1))
  assert.equal(end.getDate(), 18)
  assert.equal(contracts.dayStartIso(""), undefined)
})

test("each section saves on top of the saved settings", () => {
  const saved = {
    fromName: "Bike rental",
    fromLocalPart: "hello",
    fromDomain: "bikerental.example",
    replyTo: null,
    effectiveFrom: "x",
    defaultFrom: "y",
    senderDomains: [],
    showLogo: true,
    logoUrl: null,
    accentColor: "#0e7490",
    supportEmail: null,
    footerText: "Main St",
    retentionDays: 30,
    maxPerMinute: 10,
    testMode: false,
    testRecipient: null,
    blockUntranslated: true,
    deliveryConfigured: true,
    canManage: true,
    updatedAt: null,
  }
  const request = {
    ...contracts.toUpdateRequest(saved),
    accentColor: "#111111",
  }
  assert.equal(request.fromLocalPart, "hello")
  assert.equal(request.retentionDays, 30)
  assert.equal(request.accentColor, "#111111")
  assert.equal("effectiveFrom" in request, false)
  assert.equal(contracts.isAccentColor("#0E7490"), true)
  assert.equal(contracts.isAccentColor("teal"), false)
})
