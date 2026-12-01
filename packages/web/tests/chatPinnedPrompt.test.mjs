import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

const dataUrl = (code) =>
  `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`
const transpile = (code) =>
  ts.transpileModule(code, {
    compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX },
  }).outputText
const { pinnedPromptId } = await import(
  dataUrl(
    transpile(
      await readFile(
        new URL(
          "../src/features/agentChat/model/pinnedPrompt.ts",
          import.meta.url
        ),
        "utf8"
      )
    )
  )
)
const controls =
  dataUrl(`import { createElement } from "${import.meta.resolve("react")}";
export const Button = ({ children, size, variant, ...props }) => createElement("button", props, children);`)
const { ChatPinnedPrompt } = await import(
  dataUrl(
    transpile(
      await readFile(
        new URL(
          "../src/features/agentChat/components/chatPinnedPrompt.tsx",
          import.meta.url
        ),
        "utf8"
      )
    ).replace(
      /from "([^"]+)"/g,
      (_match, specifier) =>
        `from "${specifier === "@trungpq15/lumora-core-web/components/controls" ? controls : import.meta.resolve(specifier)}"`
    )
  )
)

test("pins the last user message that scrolled above the view; the next one takes over at the top", () => {
  const prompts = [
    { id: "a", bottom: -500 },
    { id: "b", bottom: -40 },
    { id: "c", bottom: 300 },
  ]
  assert.equal(pinnedPromptId(prompts, 0), "b")
  assert.equal(pinnedPromptId(prompts, 400), "c")
  assert.equal(pinnedPromptId(prompts, -600), null)
  assert.equal(pinnedPromptId([], 0), null)
  // A message still partly visible is not pinned.
  assert.equal(pinnedPromptId([{ id: "a", bottom: 10 }], 0), null)
})

test("the pinned prompt is cut to two lines and names its action", () => {
  const html = renderToStaticMarkup(
    createElement(ChatPinnedPrompt, {
      label: "Go to your message",
      onSelect: () => {},
      text: "line one\nline two\nline three",
    })
  )
  assert.match(html, /line-clamp-2/)
  assert.match(html, /aria-label="Go to your message: line one/)
  assert.match(html, /<button[^>]*type="button"/)
})
