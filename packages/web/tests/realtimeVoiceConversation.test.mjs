import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

const source = await readFile(
  new URL(
    "../src/features/agentChat/model/realtimeVoiceConversation.ts",
    import.meta.url
  ),
  "utf8"
)
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText
const modelModule = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
const {
  VoiceConversation,
  VoicePhase,
  VoiceFailure,
  VoiceServerFailureCode,
  mapVoiceServerFailure,
} = await import(modelModule)

test("maps safe server rejection codes to actionable voice failures", () => {
  assert.equal(
    mapVoiceServerFailure(VoiceServerFailureCode.VoiceUnavailable),
    VoiceFailure.Unavailable
  )
  assert.equal(
    mapVoiceServerFailure(VoiceServerFailureCode.AgentNotReady),
    VoiceFailure.AgentNotReady
  )
  assert.equal(
    mapVoiceServerFailure(VoiceServerFailureCode.ProviderUnavailable),
    VoiceFailure.ProviderUnavailable
  )
  assert.equal(
    mapVoiceServerFailure("UsageLimitReached"),
    VoiceFailure.UsageLimit,
    "refused before the call starts"
  )
  assert.equal(
    mapVoiceServerFailure("USAGE_LIMIT_REACHED"),
    VoiceFailure.UsageLimit,
    "ended after the reply that used it up"
  )
  assert.equal(mapVoiceServerFailure("unrecognized"), VoiceFailure.Network)
})

function fixture() {
  let callbacks
  const calls = {
    agentId: "",
    ticket: "",
    muted: [],
    interruptions: 0,
    stopped: 0,
    sessions: [],
    transcripts: [],
  }
  const controller = new VoiceConversation(() => ({
    async connect(agentId, ticket, handlers) {
      calls.agentId = agentId
      calls.ticket = ticket
      callbacks = handlers
      return {
        setMuted: (muted) => calls.muted.push(muted),
        interrupt: () => {
          calls.interruptions++
        },
        stop: () => {
          calls.stopped++
        },
      }
    },
  }))
  const disconnect = controller.connect({
    session: (sessionId) => calls.sessions.push(sessionId),
    transcript: (role, text) => calls.transcripts.push([role, text]),
  })
  return { controller, calls, callbacks: () => callbacks, disconnect }
}

test("connects to the selected agent and publishes provider session and transcript events", async () => {
  const voice = fixture()
  await voice.controller.start("agent-1", "single-use-ticket")
  assert.equal(voice.calls.agentId, "agent-1")
  assert.equal(voice.calls.ticket, "single-use-ticket")
  assert.equal(voice.controller.getSnapshot().phase, VoicePhase.Connecting)
  voice.callbacks().connected()
  voice.callbacks().session("session-1")
  voice.callbacks().transcript("user", "Hello")
  assert.equal(voice.controller.getSnapshot().phase, VoicePhase.Listening)
  assert.deepEqual(voice.calls.sessions, ["session-1"])
  assert.deepEqual(voice.calls.transcripts, [["user", "Hello"]])
  assert.equal(voice.controller.getSnapshot().transcript, "Hello")
  voice.disconnect()
  assert.equal(voice.controller.getSnapshot().phase, VoicePhase.Off)
})

test("mute and interrupt use the live connection without ending the session", async () => {
  const voice = fixture()
  await voice.controller.start("agent-2", "single-use-ticket")
  voice.callbacks().connected()
  voice.controller.toggleMute()
  assert.equal(voice.controller.getSnapshot().phase, VoicePhase.Muted)
  voice.controller.interrupt()
  assert.equal(voice.controller.getSnapshot().phase, VoicePhase.Muted)
  assert.deepEqual(voice.calls.muted, [true])
  assert.equal(voice.calls.interruptions, 1)
  assert.equal(voice.calls.stopped, 0)
  voice.controller.stop()
  assert.equal(voice.calls.stopped, 1)
})

test("stale provider callbacks are ignored after exit and provider errors are explicit", async () => {
  const voice = fixture()
  await voice.controller.start("agent-3", "single-use-ticket")
  const staleCallbacks = voice.callbacks()
  voice.controller.stop()
  staleCallbacks.session("late-session")
  assert.deepEqual(voice.calls.sessions, [])

  await voice.controller.start("agent-3", "single-use-ticket")
  voice.callbacks().failed(VoiceFailure.Network)
  assert.equal(voice.controller.getSnapshot().phase, VoicePhase.Error)
  assert.equal(voice.controller.getSnapshot().failure, VoiceFailure.Network)
  voice.disconnect()
})

test("provider connection failures stay explicit", async () => {
  let connectCalls = 0
  const controller = new VoiceConversation(() => ({
    async connect() {
      connectCalls++
      throw new Error("provider unavailable")
    },
  }))
  await controller.start("agent-4", "single-use-ticket")
  assert.equal(connectCalls, 1)
  assert.equal(controller.getSnapshot().phase, VoicePhase.Error)
  assert.equal(controller.getSnapshot().failure, VoiceFailure.Network)
})

const viewSource = await readFile(
  new URL(
    "../src/features/agentChat/components/chatVoiceControls.tsx",
    import.meta.url
  ),
  "utf8"
)
const viewCompiled = ts
  .transpileModule(viewSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX },
  })
  .outputText.replace(/from "([^"]+)"/g, (_match, specifier) => {
    const resolved =
      specifier === "@trungpq15/lumora-core-web/components/controls"
        ? import.meta.resolve("@trungpq15/lumora-ui")
        : specifier.endsWith("/realtimeVoiceConversation")
          ? modelModule
          : specifier.endsWith("/useLocale")
            ? `data:text/javascript;base64,${Buffer.from("export const useLocale = () => ({ t: key => key });").toString("base64")}`
            : import.meta.resolve(specifier)
    return `from "${resolved}"`
  })
const { ChatVoiceButton, ChatVoicePanel } = await import(
  `data:text/javascript;base64,${Buffer.from(viewCompiled).toString("base64")}`
)
const panel = (snapshot) =>
  renderToStaticMarkup(
    createElement(ChatVoicePanel, {
      snapshot,
      onRetry() {},
      onMute() {},
      onInterrupt() {},
      onExit() {},
    })
  )

test("voice button is an accessible icon action next to Send", () => {
  const html = renderToStaticMarkup(
    createElement(ChatVoiceButton, {
      consent: "consent",
      disabled: false,
      onStart() {},
    })
  )
  assert.match(html, /aria-label="chat.voice.start"/)
  assert.match(html, /data-testid="chat-voice-start"/)
  assert.match(html, /type="button"/)
  assert.doesNotMatch(html, />chat.voice.title</)
})

test("voice panel announces the phase and only offers interrupt while replies are spoken", () => {
  const speaking = panel({
    phase: VoicePhase.Speaking,
    muted: false,
    transcript: "Hello",
  })
  assert.match(speaking, /role="status"/)
  assert.match(speaking, /data-phase="speaking"/)
  assert.match(speaking, /aria-label="chat.voice.interrupt"/)
  assert.match(speaking, /aria-label="chat.voice.exit"/)
  assert.match(speaking, /Hello/)

  const thinking = panel({
    phase: VoicePhase.Thinking,
    muted: false,
    transcript: "",
  })
  assert.match(thinking, /chat.voice.thinking/)
  assert.doesNotMatch(thinking, /chat.voice.interrupt/)

  const lookingUp = panel({
    phase: VoicePhase.LookingUp,
    muted: false,
    transcript: "What is the return policy?",
  })
  assert.match(lookingUp, /data-phase="lookingUp"/)
  assert.match(lookingUp, /chat.voice.lookingUp/)
  assert.doesNotMatch(lookingUp, /chat.voice.interrupt/)

  const failed = panel({
    phase: VoicePhase.Error,
    muted: false,
    transcript: "",
    failure: VoiceFailure.Unsupported,
  })
  assert.match(failed, /role="alert"/)
  assert.match(failed, /chat.voice.unsupported/)
  assert.match(
    failed,
    /aria-label="chat.retry"[^>]*disabled=""|disabled=""[^>]*aria-label="chat.retry"/
  )
})
