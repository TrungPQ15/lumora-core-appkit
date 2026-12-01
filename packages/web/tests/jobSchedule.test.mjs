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

const root = "@trungpq15/lumora-core-web"
const pagination = await moduleUrl("../src/shared/api/paginationContracts.ts")
const contractsUrl = await moduleUrl(
  "../src/features/jobSchedule/model/jobScheduleContracts.ts",
  {
    [`${root}/shared/api/paginationContracts`]: pagination,
  }
)
const quickPickUrl = await moduleUrl(
  "../src/features/jobSchedule/model/cronQuickPick.ts"
)
const quick = await import(quickPickUrl)
const draft = await import(
  await moduleUrl("../src/features/jobSchedule/model/scheduleDraft.ts", {
    [`${root}/features/jobSchedule/model/cronQuickPick`]: quickPickUrl,
    [`${root}/features/jobSchedule/model/jobScheduleContracts`]: contractsUrl,
  })
)
const detail = await import(
  await moduleUrl("../src/features/jobSchedule/model/changeDetail.ts", {
    [`${root}/features/jobSchedule/model/jobScheduleContracts`]: contractsUrl,
  })
)

const zones = await import(
  await moduleUrl("../src/features/jobSchedule/model/timeZones.ts")
)

const pick = (overrides) => ({ ...quick.defaultQuickPick, ...overrides })

test("the quick pick makes the cron for each kind of schedule", () => {
  assert.equal(
    quick.quickPickToCron(pick({ mode: "minutes", everyMinutes: 15 })),
    "*/15 * * * *"
  )
  assert.equal(
    quick.quickPickToCron(pick({ mode: "hours", everyHours: 1, minute: 30 })),
    "30 * * * *"
  )
  assert.equal(
    quick.quickPickToCron(pick({ mode: "hours", everyHours: 6, minute: 0 })),
    "0 */6 * * *"
  )
  assert.equal(
    quick.quickPickToCron(pick({ mode: "daily", time: "04:05" })),
    "5 4 * * *"
  )
  assert.equal(
    quick.quickPickToCron(
      pick({ mode: "weekly", time: "07:00", weekdays: [1, 2, 3, 4, 5] })
    ),
    "0 7 * * 1-5"
  )
  assert.equal(
    quick.quickPickToCron(
      pick({ mode: "weekly", time: "07:00", weekdays: [1, 3, 5] })
    ),
    "0 7 * * 1,3,5"
  )
  assert.equal(
    quick.quickPickToCron(
      pick({ mode: "weekly", time: "07:00", weekdays: [0, 1, 2, 3, 4, 5, 6] })
    ),
    "0 7 * * *"
  )
  assert.equal(
    quick.quickPickToCron(
      pick({ mode: "monthly", time: "09:00", dayOfMonth: 1 })
    ),
    "0 9 1 * *"
  )
  assert.equal(
    quick.quickPickToCron(pick({ mode: "daily", time: "25:00" })),
    null
  )
  assert.equal(
    quick.quickPickProblem(pick({ mode: "weekly", weekdays: [] })),
    "weekdays"
  )
  assert.equal(
    quick.quickPickProblem(pick({ mode: "monthly", dayOfMonth: 32 })),
    "day"
  )
})

test("schedules are read back into words and into the quick pick", () => {
  assert.deepEqual(quick.describeCron("*/15 * * * *"), {
    kind: "minutes",
    every: 15,
  })
  assert.deepEqual(quick.describeCron("*/7 * * * *"), { kind: "custom" })
  assert.deepEqual(quick.describeCron("0 */6 * * *"), {
    kind: "hours",
    every: 6,
    minute: 0,
  })
  assert.deepEqual(quick.describeCron("0 6,12 * * *"), {
    kind: "daily",
    times: ["06:00", "12:00"],
  })
  assert.deepEqual(quick.describeCron("0 7 * * 7,1"), {
    kind: "weekly",
    weekdays: [0, 1],
    time: "07:00",
  })
  assert.deepEqual(quick.describeCron("0 7 * * 0-6"), {
    kind: "daily",
    times: ["07:00"],
  })
  assert.deepEqual(quick.describeCron("30 3 1 * *"), {
    kind: "monthly",
    day: 1,
    time: "03:30",
  })
  assert.deepEqual(quick.describeCron("0 9 1 1 *"), { kind: "custom" })
  assert.deepEqual(quick.describeCron("0 9 1 * 1"), { kind: "custom" })

  for (const cron of [
    "*/15 * * * *",
    "30 * * * *",
    "0 */6 * * *",
    "5 4 * * *",
    "0 7 * * 1-5",
    "0 9 1 * *",
  ])
    assert.equal(quick.quickPickToCron(quick.cronToQuickPick(cron)), cron)
  assert.equal(quick.cronToQuickPick("0 6,12 * * *"), null)
  assert.equal(quick.cronToQuickPick("*/12 * * * *"), null)
})

test("the schedule draft opens in the right mode and checks the maximum duration", () => {
  const custom = draft.draftFromSchedule("0  6,12 * * *", true, null)
  assert.equal(custom.mode, "cron")
  assert.equal(draft.draftCron(custom), "0 6,12 * * *")
  const daily = draft.draftFromSchedule("0 9 * * *", false, 30)
  assert.equal(daily.mode, "quick")
  assert.equal(daily.maxDuration, "30")
  assert.equal(draft.draftCron(daily), "0 9 * * *")

  assert.equal(draft.draftMaxDuration({ ...daily, maxDuration: "" }), null)
  assert.equal(draft.draftMaxDuration({ ...daily, maxDuration: "60" }), 60)
  assert.equal(
    draft.draftMaxDuration({ ...daily, maxDuration: "4" }),
    undefined
  )
  assert.equal(
    draft.draftMaxDuration({ ...daily, maxDuration: "721" }),
    undefined
  )
  assert.equal(
    draft.draftMaxDuration({ ...daily, maxDuration: "1.5" }),
    undefined
  )

  const asCron = draft.switchMode(daily, "cron")
  assert.equal(asCron.cronText, "0 9 * * *")
  const back = draft.switchMode(
    { ...asCron, cronText: "*/30 * * * *" },
    "quick"
  )
  assert.equal(back.pick.mode, "minutes")
  assert.equal(back.pick.everyMinutes, 30)
  assert.equal(draft.draftCron({ ...asCron, cronText: "   " }), null)
})

test("schedule changes read as one line", () => {
  const text = {
    describe: (cron) =>
      ({ "0 9 * * *": "Daily at 09:00", "*/15 * * * *": "Every 15 minutes" })[
        cron
      ] ?? cron,
    zone: (id) => `${id}!`,
    off: "Off",
    on: "On",
    defaultDuration: "Default",
    minutes: (count) => `${count} min`,
    stopped: "Schedule stopped",
  }
  assert.equal(
    detail.changeDetail(
      { kind: "Assigned", before: null, after: "0 9 * * *;off" },
      text
    ),
    "Daily at 09:00 · Off"
  )
  assert.equal(
    detail.changeDetail(
      { kind: "Assigned", before: null, after: "0 9 * * *" },
      text
    ),
    "Daily at 09:00"
  )
  assert.equal(
    detail.changeDetail(
      { kind: "ScheduleChanged", before: "0 9 * * *", after: "*/15 * * * *" },
      text
    ),
    "Daily at 09:00 → Every 15 minutes"
  )
  assert.equal(
    detail.changeDetail({ kind: "TurnedOff", before: null, after: null }, text),
    "On → Off"
  )
  assert.equal(
    detail.changeDetail(
      { kind: "MaxDurationChanged", before: "", after: "45" },
      text
    ),
    "Default → 45 min"
  )
  assert.equal(
    detail.changeDetail(
      { kind: "Unassigned", before: "0 9 * * *", after: null },
      text
    ),
    "Daily at 09:00 · Schedule stopped"
  )
  assert.equal(
    detail.changeDetail(
      { kind: "TimeZoneChanged", before: "UTC", after: "Asia/Tokyo" },
      text
    ),
    "UTC! → Asia/Tokyo!"
  )
})

test("time zones use current names, keep old names searchable and always offer the saved zone", () => {
  const options = zones.timeZoneOptions("Europe/Kyiv", [
    "Asia/Saigon",
    "Asia/Tokyo",
    "Europe/Kiev",
  ])
  const ids = options.map((option) => option.id)
  assert.ok(ids.includes("Asia/Ho_Chi_Minh"))
  assert.ok(!ids.includes("Asia/Saigon"))
  assert.equal(ids.filter((id) => id === "Europe/Kyiv").length, 1)
  assert.ok(ids.includes("UTC"))
  const saigon = options.find((option) => option.id === "Asia/Ho_Chi_Minh")
  assert.ok(
    saigon.search.includes("saigon") && saigon.search.includes("ho_chi")
  )
  assert.equal(saigon.offset, "UTC+07:00")
  assert.equal(zones.zoneOffset("UTC"), "GMT+00:00")
  assert.equal(zones.zoneOffset("Not/AZone"), "")
})
