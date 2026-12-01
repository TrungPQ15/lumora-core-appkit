import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  externalProvidersResponseSchema,
  externalSignInResponseSchema,
  externalTicketRequestSchema,
  linkedLoginsResponseSchema,
  type ExternalProvider,
  type ExternalSignInResponse,
  type ExternalTicketRequest,
  type LinkedLoginsResponse,
} from "@trungpq15/lumora-core-web/features/auth/model/authContracts"

export const externalAuthApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    externalProviders: build.query<ExternalProvider[], void>({
      query: () => getRequest(apiEndpoints.auth.externalProviders),
      transformResponse: (response: unknown) =>
        externalProvidersResponseSchema.parse(response),
    }),
    exchangeExternalTicket: build.mutation<
      ExternalSignInResponse,
      ExternalTicketRequest
    >({
      query: (body) =>
        postRequest(apiEndpoints.auth.externalExchange, {
          body: externalTicketRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        externalSignInResponseSchema.parse(response),
    }),
    linkedLogins: build.query<LinkedLoginsResponse, void>({
      query: () => getRequest(apiEndpoints.auth.externalLogins),
      transformResponse: (response: unknown) =>
        linkedLoginsResponseSchema.parse(response),
    }),
    linkExternalLogin: build.mutation<
      LinkedLoginsResponse,
      ExternalTicketRequest
    >({
      query: (body) =>
        postRequest(apiEndpoints.auth.externalLink, {
          body: externalTicketRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        linkedLoginsResponseSchema.parse(response),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        // A failure is shown by the caller of the mutation.
        const result = await queryFulfilled.catch(() => null)
        if (result)
          dispatch(
            externalAuthApi.util.upsertQueryData(
              "linkedLogins",
              undefined,
              result.data
            )
          )
      },
    }),
    unlinkExternalLogin: build.mutation<LinkedLoginsResponse, ExternalProvider>(
      {
        query: (provider) =>
          deleteRequest(
            `${apiEndpoints.auth.externalLogins}/${encodeURIComponent(provider)}`
          ),
        transformResponse: (response: unknown) =>
          linkedLoginsResponseSchema.parse(response),
        async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
          // A failure is shown by the caller of the mutation.
          const result = await queryFulfilled.catch(() => null)
          if (result)
            dispatch(
              externalAuthApi.util.upsertQueryData(
                "linkedLogins",
                undefined,
                result.data
              )
            )
        },
      }
    ),
  }),
})

export const {
  useExternalProvidersQuery,
  useExchangeExternalTicketMutation,
  useLinkedLoginsQuery,
  useLinkExternalLoginMutation,
  useUnlinkExternalLoginMutation,
} = externalAuthApi
