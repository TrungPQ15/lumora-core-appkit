export type QueryParamValue = string | number | boolean | undefined
export type QueryParams = Record<string, QueryParamValue>

export enum HttpMethod {
  Get = "GET",
  Post = "POST",
  Put = "PUT",
  Patch = "PATCH",
  Delete = "DELETE",
}

export interface RequestArgs {
  url: string
  method: HttpMethod
  body?: unknown
  params?: QueryParams
}

interface RequestOptions<TBody, TParams extends QueryParams> {
  body?: TBody
  params?: TParams
}

interface BodyRequestOptions<
  TBody,
  TParams extends QueryParams,
> extends RequestOptions<TBody, TParams> {
  body: TBody
}

function createRequest<TBody, TParams extends QueryParams>(
  method: HttpMethod,
  url: string,
  options?: RequestOptions<TBody, TParams>
): RequestArgs {
  const request: RequestArgs = { method, url }

  if (options?.body !== undefined) {
    request.body = options.body
  }

  if (options?.params !== undefined) {
    request.params = options.params
  }

  return request
}

export function getRequest<TParams extends QueryParams = QueryParams>(
  url: string,
  options?: Pick<RequestOptions<never, TParams>, "params">
): RequestArgs {
  return createRequest(HttpMethod.Get, url, options)
}

export function postRequest(url: string): RequestArgs
export function postRequest<TBody, TParams extends QueryParams = QueryParams>(
  url: string,
  options: BodyRequestOptions<TBody, TParams>
): RequestArgs
export function postRequest<TBody, TParams extends QueryParams = QueryParams>(
  url: string,
  options?: RequestOptions<TBody, TParams>
): RequestArgs {
  return createRequest(HttpMethod.Post, url, options)
}

export function putRequest<TBody, TParams extends QueryParams = QueryParams>(
  url: string,
  options: BodyRequestOptions<TBody, TParams>
): RequestArgs {
  return createRequest(HttpMethod.Put, url, options)
}

export function patchRequest<TBody, TParams extends QueryParams = QueryParams>(
  url: string,
  options: BodyRequestOptions<TBody, TParams>
): RequestArgs {
  return createRequest(HttpMethod.Patch, url, options)
}

export function deleteRequest<
  TBody = never,
  TParams extends QueryParams = QueryParams,
>(url: string, options?: RequestOptions<TBody, TParams>): RequestArgs {
  return createRequest(HttpMethod.Delete, url, options)
}
