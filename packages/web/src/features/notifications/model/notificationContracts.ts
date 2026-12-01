import { z } from "zod"

export enum NotificationType {
  System = "System",
  Security = "Security",
  Agent = "Agent",
  Learning = "Learning",
  Welcome = "Welcome",
  Support = "Support",
  Approval = "Approval",
}

export enum NotificationFilter {
  All = "all",
  Unread = "unread",
}

export const notificationIdSchema = z.uuid()
export const notificationListQuerySchema = z.object({
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1).max(100),
  unreadOnly: z.boolean(),
})
const isoDateTimeSchema = z.iso.datetime({ offset: true })

export const notificationResponseSchema = z.object({
  id: z.uuid(),
  type: z.enum(NotificationType),
  title: z.string(),
  body: z.string(),
  isRead: z.boolean(),
  createdAt: isoDateTimeSchema,
  /** An in-app path to open; never another origin. */
  link: z
    .string()
    .regex(/^\/(?!\/)[^\\]*$/)
    .nullable()
    .optional(),
  /** Short values the client words in the user's language. */
  data: z.record(z.string(), z.string()).nullable().optional(),
})

export const notificationListResponseSchema = z.object({
  page: z.object({
    data: notificationResponseSchema.array(),
    page: z.number().int().min(1),
    totalPages: z.number().int().min(1),
    pageSize: z.number().int().min(1),
    totalItems: z.number().int().nonnegative(),
  }),
  totalCount: z.number().int().nonnegative(),
  unreadCount: z.number().int().nonnegative(),
})

export const notificationPreferenceResponseSchema = z.object({
  inAppEnabled: z.boolean(),
  emailEnabled: z.boolean(),
})

export const updateNotificationPreferencesRequestSchema =
  notificationPreferenceResponseSchema

export const notificationPreviewSize = 10
/** Same as the bell preview, so the page's first page and the bell share one cached request. */
export const notificationPageSize = notificationPreviewSize

export type NotificationResponse = z.infer<typeof notificationResponseSchema>
export type NotificationListQuery = z.infer<typeof notificationListQuerySchema>
export type NotificationListResponse = z.infer<
  typeof notificationListResponseSchema
>
export type NotificationPreferenceResponse = z.infer<
  typeof notificationPreferenceResponseSchema
>
export type UpdateNotificationPreferencesRequest = z.infer<
  typeof updateNotificationPreferencesRequestSchema
>
