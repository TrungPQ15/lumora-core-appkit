import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

async function moduleUrl(path, imports = {}) {
  const source = await readFile(new URL(path, import.meta.url), "utf8")
  const compiled = ts
    .transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ESNext },
    })
    .outputText.replace(
      /from "([^"]+)"/g,
      (_match, specifier) =>
        `from "${imports[specifier] ?? import.meta.resolve(specifier)}"`
    )
  return `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
}

const contracts = await moduleUrl(
  "../src/features/aiModelDeploymentManagement/model/aiModelDeploymentContracts.ts"
)
const {
  formatUsd,
  isReasoningEffort,
  parsePrice,
  priceText,
  reasoningEfforts,
} = await import(
  await moduleUrl(
    "../src/features/aiModelDeploymentManagement/model/aiModelDeploymentPricing.ts",
    { "./aiModelDeploymentContracts": contracts }
  )
)

test("prices accept dots or a decimal comma and keep empty as no price", () => {
  assert.equal(parsePrice(""), null)
  assert.equal(parsePrice("  "), null)
  assert.equal(parsePrice("2.5"), 2.5)
  assert.equal(parsePrice(" 0,25 "), 0.25)
  assert.equal(parsePrice("15"), 15)
  assert.equal(parsePrice("0.00000001"), 0.00000001)
})

test("negative, malformed, too precise or too large prices are invalid", () => {
  for (const text of [
    "-1",
    "1e3",
    "abc",
    "1.2.3",
    "0.123456789",
    "10000.01",
    "1,000.5",
  ])
    assert.equal(parsePrice(text), undefined, text)
  assert.equal(parsePrice("10000"), 10000)
})

test("prices round-trip through the form and show at least cents", () => {
  assert.equal(priceText(null), "")
  assert.equal(priceText(0.075), "0.075")
  assert.equal(formatUsd(2.5, "en"), "$2.50")
  assert.equal(formatUsd(0.075, "en"), "$0.075")
})

test("reasoning efforts follow the API's values in order", () => {
  assert.deepEqual(reasoningEfforts, [
    "None",
    "Minimal",
    "Low",
    "Medium",
    "High",
    "XHigh",
  ])
  assert.equal(isReasoningEffort("Minimal"), true)
  assert.equal(isReasoningEffort("minimal"), false)
  assert.equal(isReasoningEffort(""), false)
})
