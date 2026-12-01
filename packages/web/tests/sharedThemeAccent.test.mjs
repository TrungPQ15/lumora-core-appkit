import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

const source = await readFile(
  new URL("../src/shared/lib/sharedThemeAccent.ts", import.meta.url),
  "utf8"
)
const compiled = ts
  .transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  })
  .outputText.replace(/^import .*clientEnv.*$/m, "const clientEnv = {};")
const { themeAccentCookie } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
)

test("the shared theme cookie carries only the colour, for one host or a parent domain", () => {
  assert.equal(
    themeAccentCookie("#a14568", undefined, false),
    "lumora-theme-accent=%23a14568; Path=/; Max-Age=31536000; SameSite=Lax"
  )
  assert.equal(
    themeAccentCookie("#405fba", ".example.com", true),
    "lumora-theme-accent=%23405fba; Path=/; Max-Age=31536000; SameSite=Lax; Domain=.example.com; Secure"
  )
})
