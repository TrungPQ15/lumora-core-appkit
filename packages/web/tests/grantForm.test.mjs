import assert from "node:assert/strict"
import { test } from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

const loader = createSourceLoader()
const form = await loader.importSource(
  "src/features/billing/model/grantForm.ts"
)

// Local noon, so the day is the same in every time zone the tests run in.
const now = new Date(2026, 10, 30, 12)
const ultra = {
  tier: "Ultra",
  plan: "OneYear",
  isActive: true,
  scheduledTier: null,
  scheduledTierAt: null,
  expiresAt: new Date(2027, 10, 27, 9, 30).toISOString(),
}

test("adjusting starts from the running plan and keeps its exact end", () => {
  const start = form.initialGrantForm(ultra, now)
  assert.deepEqual(start, {
    tier: "Ultra",
    plan: "OneYear",
    until: "2027-11-27",
  })
  assert.equal(form.expiryOf(start.until, ultra), ultra.expiresAt)
  assert.equal(form.keepsPlan(start, ultra), true)
  assert.deepEqual(form.grantWarnings(start, ultra), {
    downgrade: false,
    shortened: false,
    dropsScheduledChange: false,
  })
})

test("a new account and an ended one start a period from today", () => {
  assert.deepEqual(form.initialGrantForm(null, now), {
    tier: "Pro",
    plan: "OneMonth",
    until: "2026-12-30",
  })
  const ended = {
    ...ultra,
    isActive: false,
    expiresAt: new Date(2026, 0, 1).toISOString(),
  }
  assert.deepEqual(form.initialGrantForm(ended, now), {
    tier: "Ultra",
    plan: "OneYear",
    until: "2027-11-30",
  })
  assert.deepEqual(
    form.grantWarnings(
      { tier: "Pro", plan: "OneMonth", until: "2026-12-30" },
      ended
    ),
    { downgrade: false, shortened: false, dropsScheduledChange: false }
  )
})

test("a lower plan, an earlier end and a scheduled change are each warned about", () => {
  const scheduled = {
    ...ultra,
    scheduledTier: "Max",
    scheduledTierAt: ultra.expiresAt,
  }
  assert.deepEqual(
    form.grantWarnings(
      { tier: "Pro", plan: "OneMonth", until: "2026-12-30" },
      scheduled
    ),
    { downgrade: true, shortened: true, dropsScheduledChange: true }
  )
  assert.deepEqual(
    form.grantWarnings(
      { tier: "Ultra", plan: "OneYear", until: "2028-01-01" },
      ultra
    ),
    { downgrade: false, shortened: false, dropsScheduledChange: false }
  )
})

test("changing the period counts from today and going back restores the running end", () => {
  assert.equal(form.untilForPlan("OneMonth", ultra, now), "2026-12-30")
  assert.equal(form.untilForPlan("OneYear", ultra, now), "2027-11-27")
  assert.equal(
    form.expiryOf("2026-12-30", ultra),
    new Date(2026, 11, 30, 23, 59, 59).toISOString()
  )
})
