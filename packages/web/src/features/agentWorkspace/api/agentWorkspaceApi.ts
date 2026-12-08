import {
  ApiTag,
  ApiTagId,
  baseApi,
} from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { runAiSdkQuery } from "@trungpq15/lumora-core-web/shared/api/aiSdkQuery"
import type {
  AgentGroup,
  AgentGroupConversation,
  AgentGroupConversationState,
  AgentGroupConversationsPage,
  AgentGroupMessagesPage,
  AgentGroupPageQuery,
  AgentGroupRequest,
  AgentGroupRun,
  ChatAttachment,
  ChatAttachmentLink,
  ChatAttachmentUpload,
  CreateAgentGroupAttachment,
  SendAgentGroupMessageRequest,
  SendAgentGroupMessageResponse,
  UpdateAgentGroupConversation,
} from "@trungpq15/lumora-ai-sdk"

type GroupArgs = Readonly<{ groupId: string }>
type ConversationArgs = GroupArgs & Readonly<{ conversationId: string }>
type RunArgs = ConversationArgs & Readonly<{ runId: string }>
type AttachmentArgs = GroupArgs & Readonly<{ attachmentId: string }>

const groupListTag = { type: ApiTag.AgentGroups, id: ApiTagId.List } as const
const conversationsTag = (groupId: string) =>
  ({ type: ApiTag.AgentGroupConversations, id: groupId }) as const

export const agentWorkspaceApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listAgentGroups: build.query<AgentGroup[], void>({
      queryFn: (_input, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) => client.agentGroups.list()),
      providesTags: [groupListTag],
    }),
    getAgentGroup: build.query<AgentGroup, string>({
      queryFn: (groupId, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.get(groupId)
        ),
      providesTags: (_result, _error, groupId) => [
        { type: ApiTag.AgentGroups, id: groupId },
      ],
    }),
    createAgentGroup: build.mutation<AgentGroup, AgentGroupRequest>({
      queryFn: (body, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.create(body)
        ),
      invalidatesTags: [groupListTag],
    }),
    updateAgentGroup: build.mutation<
      AgentGroup,
      GroupArgs & Readonly<{ body: AgentGroupRequest }>
    >({
      queryFn: ({ groupId, body }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.update(groupId, body)
        ),
      invalidatesTags: (_result, _error, { groupId }) => [
        groupListTag,
        { type: ApiTag.AgentGroups, id: groupId },
      ],
    }),
    deleteAgentGroup: build.mutation<null, string>({
      queryFn: (groupId, api, extra, query) =>
        runAiSdkQuery(query, api, extra, async (client) => {
          await client.agentGroups.remove(groupId)
          return null
        }),
      invalidatesTags: [groupListTag],
    }),
    listAgentGroupConversations: build.query<
      AgentGroupConversationsPage,
      GroupArgs & AgentGroupPageQuery
    >({
      queryFn: ({ groupId, ...page }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.listConversations(groupId, page)
        ),
      providesTags: (_result, _error, { groupId }) => [
        conversationsTag(groupId),
      ],
    }),
    updateAgentGroupConversation: build.mutation<
      AgentGroupConversation,
      ConversationArgs & Readonly<{ body: UpdateAgentGroupConversation }>
    >({
      queryFn: ({ groupId, conversationId, body }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.updateConversation(groupId, conversationId, body)
        ),
      invalidatesTags: (_result, _error, { groupId }) => [
        conversationsTag(groupId),
      ],
    }),
    deleteAgentGroupConversation: build.mutation<null, ConversationArgs>({
      queryFn: ({ groupId, conversationId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, async (client) => {
          await client.agentGroups.deleteConversation(groupId, conversationId)
          return null
        }),
      invalidatesTags: (_result, _error, { groupId }) => [
        conversationsTag(groupId),
      ],
    }),
    deleteAllAgentGroupConversations: build.mutation<number, string>({
      queryFn: (groupId, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.deleteAllConversations(groupId)
        ),
      invalidatesTags: (_result, _error, groupId) => [
        conversationsTag(groupId),
      ],
    }),
    listAgentGroupMessages: build.query<
      AgentGroupMessagesPage,
      ConversationArgs & AgentGroupPageQuery
    >({
      queryFn: ({ groupId, conversationId, ...page }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.listMessages(groupId, conversationId, page)
        ),
      keepUnusedDataFor: 0,
    }),
    getAgentGroupState: build.query<
      AgentGroupConversationState,
      ConversationArgs & Readonly<{ afterSequence: number }>
    >({
      queryFn: (
        { groupId, conversationId, afterSequence },
        api,
        extra,
        query
      ) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.getState(groupId, conversationId, afterSequence)
        ),
      keepUnusedDataFor: 0,
    }),
    sendAgentGroupMessage: build.mutation<
      SendAgentGroupMessageResponse,
      GroupArgs & SendAgentGroupMessageRequest
    >({
      queryFn: ({ groupId, ...body }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.sendMessage(groupId, body)
        ),
      invalidatesTags: (_result, _error, { groupId }) => [
        conversationsTag(groupId),
      ],
    }),
    createAgentGroupAttachment: build.mutation<
      ChatAttachmentUpload,
      GroupArgs & Readonly<{ body: CreateAgentGroupAttachment }>
    >({
      queryFn: ({ groupId, body }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.createAttachment(groupId, body)
        ),
    }),
    verifyAgentGroupAttachment: build.mutation<ChatAttachment, AttachmentArgs>({
      queryFn: ({ groupId, attachmentId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.verifyAttachment(groupId, attachmentId)
        ),
    }),
    // A read link that expires after five minutes; the browser reads the file from storage.
    downloadAgentGroupAttachment: build.mutation<
      ChatAttachmentLink,
      AttachmentArgs
    >({
      queryFn: ({ groupId, attachmentId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.attachmentLink(groupId, attachmentId)
        ),
    }),
    deleteAgentGroupAttachment: build.mutation<null, AttachmentArgs>({
      queryFn: ({ groupId, attachmentId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, async (client) => {
          await client.agentGroups.deleteAttachment(groupId, attachmentId)
          return null
        }),
    }),
    stopAgentGroupRun: build.mutation<AgentGroupRun, RunArgs>({
      queryFn: ({ groupId, conversationId, runId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.stopRun(groupId, conversationId, runId)
        ),
    }),
    retryAgentGroupRun: build.mutation<AgentGroupRun, RunArgs>({
      queryFn: ({ groupId, conversationId, runId }, api, extra, query) =>
        runAiSdkQuery(query, api, extra, (client) =>
          client.agentGroups.retryRun(groupId, conversationId, runId)
        ),
    }),
  }),
})

export const {
  useListAgentGroupsQuery,
  useGetAgentGroupQuery,
  useCreateAgentGroupMutation,
  useUpdateAgentGroupMutation,
  useDeleteAgentGroupMutation,
  useListAgentGroupConversationsQuery,
  useUpdateAgentGroupConversationMutation,
  useDeleteAgentGroupConversationMutation,
  useDeleteAllAgentGroupConversationsMutation,
  useLazyListAgentGroupMessagesQuery,
  useLazyGetAgentGroupStateQuery,
  useSendAgentGroupMessageMutation,
  useCreateAgentGroupAttachmentMutation,
  useVerifyAgentGroupAttachmentMutation,
  useDownloadAgentGroupAttachmentMutation,
  useDeleteAgentGroupAttachmentMutation,
  useStopAgentGroupRunMutation,
  useRetryAgentGroupRunMutation,
} = agentWorkspaceApi
