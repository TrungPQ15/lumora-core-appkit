import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { TooltipProvider } from "@trungpq15/lumora-ui"
import ts from "typescript"

const inlineModule = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
const api = inlineModule(`
  export const calls = [];
  export const state = { loading: false, error: false, agents: [
    { id: "agent-1", name: "Study tutor", status: "Ready" },
    { id: "agent-2", name: "Other tutor", status: "Published" },
  ] };
  const result = { refetch() {}, isFetching: false, isError: false };
  export const useListChatAgentsQuery = () => ({
    ...result, data: state.agents, isLoading: state.loading, isError: state.error,
  });
  export const useListChatPluginsQuery = () => ({ data: [], isSuccess: true });
  export const useGetAgentVoiceAvailabilityQuery = () => ({ data: { available: true } });
  export const useListChatModelsQuery = () => ({ ...result, currentData: [
    { aiModelDeploymentId: "model-1", displayName: "Tutor model", isDefault: true },
  ] });
  export const useListChatSessionsQuery = (args, options) => {
    calls.push({ name: "sessions", args, options });
    return { ...result, currentData: { items: [] } };
  };
  export const useGetChatSessionQuery = (args, options) => {
    calls.push({ name: "session", args, options });
    return result;
  };
  export const useListChatMessagesQuery = (args, options) => {
    calls.push({ name: "messages", args, options });
    return { ...result, currentData: options.skip ? undefined : { items: [
      { id: "message-1", role: "User", content: "Explain this lesson" },
    ] } };
  };
  export const useLazyListChatMessagesQuery = () => [() => {}, result];
  export const useStreamAgentChatMessageMutation = () => [() => {}];
  export const useUseLatestChatSessionVersionMutation = () => [() => {}, result];
  export const useCleanupChatAttachmentsMutation = () => [() => {}, result];
  export const subscribeToAgentChatStream = () => () => {};
`)
const navigation = inlineModule(`
  export const usePathname = () => "/chat";
  export const useSearchParams = () => new URLSearchParams("agentId=agent-2&modelId=page-model");
  export const useRouter = () => ({
    push() { throw new Error("Unexpected navigation"); },
    replace() { throw new Error("Unexpected navigation"); },
  });
`)
const locale = inlineModule(
  "export const useLocale = () => ({ t: key => key });"
)
const attachments = inlineModule(`
  export const useChatAttachments = () => ({ items: [], progress: null, busy: false });
  export const ChatAttachmentComposer = () => null;
  export const ChatAttachmentPicker = () => null;
  export const ChatMessageAttachments = () => null;
  export const useChatFileDownload = () => () => {}; export const useChatImageRenderer = () => () => null;
`)
const voice = inlineModule(`
  export const useVoiceConversation = () => ({
    active: false, controller: {}, stop() {},
  });
  export const ChatVoiceButton = () => "voice-button";
  export const ChatVoicePanel = () => "voice-panel";
`)
// Plan usage is covered by the billing tests; chat only needs the notice slot and the refresh hook.
const usage = inlineModule(`
  export function ChatUsageNotice() { return null; }
  export function useRefreshUsage() { return () => {}; }
  export const USAGE_LIMIT_REACHED = "USAGE_LIMIT_REACHED";
`)
const actions = inlineModule(`
  export const ChatSessionSwitcher = (props) => "session-switcher:" + (props.currentTitle ?? "none") + (props.titleLoading ? ":loading" : "");
  export const ChatThreadActions = () => "thread-action";
  export const AssistantMarkdown = () => null;
  export const ChatActivity = () => null;
  export const ChatActionProposal = () => null;
  export const ChatAttachmentKnowledge = () => null;
  export const ChatPinnedPrompt = () => null;
  export const pinnedPromptId = () => null;
  export const AgentAvatar = (props) => "avatar:" + props.name;
  export const ChatDeleteAllDialog = (props) => props.open ? "delete-all-dialog" : null;
`)
const agentStatus = inlineModule(
  'export const AgentStatus = { Ready: "Ready", Published: "Published" };'
)
const auth = inlineModule("export const useAuthSession = () => null;")
const accessControl = inlineModule(
  'export const hasPermission = () => false; export const PermissionCode = { AgentManageKnowledge: "CAN_MANAGE_AGENT_KNOWLEDGE" };'
)
const apiError = inlineModule(
  "export const getApiErrorMessage = (_error, fallback) => fallback; export const normalizeApiError = (error) => ({ errorCode: error?.errorCode });"
)
const persistentSource = await readFile(
  new URL("../src/shared/hooks/usePersistentState.ts", import.meta.url),
  "utf8"
)
const persistent = inlineModule(
  ts
    .transpileModule(persistentSource, {
      compilerOptions: { module: ts.ModuleKind.ESNext },
    })
    .outputText.replace(
      /from "([^"]+)"/g,
      (_match, specifier) => `from "${import.meta.resolve(specifier)}"`
    )
)
const composerSource = await readFile(
  new URL(
    "../src/features/agentChat/components/chatComposer.tsx",
    import.meta.url
  ),
  "utf8"
)
const composer = inlineModule(
  ts
    .transpileModule(composerSource, {
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        jsx: ts.JsxEmit.ReactJSX,
      },
    })
    .outputText.replace(
      /from "([^"]+)"/g,
      (_match, specifier) =>
        `from "${
          specifier === "@trungpq15/lumora-core-web/components/controls"
            ? import.meta.resolve("@trungpq15/lumora-ui")
            : specifier.endsWith("/useLocale")
              ? locale
              : import.meta.resolve(specifier)
        }"`
    )
)
const identitySource = await readFile(
  new URL(
    "../src/features/agentChat/hooks/useConversationIdentity.ts",
    import.meta.url
  ),
  "utf8"
)
const identity = inlineModule(
  ts
    .transpileModule(identitySource, {
      compilerOptions: { module: ts.ModuleKind.ESNext },
    })
    .outputText.replace(
      /from "([^"]+)"/g,
      (_match, specifier) => `from "${import.meta.resolve(specifier)}"`
    )
)
const source = await readFile(
  new URL(
    "../src/features/agentChat/components/agentChatPage.tsx",
    import.meta.url
  ),
  "utf8"
)
const compiled = ts
  .transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX },
  })
  .outputText.replace(/from "([^"]+)"/g, (_match, specifier) => {
    const resolved =
      specifier === "next/navigation"
        ? navigation
        : specifier === "@trungpq15/lumora-core-web/components/controls"
          ? import.meta.resolve("@trungpq15/lumora-ui")
          : specifier.endsWith("/agentChatApi")
            ? api
            : specifier.endsWith("/useLocale")
              ? locale
              : specifier.endsWith("/chatAttachments")
                ? attachments
                : specifier.endsWith("/chatAttachmentUpload")
                  ? inlineModule("export const MAX_CHAT_ATTACHMENTS = 5;")
                  : specifier.endsWith("/generatedFileLinks")
                    ? new URL(
                        "../src/features/agentChat/model/generatedFileLinks.ts",
                        import.meta.url
                      ).href
                    : specifier.endsWith("/activityDisplay")
                      ? new URL(
                          "../src/features/agentChat/model/activityDisplay.ts",
                          import.meta.url
                        ).href
                      : specifier.endsWith("/chatSessionInputs")
                        ? inlineModule(
                            "export const ChatSessionInputs = () => null; export const ChatSessionInputsSummary = () => null; export const missingRequiredInput = () => false;"
                          )
                        : specifier.endsWith("/agentSessionPreview")
                          ? inlineModule(
                              "export const inputValuesFromText = () => ({});"
                            )
                          : specifier.endsWith("/chatQuestionForm")
                            ? inlineModule(
                                "export const ChatQuestionForm = () => null;"
                              )
                            : specifier.endsWith("/chatFeedback")
                              ? inlineModule(
                                  "export const ChatFeedback = () => null;"
                                )
                              : specifier.endsWith("/chatMemoryDialog")
                                ? inlineModule(
                                    "export const ChatMemoryButton = () => null;"
                                  )
                                : specifier.endsWith("/chatApprovalCard")
                                  ? inlineModule(
                                      "export const ChatApprovalCard = () => null;"
                                    )
                                  : specifier.endsWith("/myPluginsPanel")
                                    ? inlineModule(
                                        "export const ChatPluginConnectBar = () => null;"
                                      )
                                    : specifier.endsWith("/chatSessionState")
                                      ? inlineModule(
                                          "export const ChatSessionOutput = () => null; export const ChatSessionStateNotice = () => null; export const ChatVersionNotice = () => null;"
                                        )
                                      : specifier.endsWith("/chatComposer")
                                        ? composer
                                        : specifier.endsWith(
                                              "/useConversationIdentity"
                                            )
                                          ? identity
                                          : specifier.endsWith(
                                                "/chatPluginPicker"
                                              )
                                            ? inlineModule(
                                                "export const ChatPluginPicker = () => null; export const ChatPickedPlugins = () => null; export const ChatMessagePlugins = () => null;"
                                              )
                                            : /\/(useVoiceConversation|chatVoiceControls)$/.test(
                                                  specifier
                                                )
                                              ? voice
                                              : /\/(chatSessionSwitcher|chatThreadActions|assistantMarkdown|chatActivity|chatActionProposal|chatAttachmentKnowledge|chatPinnedPrompt|pinnedPrompt|agentAvatar)$/.test(
                                                    specifier
                                                  )
                                                ? actions
                                                : specifier.endsWith(
                                                      "/agentChatContracts"
                                                    )
                                                  ? import.meta
                                                      .resolve("@trungpq15/lumora-ai-sdk")
                                                  : specifier.endsWith(
                                                        "/agentManagement"
                                                      )
                                                    ? agentStatus
                                                    : specifier ===
                                                        "@trungpq15/lumora-core-web/features/auth"
                                                      ? auth
                                                      : specifier ===
                                                          "@trungpq15/lumora-core-web/features/accessControl"
                                                        ? accessControl
                                                        : specifier.endsWith(
                                                              "/apiError"
                                                            )
                                                          ? apiError
                                                          : specifier.endsWith(
                                                                "/usePersistentState"
                                                              )
                                                            ? persistent
                                                            : /\/(chatUsageNotice|useUsageStatus|billingContracts)$/.test(
                                                                  specifier
                                                                )
                                                              ? usage
                                                              : import.meta.resolve(
                                                                  specifier
                                                                )
    return `from "${resolved}"`
  })
const { AgentChatPage } = await import(inlineModule(compiled))
const switcherSource = await readFile(
  new URL(
    "../src/features/agentChat/components/chatSessionSwitcher.tsx",
    import.meta.url
  ),
  "utf8"
)
const switcherCompiled = ts
  .transpileModule(switcherSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX },
  })
  .outputText.replace(/from "([^"]+)"/g, (_match, specifier) => {
    const resolved =
      specifier === "@trungpq15/lumora-core-web/components/controls"
        ? import.meta.resolve("@trungpq15/lumora-ui")
        : specifier.endsWith("/agentChatApi")
          ? api
          : specifier.endsWith("/useLocale")
            ? locale
            : specifier.endsWith("/chatDeleteAllAction")
              ? actions
              : specifier.endsWith("/apiError")
                ? apiError
                : import.meta.resolve(specifier)
    return `from "${resolved}"`
  })
const { ChatSessionSwitcher } = await import(inlineModule(switcherCompiled))
const dragSource = await readFile(
  new URL(
    "../src/features/agentChat/hooks/useFloatingChatDrag.ts",
    import.meta.url
  ),
  "utf8"
)
const dragCompiled = ts
  .transpileModule(dragSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  })
  .outputText.replace(
    /from "([^"]+)"/g,
    (_match, specifier) =>
      `from "${
        specifier.endsWith("/floatingChatPosition")
          ? new URL(
              "../src/features/agentChat/model/floatingChatPosition.ts",
              import.meta.url
            ).href
          : import.meta.resolve(specifier)
      }"`
  )
const floatingSource = await readFile(
  new URL(
    "../src/features/agentChat/components/floatingAgentChat.tsx",
    import.meta.url
  ),
  "utf8"
)
const floatingCompiled = ts
  .transpileModule(floatingSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX },
  })
  .outputText.replace(/from "([^"]+)"/g, (_match, specifier) => {
    const resolved =
      specifier === "@trungpq15/lumora-core-web/components/controls"
        ? import.meta.resolve("@trungpq15/lumora-ui")
        : specifier.endsWith("/useLocale")
          ? locale
          : specifier.endsWith("/agentChatPage")
            ? inlineModule(compiled)
            : specifier.endsWith("/useFloatingChatDrag")
              ? inlineModule(dragCompiled)
              : import.meta.resolve(specifier)
    return `from "${resolved}"`
  })
const { FloatingAgentChat } = await import(inlineModule(floatingCompiled))
const { calls, state } = await import(api)
const render = (props) => {
  calls.length = 0
  return renderToStaticMarkup(
    createElement(TooltipProvider, null, createElement(AgentChatPage, props))
  )
}

test("launcher is accessible and does not mount a conversation before being opened", () => {
  calls.length = 0
  const html = renderToStaticMarkup(createElement(FloatingAgentChat))
  assert.match(html, /aria-label="chat.popup.open"/)
  assert.match(html, /aria-haspopup="dialog"/)
  assert.match(html, /aria-expanded="false"/)
  assert.doesNotMatch(html, /<textarea|chat.history/)
  assert.equal(calls.length, 0)
})

test("quick chat ignores page agent/session parameters and never loads history", () => {
  const html = render({
    mode: "popup",
    initialSessionId: "unrelated-page-session",
  })
  assert.match(html, /Study tutor/)
  assert.match(html, /chat.chooseAgent/)
  assert.match(html, /chat.chooseModel/)
  assert.match(html, /chat.send/)
  assert.match(html, /voice-button.*aria-label="chat.send"/s)
  assert.match(
    html,
    /data-testid="chat-composer-disclaimer"[^>]*>chat.composerDisclaimer</
  )
  assert.doesNotMatch(
    html,
    /<header|session-switcher|avatar:|thread-action|chat.resend|chat.composerHint/
  )
  assert.equal(
    calls.some((call) => call.name === "sessions"),
    false
  )
  assert.equal(calls.find((call) => call.name === "session").options.skip, true)
  assert.equal(
    calls.find((call) => call.name === "messages").options.skip,
    true
  )
})

test("full chat shows a group-style header with the agent, its history switcher and message copy, without a second agent picker", () => {
  const html = render({
    initialSessionId: "existing-session",
    leading: createElement("a", { href: "/chat" }, "back-link"),
  })
  // The agent is chosen in the inbox, so the composer only offers the model, files, voice and send.
  assert.doesNotMatch(html, /chat.chooseAgent/)
  assert.match(html, /chat.chooseModel/)
  assert.match(html, /voice-button.*aria-label="chat.send"/s)
  assert.match(html, /chat.composerDisclaimer/)
  assert.doesNotMatch(html, /voice-panel/)
  assert.match(
    html,
    /<header[^>]*>.*back-link.*avatar:Other tutor.*<h1[^>]*>Other tutor<\/h1>.*session-switcher:none:loading.*chat.newChat.*<\/header>/s
  )
  assert.doesNotMatch(html, /<aside/)
  assert.match(html, /Explain this lesson/)
  assert.match(html, /chat.copy/)
  assert.doesNotMatch(html, /chat.resend/)
  // The switcher owns the history list and loads it only when opened.
  assert.equal(
    calls.some((call) => call.name === "sessions"),
    false
  )
  assert.equal(
    calls.find((call) => call.name === "messages").args.sessionId,
    "existing-session"
  )
})

test("full chat keeps the leading Back control reachable before a conversation can render", () => {
  state.loading = true
  assert.match(
    render({ leading: createElement("a", { href: "/chat" }, "back-link") }),
    /back-link.*chat.loadingAgents/s
  )
  state.loading = false
})

test("the history switcher names the open conversation and loads the list only while opened", () => {
  calls.length = 0
  const props = {
    agentId: "agent-1",
    currentId: null,
    currentTitle: null,
    disabled: false,
    deleteAllDisabled: false,
    onSelect() {},
    onDeletedAll() {},
  }
  const html = renderToStaticMarkup(createElement(ChatSessionSwitcher, props))
  assert.match(html, /data-testid="chat-session-switcher"/)
  assert.match(html, /aria-label="chat.history: chat.newChat"/)
  assert.doesNotMatch(html, /chat-session-item|delete-all-dialog/)
  const sessions = calls.find((call) => call.name === "sessions")
  assert.deepEqual(sessions.args, { agentId: "agent-1", cursor: undefined })
  assert.equal(sessions.options.skip, true)
  assert.equal(sessions.options.refetchOnMountOrArgChange, true)
  assert.match(
    renderToStaticMarkup(
      createElement(ChatSessionSwitcher, {
        ...props,
        currentTitle: "Lesson plan",
      })
    ),
    /chat-session-title">Lesson plan</
  )
  // While an existing thread's title loads, show a placeholder instead of flashing "new chat".
  const loading = renderToStaticMarkup(
    createElement(ChatSessionSwitcher, {
      ...props,
      currentId: "s-1",
      titleLoading: true,
    })
  )
  assert.match(loading, /aria-label="chat.history: chat.loadingHistory"/)
  assert.match(loading, /chat-session-title-loading/)
  assert.doesNotMatch(loading, /chat.newChat/)
})

test("popup exposes loading, retryable API errors and no-ready-agent states", () => {
  state.loading = true
  assert.match(
    render({ mode: "popup" }),
    /role="status"[^>]*>chat.loadingAgents/
  )
  state.loading = false
  state.error = true
  assert.match(render({ mode: "popup" }), /role="alert"/)
  assert.match(render({ mode: "popup" }), /chat.retry/)
  state.error = false
  const agents = state.agents
  state.agents = [{ id: "not-ready", status: "Provisioning" }]
  assert.match(render({ mode: "popup" }), /chat.noReadyAgents/)
  state.agents = agents
})

function withStorage(entries, run) {
  const store = new Map(
    Object.entries(entries).map(([key, value]) => [key, JSON.stringify(value)])
  )
  const descriptors = ["localStorage", "window"].map((name) => [
    name,
    Object.getOwnPropertyDescriptor(globalThis, name),
  ])
  const events = []
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => store.set(key, String(value)),
      removeItem: (key) => store.delete(key),
    },
  })
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      CustomEvent,
      dispatchEvent: (event) => events.push(event.detail),
      addEventListener() {},
      removeEventListener() {},
    },
  })
  try {
    return run(store, events)
  } finally {
    for (const [name, descriptor] of descriptors) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor)
      else delete globalThis[name]
    }
  }
}

test("popup reopens the conversation it showed last for the remembered agent", () => {
  withStorage(
    {
      "popup-key": {
        agentId: "agent-2",
        sessions: { "agent-2": "kept-session", "agent-1": "other" },
      },
    },
    () => {
      const html = render({
        mode: "popup",
        popupStorageKey: "popup-key",
        initialSessionId: "unrelated-page-session",
      })
      assert.match(html, /Other tutor/)
      assert.match(html, /Explain this lesson/)
      assert.doesNotMatch(html, /<header|session-switcher/)
      const messages = calls.find((call) => call.name === "messages")
      assert.equal(messages.options.skip, false)
      assert.equal(messages.args.sessionId, "kept-session")
    }
  )
})

test("popup ignores corrupt or unknown saved state and falls back to a new chat with the first agent", () => {
  for (const saved of [
    { agentId: 42, sessions: "x" },
    { agentId: "removed-agent", sessions: { "removed-agent": "gone" } },
    "not-json-object",
  ]) {
    withStorage({ "popup-key": saved }, () => {
      const html = render({ mode: "popup", popupStorageKey: "popup-key" })
      assert.match(html, /Study tutor/)
      assert.equal(
        calls.find((call) => call.name === "messages").options.skip,
        true
      )
    })
  }
})

test("persistent state helpers round-trip JSON, notify listeners and survive unavailable storage", async () => {
  const { readStoredValue, writeStoredValue, isBoolean } = await import(
    persistent
  )
  withStorage({}, (store, events) => {
    writeStoredValue("lumora-sidebar-collapsed", true)
    assert.equal(store.get("lumora-sidebar-collapsed"), "true")
    assert.equal(readStoredValue("lumora-sidebar-collapsed"), true)
    writeStoredValue("lumora-sidebar-collapsed", undefined)
    assert.equal(store.has("lumora-sidebar-collapsed"), false)
    store.set("broken", "{oops")
    assert.equal(readStoredValue("broken"), undefined)
    assert.deepEqual(events, [
      "lumora-sidebar-collapsed",
      "lumora-sidebar-collapsed",
    ])
  })
  assert.equal(isBoolean(false), true)
  assert.equal(isBoolean("false"), false)
})

test("focus mode (running exam) hides the launcher entirely", () => {
  const visible = renderToStaticMarkup(createElement(FloatingAgentChat))
  const hidden = renderToStaticMarkup(
    createElement(FloatingAgentChat, { hidden: true })
  )
  assert.match(visible, /^<div class="fixed/)
  assert.match(hidden, /^<div class="hidden"/)
  assert.match(hidden, /aria-expanded="false"/)
})
