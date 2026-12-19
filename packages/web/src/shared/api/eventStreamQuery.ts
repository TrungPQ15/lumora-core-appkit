import type {
  BaseQueryApi,
  FetchArgs,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
  QueryReturnValue,
} from "@reduxjs/toolkit/query"

export function toRequestHeaders(source: FetchArgs["headers"]): Headers {
  if (source instanceof Headers) return source
  const headers = new Headers()
  if (Array.isArray(source)) {
    for (const entry of source) {
      if (entry.length !== 2) throw new Error("Invalid request header.")
      headers.append(entry[0], entry[1])
    }
  } else {
    for (const [name, value] of Object.entries(source ?? {})) {
      if (value !== undefined) headers.set(name, String(value))
    }
  }
  return headers
}

export async function eventStreamQuery(
  args: FetchArgs,
  api: BaseQueryApi,
  baseUrl: string
): Promise<QueryReturnValue<unknown, FetchBaseQueryError, FetchBaseQueryMeta>> {
  const url = `${baseUrl.replace(/\/+$/, "")}/${args.url.replace(/^\/+/, "")}`
  const request = new Request(
    new URL(url, typeof location === "undefined" ? undefined : location.origin),
    {
      method: args.method,
      headers: toRequestHeaders(args.headers),
      body: args.body,
      credentials: args.credentials ?? "include",
      signal: api.signal,
    }
  )
  let response: Response
  try {
    response = await fetch(request)
  } catch (error: unknown) {
    return {
      error: {
        status: "FETCH_ERROR",
        error: error instanceof Error ? error.message : "The request failed.",
      },
    }
  }
  const meta = { request, response }
  if (
    !response.ok ||
    !response.headers.get("content-type")?.includes("text/event-stream")
  ) {
    let text: string
    try {
      text = await response.text()
    } catch {
      return {
        error: {
          status: "FETCH_ERROR",
          error: "The chat response could not be read. Please try again.",
        },
        meta,
      }
    }
    let data: unknown
    try {
      data = text ? JSON.parse(text) : null
    } catch {
      return {
        error: {
          status: "PARSING_ERROR",
          originalStatus: response.status,
          data: "",
          error: "The server returned an invalid chat response.",
        },
        meta,
      }
    }
    return response.ok
      ? {
          error: {
            status: "CUSTOM_ERROR",
            error: "The server did not return a chat stream.",
          },
          meta,
        }
      : { error: { status: response.status, data }, meta }
  }
  const body = response.body
  if (!body) {
    return {
      error: {
        status: "CUSTOM_ERROR",
        error: "The chat response did not include a readable stream.",
      },
      meta,
    }
  }
  return {
    data: (async function* (): AsyncGenerator<string> {
      const reader = body.getReader()
      const decoder = new TextDecoder()
      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          yield decoder.decode(value, { stream: true })
        }
        const remaining = decoder.decode()
        if (remaining) yield remaining
      } finally {
        try {
          await reader.cancel()
        } finally {
          reader.releaseLock()
        }
      }
    })(),
    meta,
  }
}
