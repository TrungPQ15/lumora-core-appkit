import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

async function loadSharedControl(filename) {
  const source = await readFile(
    new URL(
      `../../../../lumora-ui/src/components/ui/${filename}.tsx`,
      import.meta.url
    ),
    "utf8"
  )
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
        `from "${import.meta.resolve(specifier === "./button.js" ? "@trungpq15/lumora-ui" : specifier)}"`
    )
  return import(
    `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
  )
}

const { DialogFooter } = await loadSharedControl("dialog")
const { AlertDialogFooter } = await loadSharedControl("alert-dialog")

for (const [name, Footer] of [
  ["Dialog", DialogFooter],
  ["AlertDialog", AlertDialogFooter],
]) {
  test(`${name} footer keeps its height when nested in a form or status section`, () => {
    for (const wrapper of ["form", "section"]) {
      const html = renderToStaticMarkup(
        createElement(
          wrapper,
          null,
          createElement(Footer, null, createElement("span", null, "Action"))
        )
      )
      const classes = html.match(/class="([^"]+)"/)?.[1].split(/\s+/) ?? []
      assert.ok(classes.some((value) => /^p-[45]$/.test(value)))
      assert.ok(
        !classes.some((value) => /(?:^|:)-mb-/.test(value)),
        "Negative bottom margins shrink the wrapper and overlap preceding content."
      )
    }
  })
}

test("default Dialog footer retains sticky actions and caller class names", () => {
  const html = renderToStaticMarkup(
    createElement(DialogFooter, { className: "custom-footer" }, "Action")
  )
  assert.match(html, /\bsticky\b/)
  assert.match(html, /\bbottom-0\b/)
  assert.match(html, /\bcustom-footer\b/)
})
