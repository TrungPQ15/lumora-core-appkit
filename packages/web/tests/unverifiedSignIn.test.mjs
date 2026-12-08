import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"
import { createSourceLoader } from "./support/sourceModules.mjs"

const loader = createSourceLoader()
globalThis.window = { localStorage: { getItem: () => "en" } }
const { isEmailNotVerified, verifyEmailPath } = await loader.importSource(
  "src/features/auth/model/unverifiedSignIn.ts"
)

test("a sign-in refused for an unverified email is recognised from the server's code", () => {
  const refused = {
    status: 403,
    data: {
      code: "AUTH_EMAIL_NOT_VERIFIED",
      message: "Email verification is required.",
    },
  }
  assert.equal(isEmailNotVerified(refused), true)
  assert.equal(
    isEmailNotVerified({
      status: 401,
      data: { code: "AUTH_INVALID_CREDENTIALS" },
    }),
    false
  )
  assert.equal(isEmailNotVerified({ status: 403, data: {} }), false)
  assert.equal(isEmailNotVerified(new Error("offline")), false)
})

test("the verify page gets the email and, when a code was sent, when it was sent", () => {
  assert.equal(
    verifyEmailPath("an+test@example.com", 1700000000000),
    "/verify-email?email=an%2Btest%40example.com&sentAt=1700000000000"
  )
  assert.equal(
    verifyEmailPath("an@example.com"),
    "/verify-email?email=an%40example.com"
  )
})

test("the sign-in page sends a code and opens the verify page for an unverified email", async () => {
  const source = await readFile(
    new URL("../src/features/auth/components/loginPage.tsx", import.meta.url),
    "utf8"
  )
  assert.match(
    source,
    /if \(isEmailNotVerified\(error\)\) \{\s*await continueToEmailVerification/
  )
  assert.match(source, /requestVerification\(\{ email: address \}\)/)
  assert.match(source, /router\.push\(verifyEmailPath\(address, sentAt\)\)/)
})
