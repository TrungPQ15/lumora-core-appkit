"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  ChevronRight,
  Expand,
  RotateCcw,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react"
import type cytoscape from "cytoscape"
import type {
  Core,
  ElementDefinition,
  LayoutOptions,
  StylesheetJson,
} from "cytoscape"
import {
  Button,
  Input,
  ToggleGroup,
  ToggleGroupItem,
} from "@trungpq15/lumora-core-web/components/controls"
import type { OntologyDefinitions } from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import {
  datasourceLabel,
  layoutModel,
  objectTypeViews,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyModelView"
import {
  cardImage,
  CARD_SIZE,
  COMPACT_SIZE,
  COMPACT_ZOOM,
  readCanvasTheme,
  type CanvasTheme,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyCanvasCards"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { ObjectTypeDetails } from "./ontologyModelSections"

// Semantic chart tokens, so the legend and the cards follow the theme.
const paletteTokens = [
  "--chart-1",
  "--chart-2",
  "--chart-3",
  "--chart-4",
  "--chart-5",
]

type ColourBy = "group" | "datasource" | "status"

const colourByLabel: Readonly<Record<ColourBy, MessageKey>> = {
  group: "ontology.model.group",
  datasource: "ontology.model.datasource",
  status: "ontology.model.status",
}

// fcose: a force-directed layout that keeps linked types close and spreads the rest out evenly. It
// starts from the deterministic seed layout, so a model keeps its shape between visits and "Reset
// layout" brings it back.
const layoutOptions = {
  name: "fcose",
  quality: "proof",
  randomize: false,
  animate: false,
  fit: true,
  padding: 48,
  nodeSeparation: 110,
  idealEdgeLength: () => 190,
  nodeRepulsion: () => 12000,
  edgeElasticity: () => 0.4,
  numIter: 2500,
  packComponents: true,
} as const

let cytoscapeLoader: Promise<typeof cytoscape> | null = null

/** Loads Cytoscape and the fcose layout once, in the browser only. */
function loadCytoscape() {
  cytoscapeLoader ??= Promise.all([
    import("cytoscape"),
    import("cytoscape-fcose"),
  ]).then(([cytoscape, fcose]) => {
    cytoscape.default.use(fcose.default)
    return cytoscape.default
  })
  return cytoscapeLoader
}

/**
 * The model canvas: every object type as a card and every link type as a labelled arrow. Drag the
 * background to move, drag a card to place it, scroll to zoom; far out the cards shrink to their names.
 * Clicking a type opens its details beside the drawing; the list below offers the same by keyboard.
 */
export function OntologyModelCanvas({
  definitions,
}: Readonly<{ definitions: OntologyDefinitions }>) {
  const { t } = useLocale()
  const views = useMemo(() => objectTypeViews(definitions), [definitions])
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<string | null>(null)
  const [colourBy, setColourBy] = useState<ColourBy>("group")
  const [listOpen, setListOpen] = useState(false)
  // Bumped when the graph is ready and when the theme changes, so the cards are drawn again.
  const [themeVersion, setThemeVersion] = useState(0)
  // Far out, the cards shrink to their names.
  const [compact, setCompact] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const graph = useRef<Core | null>(null)
  const theme = useRef<CanvasTheme | null>(null)
  const seedPositions = useRef(new Map<string, { x: number; y: number }>())

  const keyOf = useMemo(() => {
    const keys = new Map(
      views.map((view) => [
        view.type.apiName,
        colourBy === "group"
          ? view.group || "—"
          : colourBy === "status"
            ? view.status
            : datasourceLabel(view.datasource)
              ? t("ontology.model.bound")
              : t("ontology.model.noDatasource"),
      ])
    )
    return (apiName: string) => keys.get(apiName) ?? "—"
  }, [views, colourBy, t])
  const legend = useMemo(() => {
    const counts = new Map<string, number>()
    for (const view of views)
      counts.set(
        keyOf(view.type.apiName),
        (counts.get(keyOf(view.type.apiName)) ?? 0) + 1
      )
    return [...counts.entries()].sort((a, b) => b[1] - a[1])
  }, [views, keyOf])
  const colourIndex = useMemo(
    () =>
      new Map(
        legend.map(([key], index) => [key, index % paletteTokens.length])
      ),
    [legend]
  )
  const unbound = views.filter((view) => !view.datasource).length

  // Build the graph once per model; theme and colour changes only restyle it.
  useEffect(() => {
    const element = container.current
    if (!element || views.length === 0) return
    let disposed = false
    let cy: Core | null = null
    void loadCytoscape().then((cytoscape) => {
      if (disposed) return
      const seed = new Map(
        layoutModel(
          views.map((view) => view.type.apiName),
          definitions.linkTypes.map(
            (link) => [link.target.objectType, link.source.objectType] as const
          ),
          1600,
          1000,
          { width: CARD_SIZE.width + 40, height: CARD_SIZE.height + 40 }
        ).map((node) => [node.id, { x: node.x, y: node.y }])
      )
      seedPositions.current = seed
      const elements: ElementDefinition[] = [
        ...views.map((view) => ({
          group: "nodes" as const,
          data: { id: view.type.apiName },
          position: seed.get(view.type.apiName),
        })),
        ...definitions.linkTypes
          .filter(
            (link) =>
              views.some(
                (view) => view.type.apiName === link.target.objectType
              ) &&
              views.some((view) => view.type.apiName === link.source.objectType)
          )
          .map((link) => ({
            group: "edges" as const,
            data: {
              id: `link:${link.apiName}`,
              source: link.target.objectType,
              target: link.source.objectType,
              label: link.apiName,
            },
          })),
      ]
      cy = cytoscape({
        container: element,
        elements,
        minZoom: 0.08,
        maxZoom: 3,
        wheelSensitivity: 0.4,
        boxSelectionEnabled: false,
        layout: layoutOptions as unknown as LayoutOptions,
      })
      graph.current = cy
      cy.on("tap", "node", (event) => setSelected(event.target.id()))
      cy.on("tap", (event) => {
        if (event.target === cy) setSelected(null)
      })
      cy.on("zoom", () => setCompact(cy!.zoom() < COMPACT_ZOOM))
      setCompact(cy.zoom() < COMPACT_ZOOM)
      setThemeVersion((value) => value + 1)
    })
    return () => {
      disposed = true
      cy?.destroy()
      graph.current = null
    }
  }, [views, definitions.linkTypes])

  // Follow the theme (light/dark or a custom palette) by re-reading the tokens.
  useEffect(() => {
    const observer = new MutationObserver(() => {
      theme.current = null
      setThemeVersion((value) => value + 1)
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    })
    return () => observer.disconnect()
  }, [])

  // Style: cards (compact far out), arrows with labels, and the search/selection highlight.
  useEffect(() => {
    const cy = graph.current
    if (!cy) return
    theme.current ??= readCanvasTheme(paletteTokens)
    const colours = theme.current
    const query = search.trim().toLowerCase()
    const neighbours = selected
      ? new Set(
          cy
            .getElementById(selected)
            .closedNeighborhood("node")
            .map((node) => node.id())
        )
      : null
    cy.batch(() => {
      for (const view of views) {
        const node = cy.getElementById(view.type.apiName)
        if (node.empty()) continue
        const size = compact ? COMPACT_SIZE : CARD_SIZE
        node.data({
          width: size.width,
          height: size.height,
          image: cardImage(
            {
              title: view.type.displayName,
              datasource:
                datasourceLabel(view.datasource) ??
                t("ontology.model.noDatasource"),
              bound: Boolean(view.datasource),
              properties: view.properties.length,
              links: view.links.length,
              colour:
                colours.palette[colourIndex.get(keyOf(view.type.apiName)) ?? 0],
              compact,
            },
            colours
          ),
        })
        const matches =
          !query ||
          view.type.displayName.toLowerCase().includes(query) ||
          view.type.apiName.toLowerCase().includes(query)
        node.toggleClass(
          "faded",
          neighbours ? !neighbours.has(view.type.apiName) : !matches
        )
      }
      cy.edges().forEach((edge) => {
        const faded = neighbours
          ? !(
              edge.source().id() === selected || edge.target().id() === selected
            )
          : Boolean(query) &&
            (edge.source().hasClass("faded") || edge.target().hasClass("faded"))
        edge.toggleClass("faded", faded)
      })
    })
    cy.style(canvasStyle(colours))
  }, [themeVersion, compact, views, search, selected, colourIndex, keyOf, t])

  // Keep the drawing sized to its frame.
  useEffect(() => {
    const element = container.current
    if (!element || typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(() => graph.current?.resize())
    observer.observe(element)
    return () => observer.disconnect()
  }, [views.length])

  if (views.length === 0)
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        {t("ontology.model.noModel")}
      </p>
    )

  const zoomBy = (factor: number) => {
    const cy = graph.current
    if (!cy) return
    cy.zoom({
      level: cy.zoom() * factor,
      renderedPosition: { x: cy.width() / 2, y: cy.height() / 2 },
    })
  }
  const focusType = (apiName: string) => {
    setSelected(apiName)
    const node = graph.current?.getElementById(apiName)
    if (node && !node.empty())
      graph.current?.animate(
        { center: { eles: node }, zoom: Math.max(graph.current.zoom(), 0.9) },
        { duration: 300 }
      )
  }
  // Back to the first arrangement: the seed positions laid out again, nothing searched or selected.
  const resetLayout = () => {
    const cy = graph.current
    setSearch("")
    setSelected(null)
    if (!cy) return
    cy.nodes().forEach((node) => {
      const position = seedPositions.current.get(node.id())
      if (position) node.position(position)
    })
    cy.layout(layoutOptions as unknown as LayoutOptions).run()
  }
  const sameForAll = legend.length === 1 && views.length > 1

  return (
    <div className="space-y-3">
      <div className="relative h-[640px] overflow-hidden rounded-lg border border-border bg-card">
        {/* A dotted ground, as a hint that the drawing can be moved. Cytoscape makes its container
            position: relative, so the container fills a positioned wrapper. */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(var(--border) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <div
            aria-label={fillMessage(t("ontology.model.canvasLabel"), {
              types: views.length,
              links: definitions.linkTypes.length,
            })}
            className="h-full w-full"
            data-model-canvas=""
            data-types={views.length}
            ref={container}
            role="img"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="pointer-events-auto relative w-64 max-w-full">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label={t("ontology.model.searchTypes")}
              className="bg-card pl-8"
              onChange={(event) => {
                setSearch(event.target.value)
                setSelected(null)
              }}
              placeholder={t("ontology.model.searchTypes")}
              value={search}
            />
          </div>
          <div
            className={`pointer-events-auto flex items-center gap-1 ${selected ? "mr-[21rem]" : ""}`}
          >
            <Button
              aria-label={t("ontology.model.fit")}
              className="bg-card"
              onClick={() =>
                graph.current?.animate(
                  { fit: { eles: graph.current.elements(), padding: 48 } },
                  { duration: 250 }
                )
              }
              size="icon-sm"
              title={t("ontology.model.fit")}
              type="button"
              variant="outline"
            >
              <Expand aria-hidden="true" />
            </Button>
            <Button
              aria-label={t("ontology.model.reset")}
              className="bg-card"
              onClick={resetLayout}
              size="icon-sm"
              title={t("ontology.model.reset")}
              type="button"
              variant="outline"
            >
              <RotateCcw aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div className="absolute bottom-3 left-3 flex flex-col gap-1">
          <Button
            aria-label={t("ontology.model.zoomIn")}
            className="bg-card"
            onClick={() => zoomBy(1.25)}
            size="icon-sm"
            type="button"
            variant="outline"
          >
            <ZoomIn aria-hidden="true" />
          </Button>
          <Button
            aria-label={t("ontology.model.zoomOut")}
            className="bg-card"
            onClick={() => zoomBy(0.8)}
            size="icon-sm"
            type="button"
            variant="outline"
          >
            <ZoomOut aria-hidden="true" />
          </Button>
        </div>
        <div
          className={`absolute bottom-3 w-64 rounded-md border border-border bg-card p-3 text-xs shadow-sm ${selected ? "right-[21.5rem]" : "right-3"}`}
        >
          <p className="mb-2 font-semibold text-muted-foreground">
            {t("ontology.model.colourBy")}
          </p>
          <ToggleGroup
            aria-label={t("ontology.model.colourBy")}
            className="mb-2"
            onValueChange={(value) => {
              const next = value[0] as ColourBy | undefined
              if (next) setColourBy(next)
            }}
            size="sm"
            value={[colourBy]}
          >
            <ToggleGroupItem value="group">
              {t("ontology.model.group")}
            </ToggleGroupItem>
            <ToggleGroupItem value="datasource">
              {t("ontology.model.datasource")}
            </ToggleGroupItem>
            <ToggleGroupItem value="status">
              {t("ontology.model.status")}
            </ToggleGroupItem>
          </ToggleGroup>
          <ul className="space-y-1">
            {legend.map(([key, count], index) => (
              <li className="flex items-center justify-between gap-2" key={key}>
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-2.5 shrink-0 rounded-sm"
                    style={{
                      background: `var(${paletteTokens[index % paletteTokens.length]})`,
                    }}
                  />
                  <span className="truncate">{key}</span>
                </span>
                <span className="tabular-nums">{count}</span>
              </li>
            ))}
          </ul>
          {sameForAll ? (
            <p className="mt-2 text-muted-foreground">
              {fillMessage(t("ontology.model.sameForAll"), {
                by: t(colourByLabel[colourBy]).toLowerCase(),
              })}
            </p>
          ) : null}
          {unbound ? (
            <p className="mt-2 text-warning">
              {fillMessage(t("ontology.model.unboundCount"), {
                count: unbound,
              })}
            </p>
          ) : null}
        </div>
        {selected ? (
          <aside
            aria-label={t("ontology.model.details")}
            className="absolute inset-y-0 right-0 w-80 overflow-y-auto border-l border-border bg-card"
          >
            <div className="sticky top-0 flex justify-end bg-card p-2">
              <Button
                aria-label={t("ontology.model.closeDetails")}
                onClick={() => setSelected(null)}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <X aria-hidden="true" />
              </Button>
            </div>
            <ObjectTypeDetails
              apiName={selected}
              definitions={definitions}
              onOpenType={focusType}
            />
          </aside>
        ) : null}
      </div>
      <section className="rounded-lg border border-border bg-card">
        <Button
          aria-expanded={listOpen}
          className="w-full justify-start gap-2 rounded-lg px-3 py-2 text-sm font-medium"
          onClick={() => setListOpen((value) => !value)}
          type="button"
          variant="ghost"
        >
          <ChevronRight
            aria-hidden="true"
            className={`size-4 transition-transform ${listOpen ? "rotate-90" : ""}`}
          />
          {fillMessage(t("ontology.model.typesAndLinks"), {
            count: views.length,
          })}
        </Button>
        {listOpen ? (
          <ul
            className="max-h-80 divide-y divide-border overflow-y-auto px-3 pb-2"
            data-model-type-list=""
          >
            {[...views]
              .sort((a, b) =>
                a.type.displayName.localeCompare(b.type.displayName)
              )
              .map((view) => (
                <li key={view.type.apiName}>
                  <Button
                    className="h-auto w-full flex-col items-start gap-0.5 px-1 py-2 text-left"
                    onClick={() => focusType(view.type.apiName)}
                    type="button"
                    variant="ghost"
                  >
                    <span className="text-sm font-medium">
                      {view.type.displayName}
                    </span>
                    <span
                      className={`text-xs ${view.datasource ? "text-muted-foreground" : "text-warning"}`}
                    >
                      {fillMessage(t("ontology.model.typeSummary"), {
                        properties: view.properties.length,
                        links: view.links.length,
                        datasource:
                          datasourceLabel(view.datasource) ??
                          t("ontology.model.noDatasource"),
                      })}
                    </span>
                  </Button>
                </li>
              ))}
          </ul>
        ) : null}
      </section>
    </div>
  )
}

function canvasStyle(colours: CanvasTheme): StylesheetJson {
  return [
    {
      selector: "node",
      style: {
        shape: "round-rectangle",
        width: "data(width)",
        height: "data(height)",
        "background-opacity": 0,
        "background-image": "data(image)",
        "background-width": "100%",
        "background-height": "100%",
        "background-clip": "none",
        "border-width": 0,
        "overlay-opacity": 0,
      },
    },
    {
      selector: "node:selected",
      style: {
        "border-width": 2.5,
        "border-color": colours.primary,
        "border-opacity": 1,
      },
    },
    {
      selector: "node:active",
      style: { "overlay-opacity": 0.06, "overlay-color": colours.foreground },
    },
    {
      selector: "edge",
      style: {
        width: 1.3,
        "curve-style": "bezier",
        "line-color": colours.edge,
        "line-opacity": 0.55,
        "target-arrow-color": colours.edge,
        "target-arrow-shape": "triangle",
        "arrow-scale": 0.9,
        label: "data(label)",
        "font-family": "ui-monospace, SFMono-Regular, Menlo, monospace",
        "font-size": 11,
        color: colours.muted,
        "text-background-color": colours.card,
        "text-background-opacity": 1,
        "text-background-padding": "3px",
        "text-background-shape": "roundrectangle",
        "text-border-width": 1,
        "text-border-color": colours.border,
        "text-border-opacity": 1,
        "min-zoomed-font-size": 7,
        "loop-direction": "-45deg",
        "loop-sweep": "-60deg",
      },
    },
    { selector: ".faded", style: { opacity: 0.14 } },
  ]
}
