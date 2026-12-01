import assert from "node:assert/strict"
import { mock, test } from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

const inlineModule = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`

let browserOnline = true
globalThis.window = new EventTarget()
globalThis.document = Object.assign(new EventTarget(), {
  visibilityState: "visible",
})
Object.defineProperty(globalThis.navigator, "onLine", {
  configurable: true,
  get: () => browserOnline,
})

const loader = createSourceLoader({
  "@trungpq15/lumora-core-web/shared/config/clientEnv": inlineModule(
    `export const clientEnv = { apiBaseUrl: "http://api.test/api/" };`
  ),
  "@trungpq15/lumora-ui": inlineModule(`
    export const createToastManager = () => ({
      add: (options) => { globalThis.__toasts.push(options); return options.id ?? "generated"; },
      close: (id) => { globalThis.__closed.push(id); },
    });
  `),
})
const monitor = await loader.importSource("src/shared/api/connectionMonitor.ts")
const { notify, NoticeTone } = await loader.importSource(
  "src/shared/lib/notify.ts"
)
const { ConnectionStatus } = monitor

const flush = () => new Promise((resolve) => setImmediate(resolve))

test("a failed API request marks the server unreachable until a probe gets an answer", async (t) => {
  const changes = []
  const unsubscribe = monitor.subscribeToConnection(() =>
    changes.push(monitor.getConnectionSnapshot())
  )
  t.after(unsubscribe)
  const requested = []
  t.mock.method(globalThis, "fetch", async (url) => {
    requested.push(url)
    return new Response("{}", { status: 200 })
  })

  monitor.reportApiResponse(404)
  monitor.reportApiResponse(500)
  monitor.reportApiResponse(undefined)
  assert.equal(
    monitor.getConnectionSnapshot(),
    ConnectionStatus.Online,
    "answers from the API, even errors, mean it is reachable"
  )

  monitor.reportApiResponse("FETCH_ERROR")
  assert.equal(
    monitor.getConnectionSnapshot(),
    ConnectionStatus.ServerUnreachable
  )

  assert.equal(await monitor.probeConnection(), ConnectionStatus.Online)
  assert.deepEqual(requested, ["http://api.test/api/system/status"])
  assert.deepEqual(changes, [
    ConnectionStatus.ServerUnreachable,
    ConnectionStatus.Online,
  ])
})

test("gateway errors count as an unreachable server", (t) => {
  const unsubscribe = monitor.subscribeToConnection(() => {})
  t.after(() => {
    monitor.reportApiResponse(200)
    unsubscribe()
  })
  monitor.reportApiResponse(502)
  assert.equal(
    monitor.getConnectionSnapshot(),
    ConnectionStatus.ServerUnreachable
  )
  monitor.reportApiResponse(504)
  assert.equal(
    monitor.getConnectionSnapshot(),
    ConnectionStatus.ServerUnreachable
  )
})

test("going offline waits for the network, then confirms the API before reporting online", async (t) => {
  mock.timers.enable({ apis: ["setTimeout"] })
  t.after(() => mock.timers.reset())
  const unsubscribe = monitor.subscribeToConnection(() => {})
  t.after(unsubscribe)
  let apiUp = false
  t.mock.method(globalThis, "fetch", async () => {
    if (!apiUp) throw new TypeError("Failed to fetch")
    return new Response("{}", { status: 200 })
  })

  browserOnline = false
  window.dispatchEvent(new Event("offline"))
  assert.equal(monitor.getConnectionSnapshot(), ConnectionStatus.Offline)

  browserOnline = true
  window.dispatchEvent(new Event("online"))
  await flush()
  assert.equal(
    monitor.getConnectionSnapshot(),
    ConnectionStatus.ServerUnreachable,
    "the network is back but the API does not answer yet"
  )

  apiUp = true
  mock.timers.tick(30_000)
  await flush()
  assert.equal(
    monitor.getConnectionSnapshot(),
    ConnectionStatus.Online,
    "the scheduled retry reconnects"
  )
})

test("notify sends each tone with its own timeout, urgency and action", () => {
  globalThis.__toasts = []
  globalThis.__closed = []
  const onClick = () => {}

  notify.success("Saved")
  notify.error("Could not save", { description: "Try again later." })
  const id = notify.offline("You're offline", {
    id: "connection",
    action: { label: "Try now", onClick },
  })
  notify.dismiss(id)

  const [success, error, offline] = globalThis.__toasts
  assert.deepEqual(
    [success.type, success.timeout, success.priority, success.actionProps],
    [NoticeTone.Success, 4_000, "low", undefined]
  )
  assert.deepEqual(
    [error.type, error.priority, error.description],
    [NoticeTone.Error, "high", "Try again later."]
  )
  assert.equal(
    offline.timeout,
    0,
    "the connection message stays until the connection is back"
  )
  assert.deepEqual(offline.actionProps, { children: "Try now", onClick })
  assert.deepEqual(globalThis.__closed, ["connection"])
})
