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
  "../src/features/billing/model/billingContracts.ts"
)
const form = await import(
  await moduleUrl("../src/features/billing/model/promotionForm.ts", {
    "./billingContracts": contracts,
  })
)

const valid = {
  name: "Spring",
  code: "spring-26",
  discountPercent: "20",
  plans: ["OneMonth"],
  startsAt: "2026-11-10T09:00",
  endsAt: "2026-11-17T09:00",
  maxRedemptions: "",
  isActive: true,
}

test("promotion drafts are checked before they reach the server", () => {
  assert.equal(form.validatePromotionDraft("Campaign", valid), null)
  assert.equal(form.validatePromotionDraft("Coupon", valid), null)
  assert.equal(
    form.validatePromotionDraft("Coupon", { ...valid, code: "a" }),
    "billingAdmin.errorCode"
  )
  assert.equal(
    form.validatePromotionDraft("Campaign", { ...valid, endsAt: "" }),
    "billingAdmin.errorEndRequired"
  )
  assert.equal(
    form.validatePromotionDraft("Coupon", { ...valid, endsAt: "" }),
    null
  )
  assert.equal(
    form.validatePromotionDraft("Campaign", {
      ...valid,
      discountPercent: "95",
    }),
    "billingAdmin.errorPercent"
  )
  assert.equal(
    form.validatePromotionDraft("Campaign", { ...valid, plans: [] }),
    "billingAdmin.errorPlans"
  )
  assert.equal(
    form.validatePromotionDraft("Campaign", {
      ...valid,
      endsAt: valid.startsAt,
    }),
    "billingAdmin.errorWindow"
  )
  assert.equal(
    form.validatePromotionDraft("Campaign", { ...valid, maxRedemptions: "0" }),
    "billingAdmin.errorMax"
  )
})

test("requests carry upper-case coupon codes, instants and no code for campaigns", () => {
  const coupon = form.toCreateRequest("Coupon", valid)
  assert.equal(coupon.code, "SPRING-26")
  assert.equal(coupon.discountPercent, 20)
  assert.equal(coupon.maxRedemptions, null)
  assert.equal(coupon.startsAt, new Date("2026-11-10T09:00").toISOString())
  assert.equal(form.toCreateRequest("Campaign", valid).code, null)
  assert.deepEqual(Object.keys(form.toUpdateRequest(valid, 3)).sort(), [
    "endsAt",
    "isActive",
    "maxRedemptions",
    "name",
    "plans",
    "startsAt",
    "version",
  ])
})

test("datetime-local values round-trip through ISO instants", () => {
  const iso = form.fromLocalInput("2026-11-10T09:30")
  assert.equal(form.toLocalInput(iso), "2026-11-10T09:30")
  assert.equal(form.fromLocalInput(""), null)
  assert.equal(form.toLocalInput(null), "")
})
