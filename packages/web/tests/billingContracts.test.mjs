import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

const source = await readFile(
  new URL("../src/features/billing/model/billingContracts.ts", import.meta.url),
  "utf8"
)
const compiled = ts
  .transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  })
  .outputText.replace(
    /from "([^"]+)"/g,
    (_match, specifier) => `from "${import.meta.resolve(specifier)}"`
  )
const {
  subscriptionResponseSchema,
  paymentResponseSchema,
  startUpgradeRequestSchema,
  SubscriptionPlan,
  PaymentStatus,
} = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
)

const userId = "11111111-1111-4111-8111-111111111111"

test("a free account has no paid plan or expiration", () => {
  const subscription = {
    userId,
    plan: null,
    isActive: false,
    expiresAt: null,
    updatedAt: null,
  }
  // Older API responses carry no tier; they read as Free.
  assert.deepEqual(subscriptionResponseSchema.parse(subscription), {
    ...subscription,
    tier: "Free",
  })
})

test("billing contracts accept every backend plan and payment status", () => {
  for (const plan of Object.values(SubscriptionPlan)) {
    assert.equal(
      startUpgradeRequestSchema.parse({ plan, idempotencyKey: " retry-key " })
        .idempotencyKey,
      "retry-key"
    )
    for (const status of Object.values(PaymentStatus)) {
      const payment = {
        paymentId: userId,
        idempotencyKey: "retry-key",
        plan,
        amount: 9.99,
        currency: "USD",
        status,
        createdAt: "2026-10-22T14:00:00Z",
        completedAt: null,
        failureReason: null,
      }
      assert.deepEqual(paymentResponseSchema.parse(payment), payment)
    }
  }
})

test("upgrade input rejects missing keys and unsupported plans", () => {
  for (const idempotencyKey of ["", " ", "x".repeat(101), undefined]) {
    assert.equal(
      startUpgradeRequestSchema.safeParse({
        plan: SubscriptionPlan.OneMonth,
        idempotencyKey,
      }).success,
      false
    )
  }
  assert.equal(
    startUpgradeRequestSchema.safeParse({
      plan: "Admin",
      idempotencyKey: "key",
    }).success,
    false
  )
})

test("payment input rejects invalid amounts and status values", () => {
  const payment = {
    paymentId: userId,
    idempotencyKey: "key",
    plan: SubscriptionPlan.OneMonth,
    amount: -1,
    currency: "USD",
    status: PaymentStatus.Pending,
    createdAt: "2026-10-22T14:00:00Z",
    completedAt: null,
    failureReason: null,
  }
  assert.equal(paymentResponseSchema.safeParse(payment).success, false)
  assert.equal(
    paymentResponseSchema.safeParse({
      ...payment,
      amount: 9.99,
      status: "Unknown",
    }).success,
    false
  )
})
