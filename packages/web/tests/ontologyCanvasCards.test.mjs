import assert from "node:assert/strict"
import { test } from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

const loader = createSourceLoader()
const { cardImage, CARD_SIZE, COMPACT_SIZE } = await loader.importSource(
  "src/features/ontologyManagement/model/ontologyCanvasCards.ts"
)
const theme = {
  card: "rgb(255, 255, 255)",
  border: "rgb(220, 220, 220)",
  edge: "rgb(110, 110, 110)",
  foreground: "rgb(20, 20, 20)",
  muted: "rgb(110, 110, 110)",
  warning: "rgb(194, 65, 12)",
  primary: "rgb(37, 99, 235)",
  palette: ["rgb(37, 99, 235)"],
}
const svg = (uri) =>
  decodeURIComponent(uri.slice("data:image/svg+xml;utf8,".length))
const content = {
  title: "Station",
  datasource: "rental.station",
  bound: true,
  properties: 6,
  links: 3,
  colour: "rgb(37, 99, 235)",
  compact: false,
}

test("a card shows the name, datasource and counts, sized for the canvas", () => {
  const drawn = svg(cardImage(content, theme))
  assert.match(
    drawn,
    new RegExp(`width="${CARD_SIZE.width}" height="${CARD_SIZE.height}"`)
  )
  assert.match(drawn, />Station</)
  assert.match(drawn, />rental\.station</)
  assert.match(drawn, />6</)
  assert.match(drawn, />3</)
  assert.doesNotMatch(
    drawn,
    /stroke-dasharray/,
    "a bound type has a solid border"
  )
})

test("a type without data is dashed in the warning colour, and names are escaped and clipped", () => {
  const drawn = svg(
    cardImage(
      {
        ...content,
        bound: false,
        datasource: "No datasource",
        title: "A <b>very</b> long object type name & more",
      },
      theme
    )
  )
  assert.match(
    drawn,
    /stroke="rgb\(194, 65, 12\)" stroke-width="1.5" stroke-dasharray/
  )
  assert.match(drawn, /A &lt;b&gt;very&lt;\/b&gt; long objec…/)
  assert.doesNotMatch(drawn, /<b>/)
})

test("far out, a card shows only its name", () => {
  const drawn = svg(cardImage({ ...content, compact: true }, theme))
  assert.match(
    drawn,
    new RegExp(`width="${COMPACT_SIZE.width}" height="${COMPACT_SIZE.height}"`)
  )
  assert.match(drawn, />Station</)
  assert.doesNotMatch(drawn, /rental\.station/)
})
