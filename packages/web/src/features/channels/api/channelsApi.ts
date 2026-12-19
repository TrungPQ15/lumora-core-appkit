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
  attachmentLinkSchema,
  attachmentUploadSchema,
  channelAttachmentSchema,
  type ChannelAttachment,
  channelSetupSchema,
  connectDescriptionSchema,
  connectLinkCreatedSchema,
  connectLinkSchema,
  connectPagesSchema,
  connectResultSchema,
  connectStartSchema,
  type ConnectDescription,
  type ConnectLink,
  type ConnectLinkCreated,
  type ConnectPages,
  type ConnectResult,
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
    listConnectLinks: build.query<ConnectLink[], string>({
      query: (agentId) =>
        getRequest(apiEndpoints.channels.connectLinks(agentId)),
      transformResponse: (response: unknown) =>
        connectLinkSchema.array().parse(response),
      providesTags: (_result, _error, agentId) => [
        { type: ApiTag.Channels, id: `links-${agentId}` },
      ],
    }),
    createConnectLink: build.mutation<ConnectLinkCreated, string>({
      query: (agentId) =>
        postRequest(apiEndpoints.channels.connectLinks(agentId)),
      transformResponse: (response: unknown) =>
        connectLinkCreatedSchema.parse(response),
      invalidatesTags: (_result, _error, agentId) => [
        { type: ApiTag.Channels, id: `links-${agentId}` },
      ],
    }),
    revokeConnectLink: build.mutation<
      void,
      Readonly<{ agentId: string; linkId: string }>
    >({
      query: ({ agentId, linkId }) =>
        deleteRequest(apiEndpoints.channels.connectLink(agentId, linkId)),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.Channels, id: `links-${agentId}` },
      ],
    }),
    // The customer's side, without signing in to Lumora: every call is a POST with the token in the body.
    describeMessengerConnect: build.query<ConnectDescription, string>({
      query: (token) =>
        postRequest(apiEndpoints.channels.messengerConnect.describe, {
          body: { token },
        }),
      transformResponse: (response: unknown) =>
        connectDescriptionSchema.parse(response),
      keepUnusedDataFor: 0,
    }),
    startMessengerConnect: build.mutation<string, string>({
      query: (token) =>
        postRequest(apiEndpoints.channels.messengerConnect.start, {
          body: { token },
        }),
      transformResponse: (response: unknown) =>
        connectStartSchema.parse(response).authorizeUrl,
    }),
    completeMessengerConnect: build.mutation<
      ConnectPages,
      Readonly<{ token: string; code: string; state: string }>
    >({
      query: (body) =>
        postRequest(apiEndpoints.channels.messengerConnect.complete, { body }),
      transformResponse: (response: unknown) =>
        connectPagesSchema.parse(response),
    }),
    selectMessengerPage: build.mutation<
      ConnectResult,
      Readonly<{ token: string; selection: string; pageId: string }>
    >({
      query: (body) =>
        postRequest(apiEndpoints.channels.messengerConnect.select, { body }),
      transformResponse: (response: unknown) =>
        connectResultSchema.parse(response),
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
      Readonly<{
        conversationId: string
        text: string
        attachmentIds?: readonly string[]
      }>
    >({
      query: ({ conversationId, text, attachmentIds }) =>
        postRequest(apiEndpoints.inbox.reply(conversationId), {
          body: { text, attachmentIds },
        }),
      transformResponse: (response: unknown) =>
        conversationDetailSchema.parse(response),
      invalidatesTags: (_result, _error, { conversationId }) => [
        { type: ApiTag.Inbox, id: conversationId },
        { type: ApiTag.Inbox, id: ApiTagId.List },
      ],
    }),
    createInboxAttachment: build.mutation<
      Readonly<{ id: string; uploadUrl: string; expiresAt: string }>,
      Readonly<{
        conversationId: string
        body: Readonly<{
          fileName: string
          contentType: string
          sizeBytes: number
        }>
      }>
    >({
      query: ({ conversationId, body }) =>
        postRequest(apiEndpoints.inbox.attachments(conversationId), { body }),
      transformResponse: (response: unknown) =>
        attachmentUploadSchema.parse(response),
    }),
    verifyInboxAttachment: build.mutation<
      ChannelAttachment,
      Readonly<{ conversationId: string; attachmentId: string }>
    >({
      query: ({ conversationId, attachmentId }) =>
        postRequest(
          apiEndpoints.inbox.verifyAttachment(conversationId, attachmentId)
        ),
      transformResponse: (response: unknown) =>
        channelAttachmentSchema.parse(response),
    }),
    deleteInboxAttachment: build.mutation<
      void,
      Readonly<{ conversationId: string; attachmentId: string }>
    >({
      query: ({ conversationId, attachmentId }) =>
        deleteRequest(
          apiEndpoints.inbox.attachment(conversationId, attachmentId)
        ),
    }),
    // A mutation, as in chat: a new link is asked for each time a file is opened.
    getInboxAttachmentLink: build.mutation<
      Readonly<{
        url: string
        fileName: string
        contentType: string
        expiresAt: string
      }>,
      Readonly<{ conversationId: string; attachmentId: string }>
    >({
      query: ({ conversationId, attachmentId }) =>
        getRequest(
          apiEndpoints.inbox.attachmentLink(conversationId, attachmentId)
        ),
      transformResponse: (response: unknown) =>
        attachmentLinkSchema.parse(response),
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
  useListConnectLinksQuery,
  useCreateConnectLinkMutation,
  useRevokeConnectLinkMutation,
  useDescribeMessengerConnectQuery,
  useStartMessengerConnectMutation,
  useCompleteMessengerConnectMutation,
  useSelectMessengerPageMutation,
  useListConversationsQuery,
  useGetConversationQuery,
  useReplyToConversationMutation,
  useCreateInboxAttachmentMutation,
  useVerifyInboxAttachmentMutation,
  useDeleteInboxAttachmentMutation,
  useGetInboxAttachmentLinkMutation,
  useChangeConversationMutation,
} = channelsApi
