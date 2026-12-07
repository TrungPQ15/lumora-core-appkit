import { z } from "zod"

export const channelKinds = ["Telegram", "Messenger"] as const
export type ChannelKind = (typeof channelKinds)[number]

export const channelSetupSchema = z.object({
  telegramAvailable: z.boolean(),
  messengerAvailable: z.boolean(),
  messengerWebhookUrl: z.string().nullable(),
  publicApiBaseUrl: z.string().nullable(),
})
export type ChannelSetup = z.infer<typeof channelSetupSchema>

export const agentChannelSchema = z.object({
  id: z.uuid(),
  agentId: z.uuid(),
  kind: z.enum(channelKinds),
  name: z.string(),
  externalId: z.string(),
  isEnabled: z.boolean(),
  ownerUserId: z.uuid(),
  ownerName: z.string().nullable(),
  handoffDepartmentId: z.uuid().nullable(),
  lastEventAt: z.string().nullable(),
  lastError: z.string().nullable(),
  createdAt: z.string(),
})
export type AgentChannel = z.infer<typeof agentChannelSchema>

export type ConnectChannelRequest = Readonly<{
  kind: ChannelKind
  token: string
  pageId?: string
  handoffDepartmentId?: string | null
}>

export type UpdateChannelRequest = Readonly<{
  isEnabled?: boolean
  handoffDepartmentId?: string | null
  clearHandoffDepartment?: boolean
}>

/** Text, an attachment (its caption, if any, as text) or a Note whose text is a code. */
export const messageKinds = ["Text", "Attachment", "Note"] as const
export type MessageKind = (typeof messageKinds)[number]

export const conversationStatuses = ["Agent", "Human", "Closed"] as const
export type ConversationStatus = (typeof conversationStatuses)[number]

export const conversationSchema = z.object({
  id: z.uuid(),
  channelId: z.uuid(),
  channelKind: z.enum(channelKinds),
  channelName: z.string(),
  agentId: z.uuid(),
  agentName: z.string(),
  displayName: z.string().nullable(),
  customerRef: z.string(),
  status: z.enum(conversationStatuses),
  assigneeUserId: z.uuid().nullable(),
  assigneeName: z.string().nullable(),
  handoffReason: z.string().nullable(),
  lastMessagePreview: z.string(),
  lastMessageKind: z.enum(messageKinds),
  lastMessageAt: z.string(),
  lastInboundAt: z.string(),
  needsReply: z.boolean(),
  canReply: z.boolean(),
})
export type Conversation = z.infer<typeof conversationSchema>

export const inboxFilters = ["needsPerson", "agent", "closed", "all"] as const
export type InboxFilter = (typeof inboxFilters)[number]

export const conversationPageSchema = z.object({
  items: z.array(conversationSchema),
  page: z.number().int(),
  pageSize: z.number().int(),
  totalCount: z.number().int().nonnegative(),
  counts: z.object({
    needsPerson: z.number().int().nonnegative(),
    agent: z.number().int().nonnegative(),
    closed: z.number().int().nonnegative(),
  }),
})
export type ConversationPage = z.infer<typeof conversationPageSchema>

export const messageAuthors = ["Customer", "Agent", "Staff", "System"] as const

export const channelMessageSchema = z.object({
  id: z.uuid(),
  author: z.enum(messageAuthors),
  kind: z.enum(messageKinds),
  staffUserId: z.uuid().nullable(),
  staffName: z.string().nullable(),
  text: z.string(),
  delivery: z.enum(["Received", "Sent", "Failed"]),
  error: z.string().nullable(),
  createdAt: z.string(),
})
export type ChannelMessage = z.infer<typeof channelMessageSchema>

export const conversationDetailSchema = z.object({
  conversation: conversationSchema,
  messages: z.array(channelMessageSchema),
})
export type ConversationDetail = z.infer<typeof conversationDetailSchema>

/** A Telegram token from BotFather: digits, a colon, then letters, digits, "_" or "-". */
export const telegramTokenPattern = /^\d{3,20}:[A-Za-z0-9_-]{20,100}$/
/** A Facebook Page id: digits only. */
export const pageIdPattern = /^\d{5,30}$/
export const maxReplyLength = 2000
