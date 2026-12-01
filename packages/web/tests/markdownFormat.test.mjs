import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

const source = await readFile(
  new URL("../src/components/controls/markdownFormat.ts", import.meta.url),
  "utf8"
)
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText
const { applyMarkdownCommand } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
)
const at = (text) => [
  text.replace(/[[\]]/g, ""),
  text.indexOf("["),
  text.indexOf("]") - 1,
]

test("bold wraps the selection, keeps it selected, and a second click removes it", () => {
  const [value, start, end] = at("say [hello] now")
  const once = applyMarkdownCommand(value, start, end, "bold")
  assert.equal(once.value, "say **hello** now")
  assert.equal(once.value.slice(once.start, once.end), "hello")
  const twice = applyMarkdownCommand(once.value, once.start, once.end, "bold")
  assert.equal(twice.value, "say hello now")
})

test("an empty selection inserts a selected placeholder", () => {
  const edit = applyMarkdownCommand("ab", 1, 1, "italic", "text")
  assert.equal(edit.value, "a_text_b")
  assert.equal(edit.value.slice(edit.start, edit.end), "text")
})

test("line commands prefix every selected line and toggle off", () => {
  const value = "one\ntwo\nthree"
  const list = applyMarkdownCommand(value, 0, 7, "bulletList")
  assert.equal(list.value, "- one\n- two\nthree")
  assert.equal(
    applyMarkdownCommand(list.value, list.start, list.end, "bulletList").value,
    value
  )
  assert.equal(
    applyMarkdownCommand(value, 0, value.length, "numberedList").value,
    "1. one\n2. two\n3. three"
  )
  assert.equal(
    applyMarkdownCommand(value, 5, 5, "heading").value,
    "one\n## two\nthree"
  )
  assert.equal(
    applyMarkdownCommand(value, 0, 3, "taskList").value,
    "- [ ] one\ntwo\nthree"
  )
})

test("links select the address and multi-line code becomes a fenced block", () => {
  const link = applyMarkdownCommand("see docs", 4, 8, "link")
  assert.equal(link.value, "see [docs](https://)")
  assert.equal(link.value.slice(link.start, link.end), "https://")
  assert.equal(
    applyMarkdownCommand("a\nb", 0, 3, "code").value,
    "```\na\nb\n```"
  )
  assert.equal(applyMarkdownCommand("run x", 4, 5, "code").value, "run `x`")
})
