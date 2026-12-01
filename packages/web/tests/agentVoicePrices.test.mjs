import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

const source = await readFile(
  new URL(
    "../src/features/agentManagement/model/agentVoicePrices.ts",
    import.meta.url
  ),
  "utf8"
)
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText
const prices = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
)

test("voice prices need text and audio in and out; cached input is optional and not above text input", () => {
  const draft = {
    textInput: "4",
    cachedInput: "",
    textOutput: "16",
    audioInput: "32",
    audioOutput: "64",
  }
  assert.deepEqual(prices.toVoicePrices(draft), {
    textInput: 4,
    cachedInput: null,
    textOutput: 16,
    audioInput: 32,
    audioOutput: 64,
  })
  assert.equal(
    prices.toVoicePrices({ ...draft, audioInput: "" }),
    null,
    "audio input is required"
  )
  assert.equal(prices.toVoicePrices({ ...draft, textOutput: "abc" }), null)
  assert.equal(
    prices.toVoicePrices({ ...draft, audioOutput: "20000" }),
    null,
    "at most 10,000 per million tokens"
  )
  assert.equal(
    prices.toVoicePrices({ ...draft, cachedInput: "5" }),
    null,
    "cached above text input"
  )
  assert.equal(
    prices.toVoicePrices({ ...draft, cachedInput: "0.4" }).cachedInput,
    0.4
  )
})

test("a saved voice agent's prices fill the form", () => {
  assert.deepEqual(
    prices.toVoicePriceDraft({
      textInput: 4,
      cachedInput: null,
      textOutput: 16,
      audioInput: 32,
      audioOutput: 64,
    }),
    {
      textInput: "4",
      cachedInput: "",
      textOutput: "16",
      audioInput: "32",
      audioOutput: "64",
    }
  )
  assert.equal(prices.toVoicePriceDraft(null).audioInput, "")
})
