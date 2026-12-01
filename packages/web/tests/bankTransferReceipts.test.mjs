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
  bankTransferReceiptListSchema,
  bankTransferReceiptQuerySchema,
  BankTransferReceiptOutcome,
  BankTransferReceiptView,
} = await import(
  await moduleUrl("../src/features/billing/model/billingAdminContracts.ts", {
    "./billingContracts": contracts,
  })
)
const { receiptShortfall } = await import(
  await moduleUrl("../src/features/billing/model/billingPresentation.ts", {
    "./billingContracts": contracts,
  })
)

const id = "11111111-1111-4111-8111-111111111111"
const receipt = {
  id,
  provider: "SePay",
  providerTransactionId: "92704",
  gateway: "Vietcombank",
  accountNumber: "0123456789",
  transferType: "in",
  amount: 1_000_000,
  paymentCode: "LMRABCDEFGH",
  content: "LMRABCDEFGH chuyen tien",
  referenceCode: "FT26110001",
  transactionDate: "2026-11-17 15:02:11",
  outcome: "Underpaid",
  receivedAt: "2026-11-17T08:02:12.5+00:00",
  payment: {
    paymentId: id,
    status: "Pending",
    expectedAmount: 1_300_000,
    plan: "OneMonth",
    userId: id,
    email: "payer@example.test",
    name: null,
  },
}
const list = {
  data: [receipt],
  page: 1,
  totalPages: 1,
  pageSize: 20,
  totalItems: 1,
  counts: { all: 4, needsReview: 2, matched: 1, ignored: 1 },
}

test("the receipt list accepts the backend page with every outcome and an unmatched receipt", () => {
  for (const outcome of Object.values(BankTransferReceiptOutcome)) {
    const parsed = bankTransferReceiptListSchema.parse({
      ...list,
      data: [
        { ...receipt, outcome },
        { ...receipt, outcome, payment: null, paymentCode: null },
      ],
    })
    assert.equal(parsed.data[0].outcome, outcome)
    assert.equal(parsed.data[1].payment, null)
  }
  assert.throws(() =>
    bankTransferReceiptListSchema.parse({
      ...list,
      data: [{ ...receipt, outcome: "Refunded" }],
    })
  )
})

test("the receipt query trims the search and refuses long searches and unknown views", () => {
  assert.equal(
    bankTransferReceiptQuerySchema.parse({
      view: BankTransferReceiptView.NeedsReview,
      searchTerm: "  LMR  ",
      page: 1,
      pageSize: 20,
    }).searchTerm,
    "LMR"
  )
  assert.throws(() =>
    bankTransferReceiptQuerySchema.parse({
      view: "All",
      searchTerm: "x".repeat(101),
      page: 1,
      pageSize: 20,
    })
  )
  assert.throws(() =>
    bankTransferReceiptQuerySchema.parse({
      view: "Unmatched",
      page: 1,
      pageSize: 20,
    })
  )
  assert.throws(() =>
    bankTransferReceiptQuerySchema.parse({
      view: "All",
      page: 1,
      pageSize: 500,
    })
  )
})

test("the shortfall is what an underpaid transfer still owes, never negative", () => {
  assert.equal(receiptShortfall(receipt), 300_000)
  assert.equal(receiptShortfall({ ...receipt, amount: 1_500_000 }), 0)
  assert.equal(receiptShortfall({ ...receipt, payment: null }), 0)
})
