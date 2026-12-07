import {
  ApiTag,
  ApiTagId,
  baseApi,
} from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  patchRequest,
  postRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  agentChannelSchema,
  channelSetupSchema,
  conversationDetailSchema,
  conversationPageSchema,
  type AgentChannel,
  type ChannelSetup,
  type ConnectChannelRequest,
  type ConversationDetail,
  type ConversationPage,
  type InboxFilter,
  type UpdateChannelRequest,
} from "@trungpq15/lumora-core-web/features/channels/model/channelContracts"

export const channelsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getChannelSetup: build.query<ChannelSetup, void>({
      query: () => getRequest(apiEndpoints.channels.setup),
      transformResponse: (response: unknown) =>
        channelSetupSchema.parse(response),
    }),
    listAgentChannels: build.query<AgentChannel[], string>({
      query: (agentId) => getRequest(apiEndpoints.channels.ofAgent(agentId)),
      transformResponse: (response: unknown) =>
        agentChannelSchema.array().parse(response),
      providesTags: (_result, _error, agentId) => [
        { type: ApiTag.Channels, id: agentId },
      ],
    }),
    connectAgentChannel: build.mutation<
      AgentChannel,
      Readonly<{ agentId: string; body: ConnectChannelRequest }>
    >({
      query: ({ agentId, body }) =>
        postRequest(apiEndpoints.channels.ofAgent(agentId), { body }),
      transformResponse: (response: unknown) =>
        agentChannelSchema.parse(response),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.Channels, id: agentId },
      ],
    }),
    updateAgentChannel: build.mutation<
      AgentChannel,
      Readonly<{
        agentId: string
        channelId: string
        body: UpdateChannelRequest
      }>
    >({
      query: ({ agentId, channelId, body }) =>
        patchRequest(apiEndpoints.channels.one(agentId, channelId), { body }),
      transformResponse: (response: unknown) =>
        agentChannelSchema.parse(response),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.Channels, id: agentId },
      ],
    }),
    deleteAgentChannel: build.mutation<
      void,
      Readonly<{ agentId: string; channelId: string }>
    >({
      query: ({ agentId, channelId }) =>
        deleteRequest(apiEndpoints.channels.one(agentId, channelId)),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.Channels, id: agentId },
        { type: ApiTag.Inbox, id: ApiTagId.List },
      ],
    }),
    listConversations: build.query<
      ConversationPage,
      Readonly<{
        status: InboxFilter
        search?: string
        page: number
        pageSize: number
      }>
    >({
      query: ({ status, search, page, pageSize }) =>
        getRequest(apiEndpoints.inbox.list, {
          params: { status, search: search || undefined, page, pageSize },
        }),
      transformResponse: (response: unknown) =>
        conversationPageSchema.parse(response),
      providesTags: [{ type: ApiTag.Inbox, id: ApiTagId.List }],
      keepUnusedDataFor: 0,
    }),
    getConversation: build.query<ConversationDetail, string>({
      query: (conversationId) =>
        getRequest(apiEndpoints.inbox.one(conversationId)),
      transformResponse: (response: unknown) =>
        conversationDetailSchema.parse(response),
      providesTags: (_result, _error, conversationId) => [
        { type: ApiTag.Inbox, id: conversationId },
      ],
      keepUnusedDataFor: 0,
    }),
    replyToConversation: build.mutation<
      ConversationDetail,
      Readonly<{ conversationId: string; text: string }>
    >({
      query: ({ conversationId, text }) =>
        postRequest(apiEndpoints.inbox.reply(conversationId), {
          body: { text },
        }),
      transformResponse: (response: unknown) =>
        conversationDetailSchema.parse(response),
      invalidatesTags: (_result, _error, { conversationId }) => [
        { type: ApiTag.Inbox, id: conversationId },
        { type: ApiTag.Inbox, id: ApiTagId.List },
      ],
    }),
    changeConversation: build.mutation<
      ConversationDetail,
      Readonly<{
        conversationId: string
        action: "takeOver" | "returnToAgent" | "close"
      }>
    >({
      query: ({ conversationId, action }) =>
        postRequest(apiEndpoints.inbox[action](conversationId)),
      transformResponse: (response: unknown) =>
        conversationDetailSchema.parse(response),
      invalidatesTags: (_result, _error, { conversationId }) => [
        { type: ApiTag.Inbox, id: conversationId },
        { type: ApiTag.Inbox, id: ApiTagId.List },
      ],
    }),
  }),
})

export const {
  useGetChannelSetupQuery,
  useListAgentChannelsQuery,
  useConnectAgentChannelMutation,
  useUpdateAgentChannelMutation,
  useDeleteAgentChannelMutation,
  useListConversationsQuery,
  useGetConversationQuery,
  useReplyToConversationMutation,
  useChangeConversationMutation,
} = channelsApi
