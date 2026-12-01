import type {
  BaseQueryApi,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
  QueryReturnValue,
} from "@reduxjs/toolkit/query"
import {
  ApiError,
  createLumoraAiClient,
  type LumoraAiClient,
  type TransportRequest,
} from "@trungpq15/lumora-ai-sdk"
import { clientEnv } from "@trungpq15/lumora-core-web/shared/config/clientEnv"
import { getCurrentTenantId } from "@trungpq15/lumora-core-web/shared/api/tenantContext"

type NoExtraOptions = Record<string, never>
type ReauthBaseQuery = BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  NoExtraOptions,
  FetchBaseQueryMeta
>

function createClient(
  baseQuery: ReauthBaseQuery,
  api: BaseQueryApi,
  extraOptions: NoExtraOptions
): LumoraAiClient {
  const baseUrl = clientEnv.apiBaseUrl.replace(/\/+$/, "")
  return createLumoraAiClient({
    baseUrl,
    credentials: "include",
    getAccessToken: () => undefined,
    getTenantId: getCurrentTenantId,
    transport: async (request: TransportRequest) => {
      const relativeUrl = request.url.startsWith(baseUrl)
        ? request.url.slice(baseUrl.length).replace(/^\/+/, "")
        : request.url
      const result = await baseQuery(
        {
          url: relativeUrl,
          method: request.method,
          headers: request.headers,
          body: request.body,
          credentials: request.credentials,
        },
        api,
        extraOptions
      )
      const headers = result.meta?.response
        ? Object.fromEntries(result.meta.response.headers.entries())
        : undefined

      if (result.error) {
        const status =
          typeof result.error.status === "number" ? result.error.status : 0
        const body =
          "data" in result.error
            ? result.error.data
            : "error" in result.error
              ? {
                  message:
                    "The request could not be completed. Please check your connection and try again.",
                }
              : undefined
        return { status, body, headers }
      }
      return {
        status: result.meta?.response?.status ?? 200,
        body: result.data,
        headers,
      }
    },
    createUploadBody: (file) => {
      const body = new FormData()
      body.append("File", file.source as File)
      if (file.checksumSha256)
        body.append("ChecksumSha256", file.checksumSha256)
      return { body }
    },
  })
}

export async function runAiSdkQuery<T>(
  baseQuery: ReauthBaseQuery,
  api: BaseQueryApi,
  extraOptions: NoExtraOptions,
  operation: (client: LumoraAiClient) => Promise<T>
): Promise<QueryReturnValue<T, FetchBaseQueryError, FetchBaseQueryMeta>> {
  try {
    return { data: await operation(createClient(baseQuery, api, extraOptions)) }
  } catch (error: unknown) {
    const normalized =
      error instanceof ApiError
        ? error
        : new ApiError({
            status: 0,
            message:
              "The request could not be completed. Please check your connection and try again.",
            errorCode: "AI_API_ERROR",
          })
    if (normalized.status > 0) {
      return {
        error: {
          status: normalized.status,
          data: normalized.data ?? {
            status: normalized.status,
            errorCode: normalized.errorCode ?? "AI_API_ERROR",
            message: normalized.message,
            correlationId: normalized.correlationId,
          },
        },
      }
    }
    return {
      error: {
        status: "CUSTOM_ERROR",
        error: normalized.message,
        data: normalized.data ?? {
          errorCode: normalized.errorCode ?? "AI_API_ERROR",
          message: normalized.message,
          correlationId: normalized.correlationId,
        },
      },
    }
  }
}
