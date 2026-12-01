import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

const inlineModule = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
const react = inlineModule(`
  let draft = "";
  export const reset = () => { draft = ""; };
  export const useState = () => [draft, value => { draft = value; }];
  export const useRef = initial => ({ current: initial });
  export const useCallback = callback => callback;
  export const useId = () => "chip-input-test";
`)
const controls = inlineModule(
  'export const Input = "input", Badge = "span", Button = "button";'
)
const source = await readFile(
  new URL(
    "../../../../lumora-ui/src/components/ui/chip-input.tsx",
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
      `from "${specifier === "react" ? react : specifier.startsWith("./") ? controls : import.meta.resolve(specifier)}"`
  )
const { ChipInput } = await import(inlineModule(compiled))
const runtime = await import(react)

function fixture(props = {}) {
  runtime.reset()
  const changes = []
  const options = {
    value: [],
    onChange: (value) => changes.push(value),
    ...props,
  }
  const render = () => ChipInput(options)
  const input = () => render().props.children[1].props.children[1].props
  const type = (value) => input().onChange({ currentTarget: { value } })
  const press = (key, nativeEvent = {}) => {
    let prevented = false
    input().onKeyDown({
      key,
      nativeEvent,
      preventDefault() {
        prevented = true
      },
    })
    return prevented
  }
  const paste = (text) => {
    let prevented = false
    input().onPaste({
      clipboardData: { getData: () => text },
      preventDefault() {
        prevented = true
      },
    })
    return prevented
  }
  return { changes, render, input, type, press, paste }
}

test("custom delimiters apply to keyboard input without committing ordinary punctuation", () => {
  const f = fixture({ delimiters: ["|"] })
  f.type("a,b;c")
  assert.equal(f.press(","), false)
  assert.equal(f.press(";"), false)
  assert.deepEqual(f.changes, [])
  assert.equal(f.press("|"), true)
  assert.deepEqual(f.changes, [["a,b;c"]])
  assert.equal(f.input().value, "")
})

test("pasted multi-character delimiters are matched as whole strings, not character classes", () => {
  const f = fixture({ delimiters: ["::", "-"] })
  assert.equal(f.paste("first:part::second-third"), true)
  assert.deepEqual(f.changes, [["first:part", "second", "third"]])
})

test("IME confirmation does not commit a partial entry or prevent composition", () => {
  const f = fixture()
  f.type("日本語")
  assert.equal(f.press("Enter", { isComposing: true }), false)
  assert.deepEqual(f.changes, [])
  assert.equal(f.input().value, "日本語")
  assert.equal(f.press("Enter", { keyCode: 229 }), false)
  assert.deepEqual(f.changes, [])
  assert.equal(f.press("Enter"), true)
  assert.deepEqual(f.changes, [["日本語"]])
})

test("default Tab delimiter commits the draft without blocking focus navigation", () => {
  const f = fixture()
  f.type("entry")
  assert.equal(f.press("Tab"), false)
  assert.deepEqual(f.changes, [["entry"]])
})

test("visible chip labels are associated with their input", () => {
  const f = fixture({ label: "Recipients" })
  const html = renderToStaticMarkup(f.render())
  assert.match(
    html,
    /<label[^>]*for="chip-input-test"[^>]*>Recipients<\/label>/
  )
  assert.match(html, /<input[^>]*id="chip-input-test"/)
})

test("default entry, duplicate removal, max items, validation and locked values remain intact", () => {
  const invalid = []
  const f = fixture({
    value: ["existing"],
    maxItems: 3,
    isItemInvalid: (value) => value === "bad",
    onInvalidItem: (value) => invalid.push(value),
  })
  f.paste("existing,bad;new;last;excess")
  assert.deepEqual(f.changes, [["existing", "new", "last"]])
  assert.deepEqual(invalid, ["bad"])
  for (const props of [{ disabled: true }, { readOnly: true }]) {
    const locked = fixture({ value: ["existing"], ...props })
    locked.type("new")
    locked.press("Enter")
    locked.press("Backspace")
    locked.paste("new,other")
    assert.deepEqual(locked.changes, [])
  }
})

test("empty delimiter lists and regex punctuation do not corrupt entries", () => {
  const single = fixture({ delimiters: [] })
  single.type("whole,item;kept")
  assert.equal(single.press("Enter"), true)
  assert.deepEqual(single.changes, [["whole,item;kept"]])
  const regex = fixture({ delimiters: ["[", "]", "\\", ".", "+"] })
  regex.paste("a[b]c\\d.e+f")
  assert.deepEqual(regex.changes, [["a", "b", "c", "d", "e", "f"]])
})

test("Backspace removes the last item only when the draft is empty", () => {
  const f = fixture({ value: ["first", "last"] })
  f.press("Backspace")
  assert.deepEqual(f.changes, [["first"]])
  f.type("draft")
  f.press("Backspace")
  assert.deepEqual(f.changes, [["first"]])
})
