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
const {
  blocksNewCheckout,
  parseCheckoutReturn,
  stripCheckoutParams,
  isSubscriptionProcessing,
} = await import(
  await moduleUrl("../src/features/billing/model/billingState.ts", {
    "./billingContracts": contracts,
  })
)
const {
  describeAccessDate,
  describeBillingStatus,
  isRenewalOpen,
  renewalOpensAt,
} = await import(
  await moduleUrl("../src/features/billing/model/billingPresentation.ts", {
    "./billingContracts": contracts,
  })
)

const base = {
  userId: "11111111-1111-4111-8111-111111111111",
  plan: null,
  isActive: false,
  expiresAt: null,
  updatedAt: null,
  provider: null,
  billingStatus: null,
  cancelAtPeriodEnd: false,
  canManageBilling: false,
}

test("a cancelled or abandoned checkout can be retried, a live subscription cannot", () => {
  assert.equal(blocksNewCheckout({ ...base, provider: "Stripe" }), false)
  assert.equal(
    blocksNewCheckout({
      ...base,
      provider: "Stripe",
      billingStatus: "canceled",
    }),
    false
  )
  for (const billingStatus of ["active", "past_due", "unpaid", "incomplete"]) {
    assert.equal(
      blocksNewCheckout({ ...base, provider: "Stripe", billingStatus }),
      true
    )
  }
  assert.equal(blocksNewCheckout({ ...base, isActive: true }), true)
  assert.equal(blocksNewCheckout(undefined), true)
})

test("checkout return accepts one test session and rejects tampered parameters", () => {
  assert.deepEqual(
    parseCheckoutReturn(
      new URLSearchParams("checkout=success&session_id=cs_test_a1")
    ),
    { kind: "success", sessionId: "cs_test_a1" }
  )
  assert.deepEqual(
    parseCheckoutReturn(new URLSearchParams("checkout=cancelled")),
    { kind: "cancelled" }
  )
  assert.deepEqual(parseCheckoutReturn(new URLSearchParams("")), {
    kind: "none",
  })
  for (const query of [
    "checkout=success",
    "checkout=success&session_id=cs_live_a1",
    "checkout=success&session_id=cs_test_a&session_id=cs_test_b",
    "session_id=cs_test_a1",
  ]) {
    assert.deepEqual(parseCheckoutReturn(new URLSearchParams(query)), {
      kind: "invalid",
    })
  }
  assert.equal(
    stripCheckoutParams(
      new URL(
        "http://localhost:3000/billing?checkout=success&session_id=cs_test_a1&x=1"
      )
    ),
    "/billing?x=1"
  )
})

test("status labels distinguish renewal, scheduled cancellation and payment problems", () => {
  const active = {
    ...base,
    isActive: true,
    provider: "Stripe",
    billingStatus: "active",
  }
  assert.equal(describeAccessDate(active), "billing.renewsOn")
  assert.equal(
    describeAccessDate({ ...active, cancelAtPeriodEnd: true }),
    "billing.endsOn"
  )
  assert.equal(
    describeAccessDate({ ...base, isActive: true }),
    "billing.endsOn"
  )
  assert.equal(
    describeBillingStatus({ ...active, billingStatus: "past_due" }).variant,
    "warning"
  )
  assert.equal(
    describeBillingStatus({ ...active, billingStatus: "canceled" }).label,
    "billing.statusActive"
  )
  assert.equal(describeBillingStatus(base).label, "billing.inactive")
  assert.equal(
    isSubscriptionProcessing({
      ...base,
      provider: "Stripe",
      billingStatus: "incomplete",
    }),
    true
  )
  assert.equal(isSubscriptionProcessing(active), false)
})

test("renewing by transfer opens in the last seven days of a plan", () => {
  const expiresAt = "2027-01-17T05:52:00.000Z"
  assert.equal(
    renewalOpensAt(expiresAt).toISOString(),
    "2027-01-10T05:52:00.000Z"
  )
  assert.equal(
    isRenewalOpen(expiresAt, new Date("2026-12-17T07:00:00Z")),
    false
  )
  assert.equal(
    isRenewalOpen(expiresAt, new Date("2027-01-10T05:51:59Z")),
    false
  )
  assert.equal(isRenewalOpen(expiresAt, new Date("2027-01-10T05:52:00Z")), true)
  assert.equal(isRenewalOpen(expiresAt, new Date("2027-01-17T05:52:00Z")), true)
  assert.equal(isRenewalOpen(null), true)
})
