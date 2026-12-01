import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

const source = await readFile(
  new URL("../src/shared/components/pageHeading.tsx", import.meta.url),
  "utf8"
)
const compiled = ts
  .transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX },
  })
  .outputText.replace(
    /from "([^"]+)"/g,
    (_match, specifier) => `from "${import.meta.resolve(specifier)}"`
  )
const { PageHeading } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
)

test("workspace pages retain an accessible title without a duplicate visual heading block", () => {
  const html = renderToStaticMarkup(
    createElement(PageHeading, {
      title: "Agent chat",
      description: "A large repeated introduction.",
      eyebrow: "Workspace",
    })
  )
  assert.equal(html, '<h1 class="sr-only">Agent chat</h1>')
})

test("compact page headings preserve feature-owned actions", () => {
  const html = renderToStaticMarkup(
    createElement(PageHeading, {
      title: "Agents",
      description: "Manage agents.",
      actions: createElement(
        "button",
        { type: "button", "aria-label": "Create agent" },
        "Create agent"
      ),
    })
  )
  assert.match(html, /<h1 class="sr-only">Agents<\/h1>/)
  assert.match(
    html,
    /<button type="button" aria-label="Create agent">Create agent<\/button>/
  )
  assert.match(html, /mb-4 flex flex-wrap/)
  assert.doesNotMatch(html, /<header|text-2xl|Manage agents/)
})
