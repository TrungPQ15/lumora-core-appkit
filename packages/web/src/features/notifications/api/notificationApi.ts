import {
  ApiTag,
  ApiTagId,
  baseApi,
} from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  notificationPreferenceResponseSchema,
  notificationIdSchema,
  notificationListQuerySchema,
  notificationListResponseSchema,
  updateNotificationPreferencesRequestSchema,
  type NotificationPreferenceResponse,
  type NotificationListQuery,
  type NotificationListResponse,
  type UpdateNotificationPreferencesRequest,
} from "@trungpq15/lumora-core-web/features/notifications/model/notificationContracts"

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listNotifications: build.query<
      NotificationListResponse,
      NotificationListQuery
    >({
      query: (query) => {
        const params = notificationListQuerySchema.parse(query)
        return getRequest(apiEndpoints.notifications.list, { params })
      },
      transformResponse: (response: unknown) =>
        notificationListResponseSchema.parse(response),
      providesTags: [{ type: ApiTag.Notifications, id: ApiTagId.List }],
    }),
    markNotificationRead: build.mutation<void, string>({
      query: (notificationId) =>
        postRequest(
          apiEndpoints.notifications.read(
            notificationIdSchema.parse(notificationId)
          )
        ),
      invalidatesTags: [{ type: ApiTag.Notifications, id: ApiTagId.List }],
    }),
    markAllNotificationsRead: build.mutation<void, void>({
      query: () => postRequest(apiEndpoints.notifications.readAll),
      invalidatesTags: [{ type: ApiTag.Notifications, id: ApiTagId.List }],
    }),
    getNotificationPreferences: build.query<
      NotificationPreferenceResponse,
      void
    >({
      query: () => getRequest(apiEndpoints.notifications.preferences),
      transformResponse: (response: unknown) =>
        notificationPreferenceResponseSchema.parse(response),
      providesTags: [{ type: ApiTag.Notifications, id: "PREFERENCES" }],
    }),
    updateNotificationPreferences: build.mutation<
      NotificationPreferenceResponse,
      UpdateNotificationPreferencesRequest
    >({
      query: (body) =>
        putRequest(apiEndpoints.notifications.preferences, {
          body: updateNotificationPreferencesRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        notificationPreferenceResponseSchema.parse(response),
      invalidatesTags: [{ type: ApiTag.Notifications, id: "PREFERENCES" }],
    }),
  }),
})

export const {
  useGetNotificationPreferencesQuery,
  useLazyListNotificationsQuery,
  useListNotificationsQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
  useUpdateNotificationPreferencesMutation,
} = notificationApi
