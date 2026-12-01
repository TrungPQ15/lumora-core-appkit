import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

async function moduleUrl(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8")
  const compiled = ts
    .transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ESNext },
    })
    .outputText.replace(
      /from "([^"]+)"/g,
      (_match, specifier) => `from "${import.meta.resolve(specifier)}"`
    )
  return `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
}

const legal = await import(
  await moduleUrl("../src/features/legal/model/legalContracts.ts")
)

test("headings become stable anchors in any language", () => {
  assert.equal(
    legal.legalHeadingId("Who can see your information"),
    "who-can-see-your-information"
  )
  assert.equal(
    legal.legalHeadingId("Ai có thể xem thông tin của bạn"),
    "ai-có-thể-xem-thông-tin-của-bạn"
  )
  assert.equal(legal.legalHeadingId("収集する情報"), "収集する情報")
  assert.deepEqual(
    legal.legalHeadings(
      "Intro\n## Your account\ntext\n### Not this\n## Contact"
    ),
    [
      { id: "your-account", text: "Your account" },
      { id: "contact", text: "Contact" },
    ]
  )
})

test("the agreement sentence splits around both links, whatever their order", () => {
  assert.deepEqual(
    legal.splitAgreement("I agree to the {terms} and the {privacy}."),
    ["I agree to the ", " and the ", "."]
  )
  assert.deepEqual(
    legal.splitAgreement("{terms}と{privacy}を読み、同意します。"),
    ["", "と", "を読み、同意します。"]
  )
})

test("only /privacy and /terms are documents", () => {
  assert.equal(legal.legalKindFromSlug("privacy"), "Privacy")
  assert.equal(legal.legalKindFromSlug("terms"), "Terms")
  assert.equal(legal.legalKindFromSlug("cookies"), null)
})
