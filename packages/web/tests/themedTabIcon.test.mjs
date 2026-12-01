import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

async function moduleUrl(path, imports = {}) {
  const source = await readFile(new URL(path, import.meta.url), "utf8")
  const compiled = ts
    .transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        jsx: ts.JsxEmit.ReactJSX,
      },
    })
    .outputText.replace(
      /from "([^"]+)"/g,
      (_match, specifier) =>
        `from "${imports[specifier] ?? import.meta.resolve(specifier)}"`
    )
  return `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
}

const { lumoraIconUrl } = await import(
  await moduleUrl("../src/shared/lib/themedTabIcon.ts", {
    "@trungpq15/lumora-core-web/shared/components/lumoraMark": await moduleUrl(
      "../src/shared/components/lumoraMark.tsx"
    ),
  })
)

test("the tab icon is the Lumora mark in the theme colours", () => {
  const url = lumoraIconUrl("#a14568", "#ffffff")
  assert.match(url, /^data:image\/svg\+xml,/)
  const svg = decodeURIComponent(url.slice(url.indexOf(",") + 1))
  assert.match(svg, /<rect[^>]*fill="#a14568"/)
  assert.match(svg, /stroke="#ffffff"/)
  assert.equal(svg.match(/<circle /g).length, 3)
})
