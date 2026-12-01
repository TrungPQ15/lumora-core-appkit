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
const plans = await import(
  await moduleUrl("../src/features/billing/model/billingPlans.ts", {
    "./billingContracts": contracts,
  })
)
const catalog = [
  { plan: "OneMonth", durationMonths: 1, amount: 50, currency: "USD" },
  { plan: "SixMonths", durationMonths: 6, amount: 270, currency: "USD" },
  {
    plan: "OneYear",
    durationMonths: 12,
    amount: 480,
    currency: "USD",
    discountedAmount: 400,
    promotionName: "New year",
  },
]

test("longer plans show the per-month price and the saving against paying monthly", () => {
  assert.deepEqual(plans.planPrice(catalog[0], catalog), {
    total: 50,
    regularTotal: 50,
    perMonth: 50,
    savingsPercent: 0,
    currency: "USD",
    durationMonths: 1,
  })
  const six = plans.planPrice(catalog[1], catalog)
  assert.equal(six.perMonth, 45)
  assert.equal(six.savingsPercent, 10)
  // A campaign lowers the first period; the saving compares regular prices.
  const year = plans.planPrice(catalog[2], catalog)
  assert.equal(year.total, 400)
  assert.equal(year.regularTotal, 480)
  assert.equal(year.savingsPercent, 20)
  assert.equal(Number(year.perMonth.toFixed(2)), 33.33)
})

test("the comparison leads with what Premium adds and keeps Core's lines", () => {
  const product = [
    { id: "same", label: "a", free: true, premium: true },
    { id: "courses", label: "b", free: "one", premium: "all" },
  ]
  const compared = plans.comparePlanFeatures(product)
  assert.deepEqual(
    compared.map((item) => item.id),
    ["courses", "same", "agentChat", "helpCenter"]
  )
  assert.deepEqual(
    plans.premiumUpgrades(compared).map((item) => item.id),
    ["courses"]
  )
  assert.deepEqual(
    plans.comparePlanFeatures().map((item) => item.id),
    ["agentChat", "helpCenter"]
  )
})
