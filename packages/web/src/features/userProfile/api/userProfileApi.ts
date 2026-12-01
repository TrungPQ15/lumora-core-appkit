import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import { userResponseSchema } from "@trungpq15/lumora-core-web/shared/api/identityContracts"
import {
  changePasswordRequestSchema,
  updateProfileRequestSchema,
  type ChangePasswordRequest,
  type UpdateProfileRequest,
  type UpdatedUserResponse,
} from "@trungpq15/lumora-core-web/features/userProfile/model/userProfileContracts"

export const userProfileApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    updateProfile: build.mutation<UpdatedUserResponse, UpdateProfileRequest>({
      query: (body) =>
        putRequest(apiEndpoints.users.me, {
          body: updateProfileRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        userResponseSchema.parse(response),
    }),
    changePassword: build.mutation<void, ChangePasswordRequest>({
      query: (body) =>
        postRequest(apiEndpoints.users.password, {
          body: changePasswordRequestSchema.parse(body),
        }),
    }),
  }),
})

export const { useChangePasswordMutation, useUpdateProfileMutation } =
  userProfileApi
