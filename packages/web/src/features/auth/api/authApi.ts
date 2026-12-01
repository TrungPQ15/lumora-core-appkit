import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  getRequest,
  postRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  profileResponseSchema,
  signInResponseSchema,
  twoFactorSetupResponseSchema,
  twoFactorStatusResponseSchema,
  currentProfileResponseSchema,
  confirmEmailRequestSchema,
  emailVerificationResponseSchema,
  requestEmailVerificationSchema,
  resetPasswordRequestSchema,
  userRequestSchema,
  userLoginRequestSchema,
  userResponseSchema,
  invitationTokenRequestSchema,
  invitationDetailsResponseSchema,
  acceptInvitationRequestSchema,
  acceptedInvitationResponseSchema,
  type InvitationTokenRequest,
  type InvitationDetailsResponse,
  type AcceptInvitationRequest,
  type AcceptedInvitationResponse,
  type ProfileResponse,
  type SignInResponse,
  type TwoFactorSetupResponse,
  type TwoFactorStatusResponse,
  type CurrentProfileResponse,
  type ConfirmEmailRequest,
  type EmailVerificationResponse,
  type RequestEmailVerification,
  type ResetPasswordRequest,
  type UserLoginRequest,
  type UserRequest,
  type UserResponse,
} from "@trungpq15/lumora-core-web/features/auth/model/authContracts"

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    inspectInvitation: build.query<
      InvitationDetailsResponse,
      InvitationTokenRequest
    >({
      query: (body) =>
        postRequest(apiEndpoints.userInvitations.inspect, {
          body: invitationTokenRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        invitationDetailsResponseSchema.parse(response),
      keepUnusedDataFor: 0,
    }),
    acceptInvitation: build.mutation<
      AcceptedInvitationResponse,
      AcceptInvitationRequest
    >({
      query: (body) =>
        postRequest(apiEndpoints.userInvitations.accept, {
          body: acceptInvitationRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        acceptedInvitationResponseSchema.parse(response),
    }),
    signup: build.mutation<UserResponse, UserRequest>({
      query: (body) =>
        postRequest(apiEndpoints.auth.signup, {
          body: userRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        userResponseSchema.parse(response),
    }),
    signin: build.mutation<SignInResponse, UserLoginRequest>({
      query: (body) =>
        postRequest(apiEndpoints.auth.signin, {
          body: userLoginRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        signInResponseSchema.parse(response),
    }),
    verifyTwoFactorSignin: build.mutation<
      ProfileResponse,
      { twoFactorToken: string; token: string }
    >({
      query: (body) => postRequest(apiEndpoints.auth.twoFactorSignin, { body }),
      transformResponse: (response: unknown) =>
        profileResponseSchema.parse(response),
    }),
    twoFactorStatus: build.query<TwoFactorStatusResponse, void>({
      query: () => getRequest(apiEndpoints.auth.twoFactorStatus),
      transformResponse: (response: unknown) =>
        twoFactorStatusResponseSchema.parse(response),
    }),
    setupTwoFactor: build.mutation<TwoFactorSetupResponse, void>({
      query: () => postRequest(apiEndpoints.auth.twoFactorSetup),
      transformResponse: (response: unknown) =>
        twoFactorSetupResponseSchema.parse(response),
    }),
    enableTwoFactor: build.mutation<TwoFactorStatusResponse, { token: string }>(
      {
        query: (body) =>
          postRequest(apiEndpoints.auth.twoFactorEnable, { body }),
        transformResponse: (response: unknown) =>
          twoFactorStatusResponseSchema.parse(response),
      }
    ),
    disableTwoFactor: build.mutation<
      TwoFactorStatusResponse,
      { token: string }
    >({
      query: (body) =>
        postRequest(apiEndpoints.auth.twoFactorDisable, { body }),
      transformResponse: (response: unknown) =>
        twoFactorStatusResponseSchema.parse(response),
    }),
    currentProfile: build.query<CurrentProfileResponse, void>({
      query: () => getRequest(apiEndpoints.auth.me),
      transformResponse: (response: unknown) =>
        currentProfileResponseSchema.parse(response),
    }),
    refresh: build.mutation<ProfileResponse, void>({
      query: () => postRequest(apiEndpoints.auth.refresh),
      transformResponse: (response: unknown) =>
        profileResponseSchema.parse(response),
    }),
    logout: build.mutation<void, void>({
      query: () => postRequest(apiEndpoints.auth.logout),
    }),
    requestEmailVerification: build.mutation<
      EmailVerificationResponse,
      RequestEmailVerification
    >({
      query: (body) =>
        postRequest(apiEndpoints.auth.verificationCode, {
          body: requestEmailVerificationSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        emailVerificationResponseSchema.parse(response),
    }),
    requestPasswordReset: build.mutation<
      EmailVerificationResponse,
      RequestEmailVerification
    >({
      query: (body) =>
        postRequest(apiEndpoints.auth.passwordResetRequest, {
          body: requestEmailVerificationSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        emailVerificationResponseSchema.parse(response),
    }),
    resetPassword: build.mutation<void, ResetPasswordRequest>({
      query: (body) =>
        postRequest(apiEndpoints.auth.passwordResetConfirm, {
          body: resetPasswordRequestSchema.parse(body),
        }),
    }),
    confirmEmail: build.mutation<ProfileResponse, ConfirmEmailRequest>({
      query: (body) =>
        postRequest(apiEndpoints.auth.verifyEmail, {
          body: confirmEmailRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        profileResponseSchema.parse(response),
    }),
  }),
})

export const {
  useInspectInvitationQuery,
  useAcceptInvitationMutation,
  useCurrentProfileQuery,
  useConfirmEmailMutation,
  useLogoutMutation,
  useRequestPasswordResetMutation,
  useResetPasswordMutation,
  useRequestEmailVerificationMutation,
  useRefreshMutation,
  useSigninMutation,
  useVerifyTwoFactorSigninMutation,
  useTwoFactorStatusQuery,
  useLazyTwoFactorStatusQuery,
  useSetupTwoFactorMutation,
  useEnableTwoFactorMutation,
  useDisableTwoFactorMutation,
  useSignupMutation,
} = authApi
