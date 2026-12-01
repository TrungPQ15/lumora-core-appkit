import type {
  FetchArgs,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
  QueryReturnValue,
} from "@reduxjs/toolkit/query"
import type { z } from "zod"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"

export const responseContractErrorMessage = "RESPONSE_CONTRACT_MISMATCH"
export const requestContractErrorMessage = "REQUEST_CONTRACT_MISMATCH"

type Meta = FetchBaseQueryMeta | undefined
type RawResult = QueryReturnValue<unknown, FetchBaseQueryError, Meta>
/** The base query RTK Query hands to `queryFn`: the API and extra options are already bound. */
export type ContractBaseQuery = (
  arg: string | FetchArgs
) => RawResult | PromiseLike<RawResult>

/** Runs a request and validates the body so a drifting API contract fails visibly instead of rendering wrong data. */
export async function queryWithContract<TOutput>(
  baseQuery: ContractBaseQuery,
  request: string | FetchArgs,
  schema: z.ZodType<TOutput>
): Promise<QueryReturnValue<TOutput, FetchBaseQueryError, Meta>> {
  const response = await baseQuery(request)
  if (response.error !== undefined)
    return { error: response.error, meta: response.meta }
  const parsed = schema.safeParse(response.data)
  if (!parsed.success) {
    return {
      error: { status: "CUSTOM_ERROR", error: responseContractErrorMessage },
      meta: response.meta,
    }
  }
  return { data: parsed.data, meta: response.meta }
}

/**
 * For endpoints answering 204 No Content: only the outcome matters, never a body. RTK Query rejects a result whose
 * `data` and `error` are both undefined, so success is reported as `null`, as `fetchBaseQuery` does for an empty body.
 */
export async function queryWithoutBody(
  baseQuery: ContractBaseQuery,
  request: string | FetchArgs
): Promise<QueryReturnValue<null, FetchBaseQueryError, Meta>> {
  const response = await baseQuery(request)
  if (response.error !== undefined)
    return { error: response.error, meta: response.meta }
  return { data: null, meta: response.meta }
}

/** A request that fails client-side validation never reaches the network and never throws into the console. */
export function rejectInvalidRequest(): { error: FetchBaseQueryError } {
  return {
    error: { status: "CUSTOM_ERROR", error: requestContractErrorMessage },
  }
}

export function isContractError(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false
  const known = [responseContractErrorMessage, requestContractErrorMessage]
  return (
    ("message" in error && known.includes(error.message as string)) ||
    ("error" in error && known.includes(error.error as string))
  )
}

/** Contract failures are internal; show the localized fallback instead of the code. */
export function getContractAwareErrorMessage(
  error: unknown,
  fallback: string
): string {
  return isContractError(error) ? fallback : getApiErrorMessage(error, fallback)
}
