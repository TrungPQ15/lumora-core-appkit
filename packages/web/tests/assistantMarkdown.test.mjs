import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

const dataUrl = (code) =>
  `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`
const citationSource = await readFile(
  new URL(
    "../src/features/agentChat/model/citationMarkdown.ts",
    import.meta.url
  ),
  "utf8"
)
const citationModule = dataUrl(
  ts.transpileModule(citationSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  }).outputText
)
const transpile = (code) =>
  ts.transpileModule(code, {
    compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX },
  }).outputText
const highlightModule = dataUrl(
  transpile(
    await readFile(
      new URL(
        "../src/features/agentChat/model/codeHighlight.ts",
        import.meta.url
      ),
      "utf8"
    )
  ).replace('import("shiki")', `import("${import.meta.resolve("shiki")}")`)
)
// Controls and locale are stubbed; the code block renders its plain fallback on the server (highlighting runs in the browser).
const controlsModule =
  dataUrl(`import { createElement } from "${import.meta.resolve("react")}";
const pass = (tag) => ({ children, size, variant, nativeButton, ...props }) => createElement(tag, props, children);
export const Button = pass("button"); export const Dialog = ({ open, children }) => open ? createElement("div", null, children) : null;
export const DialogContent = pass("div"); export const DialogHeader = pass("div"); export const DialogTitle = pass("h2"); export const DialogDescription = pass("p");`)
const localeModule = dataUrl(
  "export const useLocale = () => ({ t: (key) => key });"
)
const codeBlockModule = dataUrl(
  transpile(
    await readFile(
      new URL(
        "../src/features/agentChat/components/codeBlock.tsx",
        import.meta.url
      ),
      "utf8"
    )
  ).replace(
    /from "([^"]+)"/g,
    (_match, specifier) =>
      `from "${
        {
          "@trungpq15/lumora-core-web/components/controls": controlsModule,
          "@trungpq15/lumora-core-web/features/agentChat/model/codeHighlight":
            highlightModule,
          "@trungpq15/lumora-core-web/shared/i18n/useLocale": localeModule,
        }[specifier] ?? import.meta.resolve(specifier)
      }"`
  )
)
const fileLinksModule = dataUrl(
  transpile(
    await readFile(
      new URL(
        "../src/features/agentChat/model/generatedFileLinks.ts",
        import.meta.url
      ),
      "utf8"
    )
  )
)
const source = await readFile(
  new URL(
    "../src/features/agentChat/components/assistantMarkdown.tsx",
    import.meta.url
  ),
  "utf8"
)
const compiled = transpile(source).replace(
  /from "([^"]+)"/g,
  (_match, specifier) =>
    `from "${
      {
        "@trungpq15/lumora-core-web/components/controls": controlsModule,
        "@trungpq15/lumora-core-web/features/agentChat/model/generatedFileLinks":
          fileLinksModule,
        "@trungpq15/lumora-core-web/features/agentChat/model/citationMarkdown":
          citationModule,
        "@trungpq15/lumora-core-web/features/agentChat/model/codeHighlight":
          highlightModule,
        "@trungpq15/lumora-core-web/features/agentChat/components/codeBlock":
          codeBlockModule,
      }[specifier] ?? import.meta.resolve(specifier)
    }"`
)
const { AssistantMarkdown } = await import(dataUrl(compiled))
const { linkCitationMarkers } = await import(citationModule)
const render = (content, citations) =>
  renderToStaticMarkup(
    createElement(AssistantMarkdown, {
      content,
      citations,
      citationLabel: "Source",
    })
  )
const citation = {
  marker: "S1",
  knowledgeFileId: "00000000-0000-4000-8000-000000000001",
  fileName: "report_2024.pdf",
  quote: "q",
}

test("renders progressive Markdown and GFM without waiting for a complete message", () => {
  assert.match(
    render("## Partial heading\n\n**visible**"),
    /<h2>Partial heading<\/h2>/
  )
  assert.match(
    render("## Partial heading\n\n**visible**"),
    /<strong>visible<\/strong>/
  )
  assert.match(render("| A | B |\n| - | - |\n| one | two |"), /<table>/)
})

test("does not enable scripts, raw HTML event handlers, or unsafe URL schemes", () => {
  const html = render(
    '<script>alert(1)</script>\n\n<img src=x onerror="alert(1)">\n\n[unsafe](javascript:alert%281%29)\n\n[unsafe data](data:text/html,evil)\n\n![image](javascript:alert%281%29)'
  )
  assert.doesNotMatch(
    html,
    /<script|<img[^>]+onerror|href="javascript:|href="data:|src="javascript:/i
  )
})

test("safe links retain new-tab protections", () => {
  const html = render("[Docs](https://example.test/docs)")
  assert.match(html, /href="https:\/\/example.test\/docs"/)
  assert.match(html, /rel="noopener noreferrer"/)
  assert.match(html, /target="_blank"/)
})

test("returned citations render as labelled chips while unknown markers stay text", () => {
  const html = render(
    "Shot blasting met the target [S1]. Not a source: [S9].",
    [citation]
  )
  assert.match(html, /aria-label="Source S1 report_2024.pdf"/)
  assert.match(html, /\[S9\]/)
  assert.doesNotMatch(html, /href="#lumora-cite-S1"/)
})

test("citation markers in code are left as written and links are never hijacked", () => {
  assert.equal(
    linkCitationMarkers("Use `[S1]` or\n```\n[S1]\n```\n[S1]", new Set(["S1"])),
    "Use `[S1]` or\n```\n[S1]\n```\n[S1](#lumora-cite-S1)"
  )
  assert.equal(
    linkCitationMarkers("[S1](javascript:alert(1))", new Set(["S1"])),
    "[S1](javascript:alert(1))"
  )
  assert.equal(linkCitationMarkers("[S1]", new Set()), "[S1]")
  const html = render("[S1](javascript:alert(1)) <script>x</script>", [
    citation,
  ])
  assert.doesNotMatch(html, /javascript:|<script/i)
})

test("messages without citations render exactly as before", () => {
  assert.equal(render("Answer [S1]"), render("Answer [S1]", []))
  assert.match(render("Answer [S1]"), /Answer \[S1\]/)
})

test("an answer that uses no marker lists the sources it consulted; a cited answer lists nothing extra", () => {
  const consulted = (content, citations) =>
    renderToStaticMarkup(
      createElement(AssistantMarkdown, {
        content,
        citations,
        citationLabel: "Source",
        consultedLabel: "Sources consulted",
      })
    )
  const many = Array.from({ length: 7 }, (_, index) => ({
    ...citation,
    marker: `S${index + 1}`,
    fileName: `file_${index + 1}.md`,
  }))

  const uncited = consulted("Shot blasting met the target.", many)
  assert.match(
    uncited,
    /role="group" aria-label="Sources consulted"|aria-label="Sources consulted"[^>]*role="group"/
  )
  assert.equal((uncited.match(/aria-label="Source S\d+ /g) ?? []).length, 5)
  assert.doesNotMatch(uncited, /file_6\.md/)

  const cited = consulted("Shot blasting met the target [S2].", many)
  assert.doesNotMatch(cited, /Sources consulted/)
  assert.equal((cited.match(/aria-label="Source S\d+ /g) ?? []).length, 1)
  // A marker inside code is not a citation, so the sources are still listed.
  assert.match(consulted("Write `[S1]` to cite.", many), /Sources consulted/)
  // Without the label (other screens) nothing is added.
  assert.doesNotMatch(
    render("No markers here.", many),
    /Sources consulted|aria-label="Source S/
  )
})

test("sandbox file links from file analysis stay as plain text; the file is attached to the reply", () => {
  const html = render(
    "You can download it: [Download squares.csv](sandbox:/mnt/data/squares.csv)\n\n[Docs](https://example.test/docs)"
  )
  assert.match(html, /<span>Download squares.csv<\/span>/)
  assert.doesNotMatch(html, /sandbox:|<a[^>]*>Download squares.csv/)
  assert.match(
    html,
    /<a href="https:\/\/example.test\/docs" rel="noopener noreferrer" target="_blank">Docs<\/a>/
  )
})

test("sandbox links to a file delivered with the reply become a download of that file", () => {
  const files = [{ id: "att-1", fileName: "12_English_Tenses.pdf" }]
  const content =
    "Here it is: [Download PDF](sandbox:/mnt/data/12_english_tenses.pdf)\n\n[Missing](sandbox:/mnt/data/other.pdf)\n\n`[x](sandbox:/mnt/data/12_english_tenses.pdf)`"
  const html = renderToStaticMarkup(
    createElement(AssistantMarkdown, { content, files, onOpenFile: () => {} })
  )
  assert.match(html, /<button[^>]*type="button"[^>]*>.*Download PDF<\/button>/)
  assert.match(html, /<span>Missing<\/span>/)
  assert.match(
    html,
    /<code>\[x\]\(sandbox:\/mnt\/data\/12_english_tenses\.pdf\)<\/code>/
  )
  assert.doesNotMatch(html, /href="sandbox:|lumora-file-/)
  // Without a download handler (for example a group reply) the link stays text.
  assert.match(
    renderToStaticMarkup(createElement(AssistantMarkdown, { content, files })),
    /<span>Download PDF<\/span>/
  )
})

test("fenced code shows the language and Copy; Mermaid adds Show diagram; inline code stays plain", () => {
  const python = render("```python\nprint('hi')\n```")
  assert.match(python, /data-code-block="python"/)
  assert.match(python, />python</)
  assert.match(python, /chat\.code\.copy/)
  assert.match(python, /<code[^>]*>print\(&#x27;hi&#x27;\)<\/code>/)
  assert.doesNotMatch(python, /chat\.code\.showDiagram/)

  assert.match(render("```csharp\nvar x = 1;\n```"), />c#</)
  assert.match(render("```\nplain\n```"), />text</)
  const mermaid = render("```mermaid\ngraph TD\n  A-->B\n```")
  assert.match(mermaid, /chat\.code\.showDiagram/)
  assert.match(mermaid, /aria-pressed="false"/)
  assert.match(mermaid, /A--&gt;B/)

  const inline = render("Run `npm test` now.")
  assert.match(inline, /<code>npm test<\/code>/)
  assert.doesNotMatch(inline, /data-code-block/)
  // Code is escaped, never rendered as HTML.
  assert.doesNotMatch(
    render("```html\n<script>alert(1)</script>\n```"),
    /<script>/
  )
})

test("code language helpers: labels, class names and Shiki output with dark colours", async () => {
  const { codeLanguageLabel, codeLanguageFromClassName, highlightCode } =
    await import(highlightModule)
  assert.equal(codeLanguageLabel(null), "text")
  assert.equal(codeLanguageLabel("TypeScript"), "typescript")
  assert.equal(codeLanguageLabel("cs"), "c#")
  assert.equal(codeLanguageFromClassName("language-c#"), "c#")
  assert.equal(codeLanguageFromClassName("hljs language-python"), "python")
  assert.equal(codeLanguageFromClassName(undefined), null)

  const html = await highlightCode("const a = 1;", "ts")
  assert.match(html, /class="shiki/)
  assert.match(html, /--shiki-dark/)
  assert.match(await highlightCode("<b>x</b>", "text"), /&#x3C;b>|&lt;b&gt;/)
  assert.equal(await highlightCode("x", "not-a-language"), null)
})

test("web pages the answer cites are listed as new-tab links, and only http(s) addresses", () => {
  const web = [
    {
      marker: "S1",
      fileName: "Bike prices",
      quote: "",
      kind: "Web",
      url: "https://example.com/a",
    },
    {
      marker: "S2",
      fileName: "Bad",
      quote: "",
      kind: "Web",
      url: "javascript:alert(1)",
    },
  ]
  const html = renderToStaticMarkup(
    createElement(AssistantMarkdown, {
      content: "Prices rose ([example.com](https://example.com/a)).",
      citations: web,
      consultedLabel: "Sources consulted",
      webSourcesLabel: "Web sources",
    })
  )
  assert.match(html, /aria-label="Web sources"/)
  assert.match(
    html,
    /href="https:\/\/example.com\/a"[^>]*rel="noopener noreferrer"[^>]*target="_blank"|rel="noopener noreferrer"[^>]*target="_blank"[^>]*href="https:\/\/example.com\/a"/
  )
  assert.match(html, />Bike prices</)
  assert.doesNotMatch(html, /javascript:|>Bad</)
  // Web pages are not listed again as consulted sources.
  assert.doesNotMatch(html, /Sources consulted/)
  assert.doesNotMatch(
    renderToStaticMarkup(
      createElement(AssistantMarkdown, { content: "x", citations: web })
    ),
    /Web sources/
  )
})

test("a delivered image shows where the answer places it; an unavailable one stays as its description, never a broken picture", () => {
  const files = [{ id: "att-9", fileName: "bike_chart.png" }]
  const content =
    "![Rentals chart](sandbox:/mnt/data/bike_chart.png)\n\n![Lost chart](sandbox:/mnt/data/lost.png)\n\n![Logo](https://example.test/logo.png)"
  const shown = []
  const html = renderToStaticMarkup(
    createElement(AssistantMarkdown, {
      content,
      files,
      renderImage: (id, alt) => {
        shown.push([id, alt])
        return createElement("span", { "data-image": id }, alt)
      },
    })
  )
  assert.deepEqual(shown, [["att-9", "Rentals chart"]])
  assert.match(html, /<span data-image="att-9">Rentals chart<\/span>/)
  assert.match(html, /<span>Lost chart<\/span>/)
  assert.match(
    html,
    /<img alt="Logo" src="https:\/\/example.test\/logo.png"\/>/
  )
  assert.doesNotMatch(html, /sandbox:|lumora-file-/)
  // While the reply streams, or where files are not offered, only the description shows.
  const plain = render("![Rentals chart](sandbox:/mnt/data/bike_chart.png)")
  assert.match(plain, /<span>Rentals chart<\/span>/)
  assert.doesNotMatch(plain, /<img/)
})

test("reply files: earlier files stay linkable and text images are known", async () => {
  const { embeddedImageNames, filesByMessage } = await import(fileLinksModule)
  assert.deepEqual(
    embeddedImageNames(
      "![a](sandbox:/mnt/data/A.PNG) [b](sandbox:/mnt/data/b.png) `![c](sandbox:/mnt/data/c.png)`"
    ),
    ["a.png"]
  )
  const chart = { id: "2", fileName: "chart.png", contentType: "image/png" }
  const sheet = { id: "3", fileName: "data.csv", contentType: "text/csv" }
  const known = filesByMessage([
    { id: "q" },
    { id: "a", attachments: [chart] },
    { id: "b" },
    { id: "c", attachments: [sheet] },
  ])
  assert.equal(known.get("q"), undefined)
  assert.deepEqual(known.get("b"), [chart])
  assert.deepEqual(known.get("c"), [chart, sheet])
})
