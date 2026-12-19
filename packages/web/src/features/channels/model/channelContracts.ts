import { z } from "zod"

export const channelKinds = ["Telegram", "Messenger"] as const
export type ChannelKind = (typeof channelKinds)[number]

export const channelSetupSchema = z.object({
  telegramAvailable: z.boolean(),
  messengerAvailable: z.boolean(),
  messengerWebhookUrl: z.string().nullable(),
  publicApiBaseUrl: z.string().nullable(),
  messengerConnectLinkAvailable: z.boolean().default(false),
  messengerRedirectUri: z.string().nullable().default(null),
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

/**
 * A photo or file of a message (2026-12-19). Ready files open with a short-lived link; the others say why they were
 * not kept (a video or voice note, over 10 MB, or the download failed).
 */
export const attachmentStatuses = [
  "Ready",
  "Unsupported",
  "TooLarge",
  "Failed",
  "Pending",
] as const
export type AttachmentStatus = (typeof attachmentStatuses)[number]

export const channelAttachmentSchema = z.object({
  id: z.uuid(),
  fileName: z.string(),
  contentType: z.string(),
  sizeBytes: z.number().nonnegative(),
  // A status added later on the server reads as "not kept", not as a broken message.
  status: z.enum(attachmentStatuses).catch("Unsupported"),
})
export type ChannelAttachment = z.infer<typeof channelAttachmentSchema>

/** A five-minute create-only upload for a file a person sends with a reply. */
export const attachmentUploadSchema = z.object({
  id: z.uuid(),
  uploadUrl: z.url(),
  expiresAt: z.string(),
})

/** A read-only link to a kept file that expires after five minutes. */
export const attachmentLinkSchema = z.object({
  url: z.url(),
  fileName: z.string(),
  contentType: z.string(),
  expiresAt: z.string(),
})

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
  attachments: z.array(channelAttachmentSchema).nullish(),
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

// ---- Connect links (2026-12-10): an admin sends a link; the customer signs in with Facebook and picks their Page. ----

/** A new link: the address carries the token and is shown only once. */
export const connectLinkCreatedSchema = z.object({
  id: z.uuid(),
  url: z.string(),
  expiresAt: z.string(),
})
export type ConnectLinkCreated = z.infer<typeof connectLinkCreatedSchema>

/** A link still waiting for the customer; its address is not kept by the server. */
export const connectLinkSchema = z.object({
  id: z.uuid(),
  expiresAt: z.string(),
  createdAt: z.string(),
  createdByUserId: z.uuid(),
  createdByName: z.string().nullable(),
})
export type ConnectLink = z.infer<typeof connectLinkSchema>

export const connectDescriptionSchema = z.object({
  workspaceName: z.string(),
  agentName: z.string(),
  expiresAt: z.string(),
  reconnectPageName: z.string().nullable(),
})
export type ConnectDescription = z.infer<typeof connectDescriptionSchema>

export const connectStartSchema = z.object({ authorizeUrl: z.url() })

export const connectReasonCodes = [
  "missingTasks",
  "notReconnectPage",
  "alreadyConnected",
] as const
export type ConnectReasonCode = (typeof connectReasonCodes)[number]

export const connectPageSchema = z.object({
  id: z.string(),
  name: z.string(),
  available: z.boolean(),
  // A reason added later on the server is shown as a generic one, not as a broken page.
  reasonCode: z.enum(connectReasonCodes).nullable().catch(null),
})
export type ConnectPage = z.infer<typeof connectPageSchema>

/** `selection` is sealed by the server and sent back with the chosen Page; it cannot be read here. */
export const connectPagesSchema = z.object({
  selection: z.string(),
  pages: z.array(connectPageSchema),
  truncated: z.boolean(),
  expiresAt: z.string(),
})
export type ConnectPages = z.infer<typeof connectPagesSchema>

export const connectResultSchema = z.object({
  pageName: z.string(),
  agentName: z.string(),
  reconnected: z.boolean(),
})
export type ConnectResult = z.infer<typeof connectResultSchema>

/** Where the link's token waits while the customer is on Facebook (this tab only). */
export const connectTokenStorageKey = "lumora.connectMessenger.token"
