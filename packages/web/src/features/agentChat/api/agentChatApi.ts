import {
  ApiTag,
  ApiTagId,
  baseApi,
} from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { runAiSdkQuery } from "@trungpq15/lumora-core-web/shared/api/aiSdkQuery"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import { getRequest } from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  agentVoiceAvailabilitySchema,
  type AgentVoiceAvailability,
} from "@trungpq15/lumora-core-web/features/agentChat/model/agentChatContracts"
import type {
  AgentMessageFeedback,
  AgentMessageFeedbackResponse,
  ActionProposal,
  ActionResult,
  AgentChatResponse,
  AgentKnowledgeFileUploadResponse,
  AgentChatRun,
  AgentChatStreamEvent,
  AgentListItemResponse,
  SendAgentChatMessageRequest,
  AgentChatModel,
  AgentChatPlugin,
  AgentChatSessionsPage,
  AgentChatMessagesPage,
  AgentVoiceTicketResponse,
  AgentChatPageQuery,
  AgentChatSession,
  ChatAttachment,
  ChatAttachmentUpload,
  ChatAttachmentLink,
  ChatAttachmentText,
  ChatAttachmentTable,
  CreateChatAttachment,
  UpdateChatSession,
} from "@trungpq15/lumora-ai-sdk"

type SendAgentChatMessageArgs = SendAgentChatMessageRequest &
  Readonly<{ agentId: string }>
type StreamAgentChatMessageArgs = SendAgentChatMessageArgs &
  Readonly<{ requestId: string }>
type AgentChatStreamListener = (event: AgentChatStreamEvent) => void

const streamListeners = new Map<string, Set<AgentChatStreamListener>>()

export function subscribeToAgentChatStream(
  requestId: string,
  listener: AgentChatStreamListener
): () => void {
  const listeners =
    streamListeners.get(requestId) ?? new Set<AgentChatStreamListener>()
  listeners.add(listener)
  streamListeners.set(requestId, listeners)

  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) streamListeners.delete(requestId)
  }
}

function publishAgentChatStreamEvent(
  requestId: string,
  event: AgentChatStreamEvent
): void {
  for (const listener of streamListeners.get(requestId) ?? []) listener(event)
}

export const agentChatApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getChatSession: build.query<
      AgentChatSession,
      { agentId: string; sessionId: string }
    >({
      queryFn: ({ agentId, sessionId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.getSession(agentId, sessionId)
        ),
      providesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.ChatSessions, id: agentId },
      ],
    }),
    updateChatSession: build.mutation<
      AgentChatSession,
      { agentId: string; sessionId: string; body: UpdateChatSession }
    >({
      queryFn: ({ agentId, sessionId, body }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.updateSession(agentId, sessionId, body)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.ChatSessions, id: agentId },
      ],
    }),
    // Phase 17: rates an answer of the user's own conversation; the chat keeps the rating locally, so nothing refetches.
    rateChatMessage: build.mutation<
      AgentMessageFeedbackResponse,
      {
        agentId: string
        sessionId: string
        messageId: string
        rating: AgentMessageFeedback | null
      }
    >({
      queryFn: ({ agentId, sessionId, messageId, rating }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.rateMessage(agentId, sessionId, messageId, rating)
        ),
    }),
    // Phase 16: an idle conversation moves to the agent's latest published version.
    useLatestChatSessionVersion: build.mutation<
      AgentChatSession,
      { agentId: string; sessionId: string }
    >({
      queryFn: ({ agentId, sessionId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.useLatestVersion(agentId, sessionId)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.ChatSessions, id: agentId },
      ],
    }),
    deleteChatSession: build.mutation<
      null,
      { agentId: string; sessionId: string }
    >({
      queryFn: ({ agentId, sessionId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, async (client) => {
          await client.chat.deleteSession(agentId, sessionId)
          return null
        }),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.ChatSessions, id: agentId },
      ],
    }),
    deleteAllChatSessions: build.mutation<number, string>({
      queryFn: (agentId, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.deleteAllSessions(agentId)
        ),
      invalidatesTags: (_result, _error, agentId) => [
        { type: ApiTag.ChatSessions, id: agentId },
      ],
    }),
    createChatAttachment: build.mutation<
      ChatAttachmentUpload,
      { agentId: string; body: CreateChatAttachment }
    >({
      queryFn: ({ agentId, body }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.createAttachment(agentId, body)
        ),
    }),
    verifyChatAttachment: build.mutation<
      ChatAttachment,
      { agentId: string; attachmentId: string }
    >({
      queryFn: ({ agentId, attachmentId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.verifyAttachment(agentId, attachmentId)
        ),
    }),
    // A read link that expires after five minutes; the browser reads the file from storage.
    downloadChatAttachment: build.mutation<
      ChatAttachmentLink,
      { agentId: string; attachmentId: string }
    >({
      queryFn: ({ agentId, attachmentId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.attachmentLink(agentId, attachmentId)
        ),
    }),
    // Fetched when the sheet menu opens; nothing to cache between messages.
    listChatAttachmentTables: build.mutation<
      ChatAttachmentTable[],
      { agentId: string; attachmentId: string }
    >({
      queryFn: ({ agentId, attachmentId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.listAttachmentTables(agentId, attachmentId)
        ),
    }),
    downloadChatAttachmentTable: build.mutation<
      ChatAttachmentLink,
      { agentId: string; attachmentId: string; tableId: string }
    >({
      queryFn: ({ agentId, attachmentId, tableId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.attachmentTableLink(agentId, attachmentId, tableId)
        ),
    }),
    // The extracted text of a PDF or Word attachment (Phase 8).
    previewChatAttachmentText: build.mutation<
      ChatAttachmentText,
      { agentId: string; attachmentId: string }
    >({
      queryFn: ({ agentId, attachmentId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.previewAttachmentText(agentId, attachmentId)
        ),
    }),
    deleteChatAttachment: build.mutation<
      null,
      { agentId: string; attachmentId: string }
    >({
      queryFn: ({ agentId, attachmentId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, async (client) => {
          await client.chat.deleteAttachment(agentId, attachmentId)
          return null
        }),
    }),
    cleanupChatAttachments: build.mutation<number, string>({
      queryFn: (agentId, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.chat.cleanupAttachments(agentId)
        ),
    }),
    listChatModels: build.query<AgentChatModel[], string>({
      queryFn: (agentId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.chat.listModels(agentId)
        ),
      providesTags: [{ type: ApiTag.Agents, id: ApiTagId.List }],
    }),
    // 2026-11-27: the plugins this conversation can use and whether each is ready for the person (the composer's "@" picker).
    listChatPlugins: build.query<
      AgentChatPlugin[],
      { agentId: string; sessionId?: string }
    >({
      queryFn: ({ agentId, sessionId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.chat.listPlugins(agentId, sessionId)
        ),
      providesTags: [
        { type: ApiTag.Agents, id: ApiTagId.List },
        { type: ApiTag.Agents, id: "MY-PLUGINS" },
        { type: ApiTag.Agents, id: "CONNECTORS" },
      ],
    }),
    listChatSessions: build.query<
      AgentChatSessionsPage,
      AgentChatPageQuery & { agentId: string }
    >({
      queryFn: ({ agentId, ...query }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.chat.listSessions(agentId, query)
        ),
      providesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.ChatSessions, id: agentId },
      ],
    }),
    listChatMessages: build.query<
      AgentChatMessagesPage,
      AgentChatPageQuery & { agentId: string; sessionId: string }
    >({
      queryFn: (
        { agentId, sessionId, ...query },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.chat.listMessages(agentId, sessionId, query)
        ),
    }),
    // Run traces never change after completion, so the cached detail is reused when details reopen.
    getChatRun: build.query<
      AgentChatRun,
      { agentId: string; sessionId: string; runId: string }
    >({
      queryFn: ({ agentId, sessionId, runId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.chat.getRun(agentId, sessionId, runId)
        ),
    }),
    // A group member's traced reply (Phase 8): the same detail, read through the group conversation.
    getGroupAgentRun: build.query<
      AgentChatRun,
      { groupId: string; conversationId: string; runId: string }
    >({
      queryFn: (
        { groupId, conversationId, runId },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentGroups.getAgentRun(groupId, conversationId, runId)
        ),
    }),
    listChatAgents: build.query<AgentListItemResponse[], void>({
      queryFn: (_input, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.chat.listAvailableAgents()
        ),
      providesTags: [{ type: ApiTag.Agents, id: ApiTagId.List }],
    }),
    // Voice needs a voice model in the catalog and an agent that asks for no inputs first.
    getAgentVoiceAvailability: build.query<AgentVoiceAvailability, string>({
      query: (agentId) =>
        getRequest(apiEndpoints.agents.voiceAvailability(agentId)),
      transformResponse: (response: unknown) =>
        agentVoiceAvailabilitySchema.parse(response),
      providesTags: (_result, _error, agentId) => [
        { type: ApiTag.Agents, id: agentId },
        { type: ApiTag.AiModelDeployments, id: ApiTagId.List },
      ],
    }),
    createAgentVoiceTicket: build.mutation<AgentVoiceTicketResponse, string>({
      queryFn: (agentId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.chat.createVoiceTicket(agentId)
        ),
    }),
    sendAgentChatMessage: build.mutation<
      AgentChatResponse,
      SendAgentChatMessageArgs
    >({
      queryFn: ({ agentId, ...message }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.chat.sendMessage(agentId, message)
        ),
    }),
    streamAgentChatMessage: build.mutation<null, StreamAgentChatMessageArgs>({
      queryFn: (
        { agentId, requestId, ...message },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, async (client) => {
          await client.chat.sendMessageStream(
            agentId,
            message,
            (event: AgentChatStreamEvent) => {
              publishAgentChatStreamEvent(requestId, event)
            }
          )
          return null
        }),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.ChatSessions, id: agentId },
      ],
    }),
    // Deciding an agent's action proposal from its card. The pack's object, proposal and log caches are refreshed.
    confirmActionProposal: build.mutation<ActionResult, ActionProposal>({
      queryFn: (proposal, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.confirmProposal(proposal.id)
        ),
      invalidatesTags: (_result, _error, proposal) =>
        packDataTags(proposal.packId),
    }),
    rejectActionProposal: build.mutation<ActionProposal, ActionProposal>({
      queryFn: (proposal, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.rejectProposal(proposal.id)
        ),
      invalidatesTags: (_result, _error, proposal) =>
        packDataTags(proposal.packId),
    }),
    // Phase 6: a file attached in this chat becomes agent knowledge without uploading it again.
    addChatAttachmentToKnowledge: build.mutation<
      AgentKnowledgeFileUploadResponse,
      { agentId: string; attachmentId: string }
    >({
      queryFn: ({ agentId, attachmentId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.knowledgeFiles.promoteChatAttachment(agentId, attachmentId)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.Agents, id: `KNOWLEDGE-${agentId}` },
      ],
    }),
    refreshActionProposal: build.mutation<ActionProposal, string>({
      queryFn: (proposalId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.getProposal(proposalId)
        ),
    }),
  }),
})

function packDataTags(packId: string) {
  return (["OBJECTS", "PROPOSALS", "LOG"] as const).map(
    (kind) => ({ type: ApiTag.Ontology, id: `${kind}-${packId}` }) as const
  )
}

export const {
  useListChatAgentsQuery,
  useCreateAgentVoiceTicketMutation,
  useGetAgentVoiceAvailabilityQuery,
  useSendAgentChatMessageMutation,
  useStreamAgentChatMessageMutation,
  useListChatModelsQuery,
  useListChatPluginsQuery,
  useListChatSessionsQuery,
  useListChatMessagesQuery,
  useGetChatRunQuery,
  useGetGroupAgentRunQuery,
  useLazyListChatMessagesQuery,
  useGetChatSessionQuery,
  useUpdateChatSessionMutation,
  useUseLatestChatSessionVersionMutation,
  useDeleteChatSessionMutation,
  useDeleteAllChatSessionsMutation,
  useCreateChatAttachmentMutation,
  useVerifyChatAttachmentMutation,
  useDownloadChatAttachmentMutation,
  useListChatAttachmentTablesMutation,
  useDownloadChatAttachmentTableMutation,
  usePreviewChatAttachmentTextMutation,
  useDeleteChatAttachmentMutation,
  useCleanupChatAttachmentsMutation,
  useConfirmActionProposalMutation,
  useRejectActionProposalMutation,
  useRefreshActionProposalMutation,
  useAddChatAttachmentToKnowledgeMutation,
  useRateChatMessageMutation,
} = agentChatApi
