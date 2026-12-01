import assert from "node:assert/strict"
import { test } from "node:test"
import { eventStreamQuery } from "../src/shared/api/eventStreamQuery.ts"

test("delivers UTF-8 deltas before the server finishes, without reading or cloning the entire body", async (t) => {
  let controller
  let cancelled = false
  const body = new ReadableStream({
    start(value) {
      controller = value
    },
    cancel() {
      cancelled = true
    },
  })
  const response = new Response(body, {
    headers: { "content-type": "text/event-stream" },
  })
  response.clone = () => {
    throw new Error("SSE must not be cloned")
  }
  response.text = () => {
    throw new Error("SSE must not be drained")
  }
  t.mock.method(globalThis, "fetch", async () => response)
  const result = await eventStreamQuery(
    {
      url: "agents/id/chat/stream",
      method: "POST",
      body: "{}",
      headers: { accept: "text/event-stream", "X-Tenant-Id": "tenant" },
    },
    { signal: new AbortController().signal },
    "http://localhost:5091/api"
  )
  assert.ok(result.data)
  const stream = result.data[Symbol.asyncIterator]()
  const encoded = new TextEncoder().encode(
    'event: delta\ndata: {"text":"Chào"}\n\n'
  )
  const accentedByte = encoded.findIndex((byte) => byte > 127)
  controller.enqueue(encoded.slice(0, accentedByte + 1))
  const first = await stream.next()
  assert.equal(first.done, false)
  controller.enqueue(encoded.slice(accentedByte + 1))
  const second = await stream.next()
  assert.equal(
    first.value + second.value,
    'event: delta\ndata: {"text":"Chào"}\n\n'
  )
  const pending = stream.next()
  let completed = false
  pending.then(() => {
    completed = true
  })
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(completed, false)
  controller.enqueue(new TextEncoder().encode("data: [DONE]\n\n"))
  assert.equal((await pending).value, "data: [DONE]\n\n")
  await stream.return()
  assert.equal(cancelled, true)
})

test("forwards request cancellation, auth/tenant headers and server correlation headers", async (t) => {
  const abort = new AbortController()
  let request
  t.mock.method(globalThis, "fetch", async (value) => {
    request = value
    return new Response('{"message":"Forbidden"}', {
      status: 403,
      headers: {
        "content-type": "application/json",
        "X-Correlation-ID": "server-id",
      },
    })
  })
  const result = await eventStreamQuery(
    {
      url: "agents/id/chat/stream",
      method: "POST",
      body: "{}",
      headers: [
        ["accept", "text/event-stream"],
        ["X-Tenant-Id", "tenant"],
        ["X-Correlation-ID", "client-correlation"],
      ],
    },
    { signal: abort.signal },
    "http://localhost:5091/api"
  )
  assert.equal(result.error.status, 403)
  assert.equal(result.error.data.message, "Forbidden")
  assert.equal(
    result.meta.response.headers.get("X-Correlation-ID"),
    "server-id"
  )
  assert.equal(request.headers.get("X-Tenant-Id"), "tenant")
  assert.equal(request.headers.get("X-Correlation-ID"), "client-correlation")
  assert.equal(request.credentials, "include")
  abort.abort()
  assert.equal(request.signal.aborted, true)
})

test("rejects malformed JSON errors and non-stream success responses explicitly", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response("not-json", { status: 500 })
  )
  const args = { url: "chat", method: "POST" }
  const api = { signal: new AbortController().signal }
  const invalid = await eventStreamQuery(args, api, "http://localhost:5091")
  assert.equal(invalid.error.status, "PARSING_ERROR")
  globalThis.fetch.mock.mockImplementation(
    async () =>
      new Response("{}", { headers: { "content-type": "application/json" } })
  )
  const buffered = await eventStreamQuery(args, api, "http://localhost:5091")
  assert.equal(buffered.error.status, "CUSTOM_ERROR")
})

test("normalizes interrupted error-response bodies instead of throwing outside the query contract", async (t) => {
  const response = new Response(null, {
    status: 503,
    headers: {
      "content-type": "application/json",
      "X-Correlation-ID": "server-read-error",
    },
  })
  response.text = async () => {
    throw new TypeError("synthetic transport failure")
  }
  t.mock.method(globalThis, "fetch", async () => response)
  const result = await eventStreamQuery(
    { url: "chat", method: "POST" },
    { signal: new AbortController().signal },
    "http://localhost:5091"
  )
  assert.equal(result.error.status, "FETCH_ERROR")
  assert.equal(result.meta.response, response)
  assert.doesNotMatch(result.error.error, /synthetic transport failure/)
})

test("releases the stream reader after a failed read even when cancel also rejects", async (t) => {
  const failure = new Error("synthetic read failure")
  const body = new ReadableStream({
    start(controller) {
      controller.error(failure)
    },
  })
  t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(body, {
        headers: { "content-type": "text/event-stream" },
      })
  )
  const result = await eventStreamQuery(
    { url: "chat", method: "POST" },
    { signal: new AbortController().signal },
    "http://localhost:5091"
  )
  await assert.rejects(result.data[Symbol.asyncIterator]().next(), failure)
  assert.equal(body.locked, false)
})
