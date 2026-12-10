import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

// Connect links (2026-12-10): a customer connects their own Facebook Page to an agent.
const loader = createSourceLoader()
const contracts = await loader.importSource(
  "src/features/channels/model/channelContracts.ts"
)
const i18n = await loader.importSource("src/shared/i18n/index.ts")
const source = (path) =>
  readFile(new URL(`../src/features/channels/${path}`, import.meta.url), "utf8")
const callback = await source("components/messengerConnectCallbackPage.tsx")
const landing = await source("components/messengerConnectPage.tsx")
const panel = await source("components/agentChannelsPanel.tsx")

const newCodes = [
  "CHANNEL_LINK_INVALID",
  "CHANNEL_LINK_NOT_CONFIGURED",
  "CHANNEL_CONNECT_EXPIRED",
  "CHANNEL_FACEBOOK_FAILED",
  "CHANNEL_NO_PAGES",
  "CHANNEL_PAGE_NOT_ALLOWED",
  "CHANNEL_PAGE_MISMATCH",
  "CHANNEL_AGENT_HAS_PAGE",
]

test("every new server code is worded in the five languages", () => {
  for (const locale of ["en", "vi", "ja", "ko", "zh"])
    for (const code of newCodes)
      assert.ok(
        i18n.messages[locale][`errors.code.${code}`],
        `${locale} ${code}`
      )
})

test("an older server without connect links still reads as a setup", () => {
  const setup = contracts.channelSetupSchema.parse({
    telegramAvailable: true,
    messengerAvailable: true,
    messengerWebhookUrl:
      "https://api.bikerental.example/api/channels/messenger",
    publicApiBaseUrl: "https://api.bikerental.example",
  })
  assert.equal(setup.messengerConnectLinkAvailable, false)
  assert.equal(setup.messengerRedirectUri, null)
})

test("the Page list keeps unknown reasons generic and has no token field", () => {
  const pages = contracts.connectPagesSchema.parse({
    selection: "sealed",
    truncated: false,
    expiresAt: "2026-12-10T10:00:00Z",
    pages: [
      {
        id: "1000000001",
        name: "Saigon Bike Rental",
        available: true,
        reasonCode: null,
      },
      {
        id: "1000000002",
        name: "Bike Cafe",
        available: false,
        reasonCode: "missingTasks",
      },
      {
        id: "1000000003",
        name: "Repairs",
        available: false,
        reasonCode: "somethingNew",
      },
    ],
  })
  assert.deepEqual(
    pages.pages.map((page) => page.reasonCode),
    [null, "missingTasks", null]
  )
  assert.equal(
    Object.keys(contracts.connectPageSchema.shape).includes("accessToken"),
    false
  )
  for (const reason of contracts.connectReasonCodes)
    assert.ok(i18n.messages.vi[`connectMessenger.reason.${reason}`], reason)
})

test("the callback reads the code once, removes it from the address and finishes once", () => {
  assert.match(
    callback,
    /if \(started\.current\) return\s+started\.current = true/
  )
  assert.match(
    callback,
    /window\.history\.replaceState\(null, "", window\.location\.pathname\)/
  )
  assert.match(callback, /error === "access_denied"/)
  assert.equal(
    callback.match(/complete\(\{ token, code, state \}\)/g)?.length,
    1
  )
  // Without the token kept before going to Facebook, the person is asked to open the link again.
  assert.match(callback, /if \(!token\) return \{ kind: "missingLink" \}/)
})

test("opening a link changes nothing until the person continues", () => {
  assert.match(landing, /useDescribeMessengerConnectQuery\(token/)
  assert.doesNotMatch(landing, /useEffect/)
  assert.match(
    landing,
    /sessionStorage\.setItem\(connectTokenStorageKey, token\)[\s\S]*?window\.location\.assign\(await start\(token\)\.unwrap\(\)\)/
  )
  assert.doesNotMatch(landing, /userAgent/)
})

test("Messenger offers the link first and keeps pasting a token", () => {
  assert.match(
    panel,
    /kind === "Messenger" && linkAvailable \? \(chosenMode \?\? "link"\) : "paste"/
  )
  assert.match(panel, /t\("channels\.link\.shownOnce"\)/)
  assert.match(panel, /id: "reconnect"/)
  assert.match(panel, /id: "revoke"/)
})
