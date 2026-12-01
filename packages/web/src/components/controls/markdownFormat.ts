/** Text with the selection to restore after a formatting command. */
export type MarkdownEdit = Readonly<{
  value: string
  start: number
  end: number
}>

export type MarkdownCommand =
  | "bold"
  | "italic"
  | "heading"
  | "quote"
  | "code"
  | "link"
  | "bulletList"
  | "numberedList"
  | "taskList"

const inlineMarks: Partial<Record<MarkdownCommand, string>> = {
  bold: "**",
  italic: "_",
  code: "`",
}
const linePrefixes: Partial<Record<MarkdownCommand, string>> = {
  heading: "## ",
  quote: "> ",
  bulletList: "- ",
  taskList: "- [ ] ",
}

/**
 * Applies a toolbar command to the selection: marks around inline text (toggled off when already there), prefixes on
 * every selected line (toggled off when every line has it), a numbered list, a fenced block for multi-line code, and
 * a link whose address is selected afterwards. `placeholder` fills an empty selection.
 */
export function applyMarkdownCommand(
  value: string,
  start: number,
  end: number,
  command: MarkdownCommand,
  placeholder = "text"
): MarkdownEdit {
  const selected = value.slice(start, end)
  if (command === "code" && selected.includes("\n"))
    return wrap(value, start, end, "```\n", "\n```", placeholder)
  const mark = inlineMarks[command]
  if (mark) return toggleWrap(value, start, end, mark, placeholder)
  if (command === "link") {
    const text = selected || placeholder
    const url = "https://"
    const inserted = `[${text}](${url})`
    const urlStart = start + text.length + 3
    return {
      value: value.slice(0, start) + inserted + value.slice(end),
      start: urlStart,
      end: urlStart + url.length,
    }
  }
  if (command === "numberedList")
    return prefixLines(
      value,
      start,
      end,
      (index) => `${index + 1}. `,
      /^\d+\. /
    )
  const prefix = linePrefixes[command]!
  return prefixLines(
    value,
    start,
    end,
    () => prefix,
    new RegExp(`^${escape(prefix)}`)
  )
}

function wrap(
  value: string,
  start: number,
  end: number,
  before: string,
  after: string,
  placeholder: string
): MarkdownEdit {
  const text = value.slice(start, end) || placeholder
  const next = value.slice(0, start) + before + text + after + value.slice(end)
  return {
    value: next,
    start: start + before.length,
    end: start + before.length + text.length,
  }
}

function toggleWrap(
  value: string,
  start: number,
  end: number,
  mark: string,
  placeholder: string
): MarkdownEdit {
  const before = value.slice(start - mark.length, start)
  const after = value.slice(end, end + mark.length)
  if (start !== end && before === mark && after === mark) {
    const next =
      value.slice(0, start - mark.length) +
      value.slice(start, end) +
      value.slice(end + mark.length)
    return { value: next, start: start - mark.length, end: end - mark.length }
  }
  return wrap(value, start, end, mark, mark, placeholder)
}

function prefixLines(
  value: string,
  start: number,
  end: number,
  prefixFor: (index: number) => string,
  existing: RegExp
): MarkdownEdit {
  const lineStart = value.lastIndexOf("\n", start - 1) + 1
  const nextBreak = value.indexOf(
    "\n",
    end > start && value[end - 1] === "\n" ? end - 1 : end
  )
  const lineEnd = nextBreak < 0 ? value.length : nextBreak
  const lines = value.slice(lineStart, lineEnd).split("\n")
  const allPrefixed = lines.every((line) => existing.test(line))
  const changed = lines
    .map((line, index) =>
      allPrefixed
        ? line.replace(existing, "")
        : prefixFor(index) + line.replace(existing, "")
    )
    .join("\n")
  return {
    value: value.slice(0, lineStart) + changed + value.slice(lineEnd),
    start: lineStart,
    end: lineStart + changed.length,
  }
}

function escape(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}
