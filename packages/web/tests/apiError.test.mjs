import assert from "node:assert/strict"
import test from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

const loader = createSourceLoader()
let storedLocale = "en"
globalThis.window = {
  localStorage: { getItem: () => storedLocale },
}
const { getApiErrorMessage, normalizeApiError } = await loader.importSource(
  "src/shared/api/apiError.ts"
)

test("response schema errors use the safe fallback instead of exposing validation details", () => {
  const error = {
    name: "ZodError",
    message: '[{"expected":"object","code":"invalid_type","path":[]}]',
  }

  assert.equal(
    getApiErrorMessage(error, "Could not load notifications."),
    "Could not load notifications."
  )
  assert.equal(
    normalizeApiError(error, "Could not load notifications.").message,
    "Could not load notifications."
  )
})

test("English readers see the server's message for errors without their own code", () => {
  const error = { status: 400, data: { message: "Email address is invalid." } }

  assert.equal(
    getApiErrorMessage(error, "Request failed."),
    "Email address is invalid."
  )
})

test("other readers see the screen's translated fallback, not the server's English", () => {
  storedLocale = "vi"
  const error = { status: 400, data: { message: "Email address is invalid." } }

  assert.equal(getApiErrorMessage(error, "Không lưu được."), "Không lưu được.")
})

test("an error with its own code is worded from the catalog", () => {
  storedLocale = "vi"
  const error = {
    status: 400,
    data: {
      errorCode: "CHANNEL_TOKEN_REJECTED",
      message: "The app did not accept this token. Check it and try again.",
    },
  }

  assert.equal(
    getApiErrorMessage(error, "Không kết nối được."),
    "Ứng dụng không chấp nhận token này. Hãy kiểm tra rồi thử lại."
  )
})

test("sign-in, permission and connection failures are worded by status", () => {
  storedLocale = "vi"
  assert.equal(
    getApiErrorMessage({ status: 403, data: {} }, "x"),
    "Bạn không có quyền thực hiện thao tác này."
  )
  assert.equal(
    getApiErrorMessage(
      { status: "FETCH_ERROR", error: "TypeError: Failed to fetch" },
      "x"
    ),
    "Không kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại."
  )
  storedLocale = "en"
  assert.equal(
    getApiErrorMessage({ status: 401, data: {} }, "x"),
    "Your session has ended. Please sign in again."
  )
})

test("the correlation id is labelled in the reader's language", () => {
  storedLocale = "vi"
  const error = {
    status: 500,
    data: { message: "Unexpected.", correlationId: "abc123" },
  }

  assert.equal(
    getApiErrorMessage(error, "Không tải được."),
    "Không tải được. (Mã tham chiếu: abc123)"
  )
})

test("the values the server sends fill the worded message", () => {
  storedLocale = "vi"
  const error = {
    status: 400,
    data: {
      code: "AGENT_CONNECTOR_TOO_MANY",
      message: "A workspace can have at most 20 connectors.",
      values: { max: "20" },
    },
  }

  assert.equal(
    getApiErrorMessage(error, "Không lưu được."),
    "Mỗi workspace có tối đa 20 kết nối."
  )
})

test("a worded message whose values are missing is not shown half-filled", () => {
  storedLocale = "vi"
  const error = {
    status: 400,
    data: {
      code: "AGENT_CONNECTOR_TOO_MANY",
      message: "A workspace can have at most 20 connectors.",
    },
  }

  assert.equal(getApiErrorMessage(error, "Không lưu được."), "Không lưu được.")
})
