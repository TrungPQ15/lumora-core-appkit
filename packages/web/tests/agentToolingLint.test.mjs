import assert from "node:assert/strict"
import { fileURLToPath } from "node:url"
import { test } from "node:test"
import { ESLint } from "eslint"

test("Core sources are linted with the hook, UI facade and native control rules", async () => {
  const eslint = new ESLint({
    cwd: fileURLToPath(new URL("../", import.meta.url)),
  })
  assert.equal(
    await eslint.isPathIgnored("dist/features/agentChat/index.js"),
    true
  )
  assert.equal(
    await eslint.isPathIgnored(
      "src/features/agentChat/components/agentChatPage.tsx"
    ),
    false
  )
  const config = await eslint.calculateConfigForFile(
    "src/features/agentChat/components/agentChatPage.tsx"
  )
  assert.equal(config.rules["react-hooks/rules-of-hooks"][0], 2)
  assert.equal(config.rules["no-restricted-imports"][0], 2)
  assert.equal(config.rules["no-restricted-syntax"][0], 2)
})
