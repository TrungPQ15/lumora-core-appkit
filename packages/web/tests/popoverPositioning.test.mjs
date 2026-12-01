import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

const inlineModule = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
const primitives = inlineModule(`
  import { createElement } from "${import.meta.resolve("react")}";
  export const Popover = {
    Portal: ({children}) => createElement("div", null, children),
    Positioner: ({positionMethod, children}) =>
      createElement("div", {"data-position-method": positionMethod}, children),
    Popup: ({children, ...props}) => createElement("div", props, children),
  };
`)
const source = await readFile(
  new URL(
    "../../../../lumora-ui/src/components/ui/popover.tsx",
    import.meta.url
  ),
  "utf8"
)
const compiled = ts
  .transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX },
  })
  .outputText.replace(
    /from "([^"]+)"/g,
    (_match, specifier) =>
      `from "${specifier === "@base-ui/react/popover" ? primitives : import.meta.resolve(specifier)}"`
  )
const { PopoverContent } = await import(inlineModule(compiled))

test("shared popovers preserve absolute positioning by default", () => {
  const html = renderToStaticMarkup(
    createElement(PopoverContent, null, "Normal popover")
  )
  assert.match(html, /data-position-method="absolute"/)
  assert.doesNotMatch(html, /positionMethod=/)
})

test("fixed positioning is forwarded to the positioner, never the popup DOM", () => {
  const html = renderToStaticMarkup(
    createElement(PopoverContent, { positionMethod: "fixed" }, "Mini chat")
  )
  assert.match(html, /data-position-method="fixed"/)
  assert.doesNotMatch(html, /positionMethod=/)
})
