import assert from "node:assert/strict"
import { after, afterEach, beforeEach, test } from "node:test"
import { act, createElement, StrictMode } from "react"
import { installMountedDom } from "./support/mountedDom.mjs"
import { createSourceLoader, inlineModule } from "./support/sourceModules.mjs"
import {
  openConversation,
  showSession,
  threadIdFromPath,
} from "../src/features/agentChat/hooks/useConversationIdentity.ts"

const dom = installMountedDom()
const { createRoot } = await import("react-dom/client")
globalThis.ResizeObserver = class {
  observe() {}
  disconnect() {}
}

// The address as the Next.js router sees it: it follows router navigation and replaceState calls with a null state.
const route = {
  url: new URL("http://localhost/chat"),
  listeners: new Set(),
  navigations: [],
}
const originalReplaceState = dom.window.history.replaceState.bind(
  dom.window.history
)
function showAddress(href) {
  route.url = new URL(href, "http://localhost")
  route.listeners.forEach((listener) => listener())
}
dom.window.history.replaceState = (data, unused, href) => {
  originalReplaceState(data, unused, href)
  if (data === null) showAddress(href)
}
globalThis.__chat = { route, showAddress, queries: [], stream: null }

const react = import.meta.resolve("react")
const navigation = inlineModule(`
  import { useSyncExternalStore } from "${react}";
  const chat = globalThis.__chat;
  const subscribe = listener => { chat.route.listeners.add(listener); return () => chat.route.listeners.delete(listener); };
  const useUrl = () => useSyncExternalStore(subscribe, () => chat.route.url);
  export const usePathname = () => useUrl().pathname;
  export const useSearchParams = () => useUrl().searchParams;
  const go = href => { chat.route.navigations.push(href); chat.showAddress(href); };
  export const useRouter = () => ({ push: go, replace: go });
`)
const api = inlineModule(`
  const chat = globalThis.__chat;
  const result = { refetch() {}, isFetching: false, isError: false };
  export const useListChatAgentsQuery = () => ({ ...result, isLoading: false, data: [
    { id: "agent-1", name: "Rental helper", status: "Ready", starterPrompts: ["Rent a bike"] },
  ] });
  export const useListChatPluginsQuery = () => ({ data: [] });
  export const useGetAgentVoiceAvailabilityQuery = () => ({ data: { available: true } });
  export const useListChatModelsQuery = () => ({ ...result, currentData: [
    { aiModelDeploymentId: "model-1", displayName: "Rental model", isDefault: true },
  ] });
  export const useGetChatSessionQuery = (args, options) => {
    chat.queries.push({ name: "session", args, options });
    // Still loading: a conversation that created its session must not wait for it.
    return { ...result, isFetching: !options.skip };
  };
  export const useListChatMessagesQuery = (args, options) => {
    chat.queries.push({ name: "messages", args, options });
    return result;
  };
  export const useLazyListChatMessagesQuery = () => [() => {}, result];
  export const useUseLatestChatSessionVersionMutation = () => [() => {}, result];
  export const subscribeToAgentChatStream = (_requestId, listener) => { chat.listener = listener; return () => {}; };
  export const useStreamAgentChatMessageMutation = () => [() => {
    let finish;
    const done = new Promise(resolve => { finish = resolve; });
    chat.stream = { emit: event => chat.listener(event), finish };
    return { unwrap: () => done, abort() {} };
  }];
`)
const stub = (source) => inlineModule(source)
const nothing = (...names) =>
  stub(names.map((name) => `export const ${name} = () => null;`).join("\n"))
const self = "@trungpq15/lumora-core-web/"
const chatComponents = `${self}features/agentChat/components/`
const loader = createSourceLoader({
  "next/navigation": navigation,
  [`${self}components/controls`]: import.meta.resolve("@trungpq15/lumora-ui"),
  [`${self}shared/i18n/useLocale`]: stub(
    "export const useLocale = () => ({ t: key => key });"
  ),
  [`${self}features/agentChat/api/agentChatApi`]: api,
  [`${chatComponents}assistantMarkdown`]: stub(
    `export const AssistantMarkdown = props => props.content;`
  ),
  [`${chatComponents}chatMemoryDialog`]: nothing("ChatMemoryButton"),
  [`${chatComponents}chatActionProposal`]: nothing("ChatActionProposal"),
  [`${chatComponents}chatAttachmentKnowledge`]: nothing(
    "ChatAttachmentKnowledge"
  ),
  [`${chatComponents}chatPinnedPrompt`]: nothing("ChatPinnedPrompt"),
  [`${chatComponents}chatActivity`]: nothing("ChatActivity"),
  [`${chatComponents}chatSessionSwitcher`]: nothing("ChatSessionSwitcher"),
  [`${chatComponents}chatThreadActions`]: nothing("ChatThreadActions"),
  [`${chatComponents}chatPluginPicker`]: nothing(
    "ChatMessagePlugins",
    "ChatPickedPlugins",
    "ChatPluginPicker"
  ),
  [`${chatComponents}chatVoiceControls`]: nothing(
    "ChatVoiceButton",
    "ChatVoicePanel"
  ),
  [`${chatComponents}chatSessionInputs`]:
    stub(`export const ChatSessionInputs = () => null;
    export const ChatSessionInputsSummary = () => null; export const missingRequiredInput = () => false;`),
  [`${chatComponents}chatQuestionForm`]:
    stub(`import { createElement } from "${react}";
    export const ChatQuestionForm = ({ disabled }) => createElement("output", { "data-testid": "question-form", "data-disabled": String(disabled) });`),
  [`${chatComponents}chatApprovalCard`]: nothing("ChatApprovalCard"),
  [`${chatComponents}chatFeedback`]: nothing("ChatFeedback"),
  [`${chatComponents}chatSessionState`]: nothing(
    "ChatSessionOutput",
    "ChatSessionStateNotice",
    "ChatVersionNotice"
  ),
  [`${chatComponents}chatAttachments`]: stub(`
    export const useChatAttachments = () => ({ items: [], progress: null, busy: false, sent() {}, add() {}, discard: async () => true });
    export const ChatAttachmentComposer = () => null; export const ChatAttachmentPicker = () => null;
    export const ChatMessageAttachments = () => null; export const useChatFileDownload = () => () => {}; export const useChatImageRenderer = () => () => null;`),
  [`${self}features/agentChat/hooks/useVoiceConversation`]: stub(
    "export const useVoiceConversation = () => ({ active: false, controller: {}, stop() {} });"
  ),
  [`${self}features/agentChat/model/chatAttachmentUpload`]: stub(
    "export const MAX_CHAT_ATTACHMENTS = 5;"
  ),
  [`${self}features/agentManagement/components/agentSessionPreview`]: stub(
    "export const inputValuesFromText = () => ({});"
  ),
  [`${self}features/agentManagement`]: stub(
    `export const AgentStatus = { Ready: "Ready", Published: "Published" };`
  ),
  [`${self}features/accessControl`]: stub(
    "export const hasPermission = () => false; export const PermissionCode = {};"
  ),
  [`${self}features/auth`]: stub("export const useAuthSession = () => null;"),
  [`${self}shared/api/apiError`]: stub(
    "export const getApiErrorMessage = (_e, fallback) => fallback; export const normalizeApiError = () => ({});"
  ),
  [`${self}shared/components/agentAvatar`]: nothing("AgentAvatar"),
  [`${self}features/billing/components/chatUsageNotice`]:
    nothing("ChatUsageNotice"),
  [`${self}features/billing/hooks/useUsageStatus`]: stub(
    "export const useRefreshUsage = () => () => {};"
  ),
  [`${self}features/billing/model/billingContracts`]: stub(
    `export const USAGE_LIMIT_REACHED = "UsageLimitReached";`
  ),
})
const { AgentChatPage } = await loader.importSource(
  "src/features/agentChat/components/agentChatPage.tsx"
)
const { AgentSessionState } = await import("@trungpq15/lumora-ai-sdk")
let root, container

beforeEach(() => {
  route.navigations.length = 0
  globalThis.__chat.queries.length = 0
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
})
afterEach(async () => {
  await act(() => root.unmount())
  container.remove()
})
after(() => {
  delete globalThis.__chat
  delete globalThis.ResizeObserver
  dom.restore()
})

async function open(address) {
  showAddress(address)
  await act(() =>
    root.render(createElement(StrictMode, null, createElement(AgentChatPage)))
  )
}
const latest = (name) =>
  globalThis.__chat.queries.findLast((query) => query.name === name)
const find = (selector) => container.querySelector(selector)
async function reply(completion = {}) {
  await act(async () => find('[data-testid="chat-starter"]').click())
  const { emit, finish } = globalThis.__chat.stream
  await act(async () => {
    emit({
      type: "started",
      sessionId: "session-1",
      userMessageId: "message-1",
      createdAt: "2026-11-30T01:00:00Z",
    })
    emit({ type: "delta", text: "Which day?" })
    emit({
      type: "completed",
      assistantMessageId: "message-2",
      createdAt: "2026-11-30T01:00:05Z",
      citations: [],
      attachments: [],
      ...completion,
    })
    finish()
  })
}

test("a conversation view starts over for another session, not when it takes over the address of its own", () => {
  const empty = openConversation(null)
  const adopted = showSession({ ...empty, createdSessionId: "a" }, "a")
  assert.deepEqual([adopted.revision, adopted.openedSessionId], [0, null])
  const another = showSession(adopted, "b")
  assert.deepEqual([another.revision, another.openedSessionId], [1, "b"])
  const fresh = showSession(adopted, null)
  assert.deepEqual([fresh.revision, fresh.createdSessionId], [1, null])
  assert.equal(showSession(empty, "a").revision, 1)
  assert.equal(threadIdFromPath("/c/session-1"), "session-1")
  assert.equal(threadIdFromPath("/chat"), null)
})

test("the first reply changes the address without navigating or rebuilding the conversation", async () => {
  await open("/chat?agentId=agent-1")
  const header = find("header")
  const composer = find("textarea")

  await reply()

  assert.equal(route.url.pathname, "/c/session-1")
  assert.equal(route.url.searchParams.get("agentId"), "agent-1")
  assert.deepEqual(route.navigations, [])
  assert.equal(find("header"), header)
  assert.equal(find("textarea"), composer)
  assert.match(container.textContent, /Rent a bike.*Which day\?/s)
  assert.equal(latest("messages").options.skip, true)
  assert.deepEqual(
    [latest("session").args.sessionId, latest("session").options.skip],
    ["session-1", false]
  )
})

test("a reply that asks a question keeps its form usable while the new session is still being read", async () => {
  await open("/chat?agentId=agent-1")

  await reply({
    sessionState: AgentSessionState.WaitingForInput,
    question: {
      question: "Which day?",
      questions: [{ id: "day", question: "Day", type: "text" }],
    },
  })

  assert.equal(route.url.pathname, "/c/session-1")
  assert.equal(
    find('[data-testid="question-form"]').getAttribute("data-disabled"),
    "false"
  )
})

test("a new chat after the first reply starts an empty conversation", async () => {
  await open("/chat?agentId=agent-1")
  await reply()
  const composer = find("textarea")

  await act(async () => find('[data-testid="chat-new-conversation"]').click())

  assert.equal(route.url.pathname, "/chat")
  assert.equal(route.navigations.length, 1)
  assert.notEqual(find("textarea"), composer)
  assert.doesNotMatch(container.textContent, /Which day\?/)
  assert.equal(latest("session").options.skip, true)
})

test("returning to a thread address that is still served by the new-chat page loads that thread", async () => {
  await open("/c/session-1?agentId=agent-1")

  assert.deepEqual(
    [latest("messages").args.sessionId, latest("messages").options.skip],
    ["session-1", false]
  )
})
