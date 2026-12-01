/** Card sizes on the model canvas (in graph units; Cytoscape scales them with the zoom). */
export const CARD_SIZE = { width: 228, height: 88 } as const
export const COMPACT_SIZE = { width: 168, height: 38 } as const
/** Below this zoom the cards show only their names. */
export const COMPACT_ZOOM = 0.55

/** Theme colours resolved to rgb(), because the canvas and its SVG cards cannot read CSS variables. */
export type CanvasTheme = Readonly<{
  card: string
  border: string
  edge: string
  foreground: string
  muted: string
  warning: string
  primary: string
  palette: readonly string[]
}>

export type CardContent = Readonly<{
  title: string
  datasource: string
  bound: boolean
  properties: number
  links: number
  colour: string
  compact: boolean
}>

const sans =
  "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
const mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"

function escapeXml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ]!
  )
}

function clip(value: string, length: number): string {
  return value.length > length ? `${value.slice(0, length - 1)}…` : value
}

/**
 * One object type as an SVG card (a data URI for the node's background image): its colour, name,
 * datasource (dashed and in the warning colour when there is none), and property and link counts.
 */
export function cardImage(content: CardContent, theme: CanvasTheme): string {
  const { width, height } = content.compact ? COMPACT_SIZE : CARD_SIZE
  const stroke = content.bound ? theme.border : theme.warning
  const dash = content.bound ? "" : ` stroke-dasharray="5 4"`
  const frame = `<rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="8" fill="${theme.card}" stroke="${stroke}" stroke-width="1.5"${dash}/>`
  const swatch = `<rect x="12" y="${content.compact ? 14 : 14}" width="10" height="10" rx="2" fill="${content.colour}"/>`
  const title = `<text x="30" y="${content.compact ? 23.5 : 23.5}" font-family="${sans}" font-size="13" font-weight="600" fill="${theme.foreground}">${escapeXml(clip(content.title, content.compact ? 18 : 25))}</text>`
  let body = ""
  if (!content.compact) {
    const subtitleColour = content.bound ? theme.muted : theme.warning
    // Two small glyphs: a list (properties) and a chain link (links).
    const list = `<g stroke="${theme.muted}" stroke-width="1.4" stroke-linecap="round"><line x1="13" y1="66" x2="21" y2="66"/><line x1="13" y1="70" x2="21" y2="70"/><line x1="13" y1="74" x2="21" y2="74"/></g>`
    const chain = `<g fill="none" stroke="${theme.muted}" stroke-width="1.4"><rect x="62" y="65" width="7" height="5" rx="2.5" transform="rotate(-40 65.5 67.5)"/><rect x="66" y="69" width="7" height="5" rx="2.5" transform="rotate(-40 69.5 71.5)"/></g>`
    body =
      `<line x1="1" y1="36" x2="${width - 1}" y2="36" stroke="${theme.border}" stroke-width="1"/>` +
      `<text x="12" y="54" font-family="${mono}" font-size="11.5" fill="${subtitleColour}">${escapeXml(clip(content.datasource, 30))}</text>` +
      list +
      `<text x="26" y="74.5" font-family="${sans}" font-size="12" fill="${theme.muted}">${content.properties}</text>` +
      chain +
      `<text x="78" y="74.5" font-family="${sans}" font-size="12" fill="${theme.muted}">${content.links}</text>`
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${frame}${swatch}${title}${body}</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

/** Resolves a CSS colour (any syntax the browser knows, such as oklch) to rgb()/rgba(). */
function resolveColour(
  context: CanvasRenderingContext2D,
  value: string,
  fallback: string
): string {
  context.clearRect(0, 0, 1, 1)
  context.fillStyle = fallback
  context.fillStyle = value || fallback
  context.fillRect(0, 0, 1, 1)
  const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data
  return alpha === 255
    ? `rgb(${red}, ${green}, ${blue})`
    : `rgba(${red}, ${green}, ${blue}, ${(alpha / 255).toFixed(3)})`
}

/** Reads the theme tokens of the page (call again when the theme changes). */
export function readCanvasTheme(paletteTokens: readonly string[]): CanvasTheme {
  const canvas = document.createElement("canvas")
  canvas.width = 1
  canvas.height = 1
  const context = canvas.getContext("2d", { willReadFrequently: true })!
  const styles = getComputedStyle(document.documentElement)
  const token = (name: string, fallback: string) =>
    resolveColour(context, styles.getPropertyValue(name).trim(), fallback)
  return {
    card: token("--card", "#ffffff"),
    border: token("--border", "#d4d4d8"),
    edge: token("--muted-foreground", "#71717a"),
    foreground: token("--foreground", "#18181b"),
    muted: token("--muted-foreground", "#71717a"),
    warning: token("--warning", "#c2410c"),
    primary: token("--primary", "#2563eb"),
    palette: paletteTokens.map((name) => token(name, "#2563eb")),
  }
}
