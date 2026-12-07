import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  deviceSessionsSchema,
  deviceTrustSettingsSchema,
  type DeviceSession,
  type DeviceTrustSettings,
} from "@trungpq15/lumora-core-web/features/auth/model/deviceContracts"

export const deviceApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    devices: build.query<DeviceSession[], void>({
      query: () => getRequest(apiEndpoints.auth.devices),
      transformResponse: (response: unknown) =>
        deviceSessionsSchema.parse(response),
      providesTags: [ApiTag.Devices],
    }),
    deviceTrustSettings: build.query<DeviceTrustSettings, void>({
      query: () => getRequest(apiEndpoints.auth.deviceTrustSettings),
      transformResponse: (response: unknown) =>
        deviceTrustSettingsSchema.parse(response),
    }),
    trustCurrentDevice: build.mutation<void, void>({
      query: () => postRequest(apiEndpoints.auth.trustCurrentDevice),
      invalidatesTags: [ApiTag.Devices],
    }),
    revokeDevice: build.mutation<void, string>({
      query: (id) =>
        deleteRequest(`${apiEndpoints.auth.devices}/${encodeURIComponent(id)}`),
      invalidatesTags: [ApiTag.Devices],
    }),
    revokeAllDevices: build.mutation<void, void>({
      query: () => deleteRequest(apiEndpoints.auth.devices),
      invalidatesTags: [ApiTag.Devices],
    }),
  }),
})

export const {
  useDevicesQuery,
  useDeviceTrustSettingsQuery,
  useTrustCurrentDeviceMutation,
  useRevokeDeviceMutation,
  useRevokeAllDevicesMutation,
} = deviceApi
