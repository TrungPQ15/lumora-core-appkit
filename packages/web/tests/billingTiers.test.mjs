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
const usage = await import(
  await moduleUrl("../src/features/billing/model/usagePresentation.ts", {
    "./billingContracts": contracts,
  })
)
const tiers = await import(
  await moduleUrl("../src/features/billing/model/tierPresentation.ts", {
    "./billingContracts": contracts,
  })
)
const adminContracts = await moduleUrl(
  "../src/features/billing/model/billingAdminContracts.ts",
  { "./billingContracts": contracts }
)
const draftModel = await import(
  await moduleUrl("../src/features/billing/model/billingSettingsDraft.ts", {
    "./billingContracts": contracts,
    "./billingAdminContracts": adminContracts,
  })
)
const { usageResponseSchema, subscriptionResponseSchema, tierRank } =
  await import(contracts)

const paid = (session, weekly) => ({
  tier: "Pro",
  limitReached: false,
  availableAgainAt: null,
  session: { usedPercent: session, resetsAt: "2026-11-18T12:10:00Z" },
  weekly: { usedPercent: weekly, resetsAt: "2026-11-22T00:00:00Z" },
})

test("usage notice stays quiet until an allowance runs low, then names the fuller window", () => {
  assert.equal(usage.describeUsageNotice(paid(40, 10)).kind, "none")
  assert.deepEqual(usage.describeUsageNotice(paid(85, 30)), {
    kind: "nearSession",
    percent: 85,
    resetsAt: "2026-11-18T12:10:00Z",
  })
  assert.equal(usage.describeUsageNotice(paid(85, 92)).kind, "nearWeek")
  assert.deepEqual(
    usage.describeUsageNotice({
      ...paid(100, 50),
      limitReached: true,
      availableAgainAt: "2026-11-18T12:10:00Z",
    }),
    { kind: "limit", resetsAt: "2026-11-18T12:10:00Z" }
  )
})

test("free has the same session and week windows as the paid tiers", () => {
  const free = { ...paid(86, 20), tier: "Free" }
  assert.deepEqual(usage.describeUsageNotice(free), {
    kind: "nearSession",
    percent: 86,
    resetsAt: "2026-11-18T12:10:00Z",
  })
  assert.equal(
    usage.describeUsageNotice({
      ...paid(0, 0),
      tier: "Free",
      session: { usedPercent: 0, resetsAt: null },
    }).kind,
    "none"
  )
  assert.equal(usage.meterWidth({ usedPercent: 140, resetsAt: null }), "100%")
  assert.ok(usageResponseSchema.safeParse(free).success)
  assert.ok(
    !usageResponseSchema.safeParse({ ...free, session: null }).success,
    "every tier reports both windows"
  )
})

test("tiers rank Free < Pro < Max < Ultra and describe their allowance against Pro", () => {
  assert.ok(
    tierRank("Free") < tierRank("Pro") &&
      tierRank("Pro") < tierRank("Max") &&
      tierRank("Max") < tierRank("Ultra")
  )
  const t = (key) =>
    ({
      "billing.tier.proUsage": "{hours}h session + week",
      "billing.tier.multipleUsage": "{times}x Pro every {hours}h and week",
      "billing.tier.splitUsage": "{session}/{week} {hours}h",
      "billing.tier.shareUsage": "{times} of Pro every {hours}h and week",
    })[key]
  const line = (sessionMultiplier, weeklyMultiplier) =>
    tiers.tierUsageLine(
      { tier: "Max", sessionMultiplier, weeklyMultiplier },
      5,
      t,
      "en"
    )
  assert.equal(line(1, 1), "5h session + week")
  assert.equal(line(5, 5), "5x Pro every 5h and week")
  assert.equal(line(0.1, 0.1), "10% of Pro every 5h and week")
  assert.equal(line(10, 20), "10×/20× 5h")
  assert.equal(line(0.1, 0.25), "10%/25% 5h")
  const offers = {
    allowances: [
      { tier: "Free", sessionMultiplier: 0.1, weeklyMultiplier: 0.1 },
    ],
  }
  assert.equal(tiers.allowanceOf(offers, "Free").weeklyMultiplier, 0.1)
  assert.equal(
    tiers.allowanceOf(offers, "Pro").weeklyMultiplier,
    1,
    "Pro is the base when the API leaves it out"
  )
  assert.equal(
    subscriptionResponseSchema.parse({
      userId: "11111111-1111-4111-8111-111111111111",
      plan: "OneMonth",
      isActive: true,
      expiresAt: null,
      updatedAt: null,
      tier: "Max",
      scheduledTier: "Pro",
      scheduledTierAt: "2026-12-08T00:00:00Z",
    }).scheduledTier,
    "Pro"
  )
})

const settings = {
  plans: [
    { plan: "OneMonth", durationMonths: 1, price: 45, isEnabled: true },
    { plan: "SixMonths", durationMonths: 6, price: 251.1, isEnabled: true },
    { plan: "OneYear", durationMonths: 12, price: 459, isEnabled: true },
  ],
  trialEnabled: false,
  trialDays: 7,
  currency: "USD",
  version: 3,
  updatedAt: "2026-11-18T00:00:00Z",
  updatedByUserId: null,
  bankTransferEnabled: true,
  vndPerUsd: 26_000,
  bankTransferConfigured: true,
  tiers: [
    { tier: "Pro", monthlyPrice: 45, isEnabled: true },
    { tier: "Max", monthlyPrice: 100, isEnabled: true },
    { tier: "Ultra", monthlyPrice: 200, isEnabled: true },
  ],
  sixMonthsDiscountPercent: 7,
  oneYearDiscountPercent: 15,
  limits: {
    sessionWindowHours: 5,
    proSessionBudgetUsd: 0.75,
    proWeeklyBudgetUsd: 2.75,
    allowances: [
      { tier: "Free", sessionMultiplier: 0.1, weeklyMultiplier: 0.1 },
      { tier: "Pro", sessionMultiplier: 1, weeklyMultiplier: 1 },
      { tier: "Max", sessionMultiplier: 5, weeklyMultiplier: 5 },
      { tier: "Ultra", sessionMultiplier: 10, weeklyMultiplier: 10 },
    ],
  },
  tax: {
    stripeTaxEnabled: false,
    transferVatEnabled: false,
    transferVatPercent: 10,
  },
  margins: [],
}

test("settings draft round-trips into the request the API accepts", () => {
  const draft = draftModel.toSettingsDraft(settings)
  assert.deepEqual(draft.allowances.Free, { session: "0.1", weekly: "0.1" })
  assert.equal(draftModel.draftPeriodPrice(draft, "Max", "OneYear"), 1020)
  assert.equal(draftModel.draftPeriodPrice(draft, "Pro", "SixMonths"), 251.1)
  assert.equal(
    Math.round(draftModel.draftBudget(draft, "Free", true) * 1000) / 1000,
    0.275
  )
  const request = draftModel.toSettingsRequest(
    {
      ...draft,
      allowances: {
        ...draft.allowances,
        Free: { session: "0.2", weekly: "0.15" },
      },
    },
    3
  )
  assert.deepEqual(request.limits.allowances, [
    { tier: "Free", sessionMultiplier: 0.2, weeklyMultiplier: 0.15 },
    { tier: "Max", sessionMultiplier: 5, weeklyMultiplier: 5 },
    { tier: "Ultra", sessionMultiplier: 10, weeklyMultiplier: 10 },
  ])
  assert.deepEqual(
    request.tiers.map((tier) => tier.monthlyPrice),
    [45, 100, 200]
  )
  assert.deepEqual(request.plans, [
    { plan: "OneMonth", isEnabled: true },
    { plan: "SixMonths", isEnabled: true },
    { plan: "OneYear", isEnabled: true },
  ])
})

test("settings draft refuses out-of-range values and a week smaller than a session", () => {
  const draft = draftModel.toSettingsDraft(settings)
  assert.equal(
    draftModel.toSettingsRequest({ ...draft, proWeeklyBudgetUsd: "0.5" }, 3),
    null
  )
  assert.equal(
    draftModel.toSettingsRequest({ ...draft, oneYearDiscountPercent: "60" }, 3),
    null
  )
  assert.equal(
    draftModel.toSettingsRequest(
      {
        ...draft,
        allowances: {
          ...draft.allowances,
          Free: { session: "0", weekly: "0.1" },
        },
      },
      3
    ),
    null
  )
  assert.equal(
    draftModel.toSettingsRequest(
      {
        ...draft,
        allowances: {
          ...draft.allowances,
          Max: { session: "5.555", weekly: "5" },
        },
      },
      3
    ),
    null,
    "multipliers keep at most two decimals"
  )
  assert.equal(
    draftModel.toSettingsRequest(
      {
        ...draft,
        tiers: {
          ...draft.tiers,
          Ultra: { monthlyPrice: "1000", isEnabled: true },
        },
      },
      3
    ),
    null,
    "12 months of Ultra at $1000 passes the $10,000 ceiling"
  )
})

test("cost check flags a plan whose highest model cost passes 70% of its revenue", () => {
  const draft = draftModel.toSettingsDraft(settings)
  // Defaults: the yearly Max and Ultra plans sit just above 70% ($2.75 × 5 × 52/12 = $59.58 against $85).
  assert.deepEqual(
    draftModel
      .marginRows(draft)
      .filter((row) => row.warning)
      .map((row) => `${row.tier}/${row.plan}`),
    ["Max/OneYear", "Ultra/OneYear"]
  )
  assert.ok(
    draftModel
      .marginRows({ ...draft, proWeeklyBudgetUsd: "2.7" })
      .every((row) => !row.warning),
    "$2.70 a week clears every plan"
  )
  const generous = draftModel.marginRows({ ...draft, proWeeklyBudgetUsd: "5" })
  const ultraYear = generous.find(
    (row) => row.tier === "Ultra" && row.plan === "OneYear"
  )
  assert.equal(Math.round(ultraYear.revenuePerMonth), 170)
  assert.ok(ultraYear.warning, "$5 a week × 10 × 52/12 = $216.67 against $170")
})
