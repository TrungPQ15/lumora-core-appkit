import { z } from "zod"
import type {
  IdentitySignInRequest,
  IdentitySignUpRequest,
} from "@trungpq15/lumora-identity-sdk"

import {
  currentProfileResponseSchema,
  profileResponseSchema,
  userResponseSchema,
} from "@trungpq15/lumora-core-web/shared/api/identityContracts"

export {
  currentProfileResponseSchema,
  profileResponseSchema,
  userResponseSchema,
}
export type {
  CurrentProfileResponse,
  ProfileResponse,
  UserResponse,
} from "@trungpq15/lumora-core-web/shared/api/identityContracts"

export const userRequestSchema = z.object({
  email: z.string().trim().email().max(150),
  firstName: z.string().max(250).nullable().optional(),
  lastName: z.string().max(250).nullable().optional(),
  password: z.string().min(8),
  // The person ticked "I agree" to the Terms of Use and Privacy Policy.
  acceptLegal: z.boolean().optional(),
})

export const userLoginRequestSchema = z.object({
  email: z.string().trim().email().max(150),
  password: z.string().min(1),
  invitationToken: z
    .string()
    .regex(/^[A-Fa-f0-9]{64}$/)
    .optional(),
})

export const invitationTokenRequestSchema = z.object({
  token: z.string().regex(/^[A-Fa-f0-9]{64}$/),
})
export const invitationDetailsResponseSchema = z.object({
  email: z.email(),
  tenantName: z.string(),
  requiresSignIn: z.boolean(),
  expiresAt: z.iso.datetime({ offset: true }),
})
export const acceptInvitationRequestSchema =
  invitationTokenRequestSchema.extend({
    firstName: z.string().max(250).nullable().optional(),
    lastName: z.string().max(250).nullable().optional(),
    password: z.string().min(8).max(256).optional(),
    acceptLegal: z.boolean().optional(),
  })
export const acceptedInvitationResponseSchema = z.object({ tenantId: z.uuid() })
export type InvitationTokenRequest = z.infer<
  typeof invitationTokenRequestSchema
>
export type InvitationDetailsResponse = z.infer<
  typeof invitationDetailsResponseSchema
>
export type AcceptInvitationRequest = z.infer<
  typeof acceptInvitationRequestSchema
>
export type AcceptedInvitationResponse = z.infer<
  typeof acceptedInvitationResponseSchema
>

export const twoFactorChallengeResponseSchema = z.object({
  requiresTwoFactor: z.literal(true),
  twoFactorToken: z.string().min(1).max(128),
  expiresAt: z.iso.datetime({ offset: true }),
})

export const signInResponseSchema = z.union([
  profileResponseSchema,
  twoFactorChallengeResponseSchema,
])

export const externalProviderIds = ["google", "facebook", "microsoft"] as const
export const externalProviderSchema = z.enum(externalProviderIds)
export type ExternalProvider = z.infer<typeof externalProviderSchema>
const isExternalProvider = (value: string): value is ExternalProvider =>
  (externalProviderIds as readonly string[]).includes(value)

// Unknown ids from a newer API are ignored rather than failing the sign-in page.
export const externalProvidersResponseSchema = z
  .object({ providers: z.array(z.string()) })
  .transform((response) => response.providers.filter(isExternalProvider))

export const externalTicketRequestSchema = z.object({
  ticket: z.string().min(1).max(8192),
  codeVerifier: z.string().regex(/^[A-Za-z0-9._~-]{43,128}$/),
  invitationToken: z
    .string()
    .regex(/^[A-Fa-f0-9]{64}$/)
    .optional(),
})

export const externalEmailVerificationResponseSchema = z.object({
  requiresEmailVerification: z.literal(true),
  email: z.email(),
})

export const externalSignInResponseSchema = z.union([
  profileResponseSchema,
  twoFactorChallengeResponseSchema,
  externalEmailVerificationResponseSchema,
])

export const linkedLoginsResponseSchema = z.object({
  hasPassword: z.boolean(),
  logins: z.array(
    z.object({
      provider: z.string(),
      email: z.string().nullable(),
      linkedAt: z.iso.datetime({ offset: true }),
    })
  ),
})

export const twoFactorStatusResponseSchema = z.object({
  enabled: z.boolean(),
  confirmedAt: z.iso.datetime({ offset: true }).nullable(),
})

export const twoFactorSetupResponseSchema = z.object({
  secret: z.string().min(1),
  otpauthUrl: z.url().startsWith("otpauth://"),
  expiresAt: z.iso.datetime({ offset: true }),
})

export const requestEmailVerificationSchema = z.object({
  email: z.string().email().max(150),
})

export const confirmEmailRequestSchema = z.object({
  email: z.string().email().max(150),
  code: z.string().regex(/^\d{6}$/),
})

/** Forgot password: the emailed 6-digit code and a new password (8 characters or more, as at sign-up). */
export const resetPasswordRequestSchema = z.object({
  email: z.string().email().max(150),
  code: z.string().regex(/^\d{6}$/),
  newPassword: z.string().min(8).max(256),
})

export const emailVerificationResponseSchema = z.object({
  email: z.string().email(),
  expiresAt: z.iso.datetime({ offset: true }),
  resendAfterSeconds: z.number().int().nonnegative(),
})

export type UserRequest = IdentitySignUpRequest
export type UserLoginRequest = IdentitySignInRequest & {
  invitationToken?: string
}
export type SignInResponse = z.infer<typeof signInResponseSchema>
export type TwoFactorChallengeResponse = z.infer<
  typeof twoFactorChallengeResponseSchema
>
export type ExternalTicketRequest = z.infer<typeof externalTicketRequestSchema>
export type ExternalSignInResponse = z.infer<
  typeof externalSignInResponseSchema
>
export type LinkedLoginsResponse = z.infer<typeof linkedLoginsResponseSchema>
export type TwoFactorStatusResponse = z.infer<
  typeof twoFactorStatusResponseSchema
>
export type TwoFactorSetupResponse = z.infer<
  typeof twoFactorSetupResponseSchema
>
export type RequestEmailVerification = z.infer<
  typeof requestEmailVerificationSchema
>
export type ConfirmEmailRequest = z.infer<typeof confirmEmailRequestSchema>
export type EmailVerificationResponse = z.infer<
  typeof emailVerificationResponseSchema
>
export type ResetPasswordRequest = z.infer<typeof resetPasswordRequestSchema>
