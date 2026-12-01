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

const fakeBaseApi = `data:text/javascript;base64,${Buffer.from(
  `
  export const ApiTag = { Billing: "Billing", Usage: "Usage" };
  export const baseApi = {
    injectEndpoints: ({ endpoints }) => endpoints({
      query: definition => definition,
      mutation: definition => definition,
    }),
  };
`
).toString("base64")}`
const imports = {
  "@trungpq15/lumora-core-web/shared/api/baseApi": fakeBaseApi,
  "@trungpq15/lumora-core-web/shared/api/endpointPaths": await moduleUrl(
    "../src/shared/api/endpointPaths.ts"
  ),
  "@trungpq15/lumora-core-web/shared/api/requestBuilders": await moduleUrl(
    "../src/shared/api/requestBuilders.ts"
  ),
  "@trungpq15/lumora-core-web/features/billing/model/billingContracts":
    await moduleUrl("../src/features/billing/model/billingContracts.ts"),
}
const { billingApi } = await import(
  await moduleUrl("../src/features/billing/api/billingApi.ts", imports)
)

test("subscription query uses only the authenticated user's self-service endpoint", () => {
  assert.deepEqual(billingApi.currentSubscription.query(), {
    url: "subscriptions/me",
    method: "GET",
  })
  assert.deepEqual(billingApi.currentSubscription.providesTags, ["Billing"])
})

test("upgrade sends the idempotency key in a header and only the selected plan in the body", () => {
  const input = { plan: "SixMonths", idempotencyKey: "same-retry-key" }
  const request = billingApi.startUpgrade.query(input)
  assert.deepEqual(request, {
    url: "subscriptions/upgrade",
    method: "POST",
    body: { plan: "SixMonths" },
    headers: { "Idempotency-Key": "same-retry-key" },
  })
  assert.deepEqual(billingApi.startUpgrade.query(input), request)
  assert.deepEqual(billingApi.startUpgrade.invalidatesTags, ["Billing"])
})

test("API rejects invalid upgrade arguments before sending a request", () => {
  assert.throws(() =>
    billingApi.startUpgrade.query({ plan: "Free", idempotencyKey: "key" })
  )
  assert.throws(() =>
    billingApi.startUpgrade.query({ plan: "OneMonth", idempotencyKey: "" })
  )
})

test("checkout sends the idempotency key in a header and only the selected plan in the body", () => {
  assert.deepEqual(
    billingApi.startCheckout.query({
      plan: "OneYear",
      idempotencyKey: " retry ",
    }),
    {
      url: "subscriptions/checkout",
      method: "POST",
      body: { plan: "OneYear" },
      headers: { "Idempotency-Key": "retry" },
    }
  )
  assert.throws(() =>
    billingApi.startCheckout.query({ plan: "OneYear", idempotencyKey: "" })
  )
})

test("checkout only redirects to Stripe-hosted test pages", () => {
  const response = {
    sessionId: "cs_test_a1",
    url: "https://checkout.stripe.com/c/pay/cs_test_a1",
    expiresAt: "2026-10-30T12:00:00Z",
  }
  assert.deepEqual(
    billingApi.startCheckout.transformResponse(response),
    response
  )
  for (const url of [
    "https://evil.example/checkout",
    "http://checkout.stripe.com/x",
    "https://checkout.stripe.com.evil.example/x",
  ]) {
    assert.throws(() =>
      billingApi.startCheckout.transformResponse({ ...response, url })
    )
  }
  assert.throws(() =>
    billingApi.startCheckout.transformResponse({
      ...response,
      sessionId: "cs_live_a1",
    })
  )
  assert.throws(() =>
    billingApi.openBillingPortal.transformResponse({
      url: "https://checkout.stripe.com/p",
    })
  )
})

test("confirmation verifies only test checkout session ids and refreshes billing", () => {
  assert.deepEqual(
    billingApi.confirmCheckout.query({ sessionId: "cs_test_a1" }),
    {
      url: "subscriptions/checkout/confirm",
      method: "POST",
      body: { sessionId: "cs_test_a1" },
    }
  )
  assert.throws(() =>
    billingApi.confirmCheckout.query({ sessionId: "cs_live_a1" })
  )
  assert.deepEqual(billingApi.confirmCheckout.invalidatesTags, [
    "Billing",
    "Usage",
  ])
})

test("checkout sends an applied coupon and quote prices a coupon without side effects", () => {
  assert.deepEqual(
    billingApi.startCheckout.query({
      plan: "SixMonths",
      idempotencyKey: "key",
      couponCode: " SAVE20 ",
    }).body,
    { plan: "SixMonths", couponCode: "SAVE20" }
  )
  assert.deepEqual(
    billingApi.quoteSubscription.query({
      plan: "OneMonth",
      couponCode: "WELCOME",
    }),
    {
      url: "subscriptions/quote",
      method: "POST",
      body: { plan: "OneMonth", couponCode: "WELCOME" },
    }
  )
  assert.equal(billingApi.quoteSubscription.invalidatesTags, undefined)
  assert.throws(() =>
    billingApi.quoteSubscription.query({ plan: "OneMonth", couponCode: "x" })
  )
})
