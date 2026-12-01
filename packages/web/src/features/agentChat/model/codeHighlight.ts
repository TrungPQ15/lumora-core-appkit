// Syntax highlighting for code blocks in answers, with Shiki (the VS Code grammars). Shiki and each language load on first
// use, so pages without code download nothing. Output carries light colours inline and dark ones as --shiki-dark.

const aliases: Readonly<Record<string, string>> = {
  "c#": "csharp",
  cs: "csharp",
  "c++": "cpp",
  py: "python",
  js: "javascript",
  ts: "typescript",
  sh: "bash",
  shell: "bash",
  zsh: "bash",
  yml: "yaml",
  md: "markdown",
  text: "text",
  txt: "text",
  plaintext: "text",
}

/** The label shown in a code block's header: the language as the answer names it ("c#" rather than "csharp"). */
export function codeLanguageLabel(language: string | null): string {
  if (!language) return "text"
  const lower = language.toLowerCase()
  return lower === "csharp" || lower === "cs" ? "c#" : lower
}

/** The language from a fenced block's class name (`language-python`), or null. */
export function codeLanguageFromClassName(
  className: string | undefined
): string | null {
  return /(?:^|\s)language-([\w#+.-]+)/.exec(className ?? "")?.[1] ?? null
}

/** Highlighted HTML for the code (escaped by Shiki), or null when the language is unknown to Shiki. */
export async function highlightCode(
  code: string,
  language: string | null
): Promise<string | null> {
  const shiki = await import("shiki")
  const requested = (language ?? "text").toLowerCase()
  const lang = aliases[requested] ?? requested
  if (
    lang !== "text" &&
    !(lang in shiki.bundledLanguages) &&
    !(lang in shiki.bundledLanguagesAlias)
  )
    return null
  return shiki.codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: "light",
  })
}
