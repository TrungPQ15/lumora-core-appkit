import {
  OntologyBackingSourceKind,
  OntologyTypeStatus,
  OntologyVisibility,
  type OntologyDatasource,
  type OntologyDefinitions,
  type OntologyLinkType,
  type OntologyObjectType,
  type OntologyProperty,
} from "@trungpq15/lumora-ai-sdk"

/** One object type as the model views show it (Phase 12): its links, datasource and backing columns. */
export type ObjectTypeView = Readonly<{
  type: OntologyObjectType
  group: string
  status: OntologyTypeStatus
  datasource: OntologyDatasource | null
  /** Visible properties (hidden key columns added from the mapping are left out). */
  properties: readonly OntologyProperty[]
  /** Links where this type is either side. */
  links: readonly OntologyLinkType[]
  /** property API name → backing column ("query.column" when it comes from an additional query). */
  columns: ReadonlyMap<string, string>
}>

export function objectTypeViews(
  definitions: OntologyDefinitions
): ObjectTypeView[] {
  const bindings = new Map(
    definitions.datasources.map((binding) => [binding.objectType, binding])
  )
  return [...definitions.objectTypes]
    .sort((a, b) => a.displayName.localeCompare(b.displayName))
    .map((type) => {
      const datasource = bindings.get(type.apiName) ?? null
      const columns = new Map<string, string>()
      for (const mapping of datasource?.mappings ?? []) {
        columns.set(
          mapping.property,
          mapping.sourceName
            ? `${mapping.sourceName}.${mapping.sourceField}`
            : mapping.sourceField
        )
      }
      return {
        type,
        group: type.groups?.[0] ?? "",
        status: type.status ?? OntologyTypeStatus.Experimental,
        datasource,
        properties: type.properties.filter(
          (property) => property.visibility !== OntologyVisibility.Hidden
        ),
        links: definitions.linkTypes.filter(
          (link) =>
            link.source.objectType === type.apiName ||
            link.target.objectType === type.apiName
        ),
        columns,
      }
    })
}

/** The label of where a type's data comes from, or null without a binding. */
export function datasourceLabel(
  datasource: OntologyDatasource | null
): string | null {
  if (!datasource) return null
  switch (datasource.kind) {
    case OntologyBackingSourceKind.Sql:
      return `SQL · ${datasource.source}`
    case OntologyBackingSourceKind.File:
      return datasource.sheet
        ? `${datasource.source} / ${datasource.sheet}`
        : datasource.source
    case OntologyBackingSourceKind.External:
      return `${datasource.source}${datasource.path ? ` / ${datasource.path}` : ""}`
    default:
      return `${datasource.kind} · ${datasource.source}`
  }
}

/** A link as the earlier product lists it: the property name on the pointing type, from that type to the one it points at. */
export function linkView(
  link: OntologyLinkType,
  typeNames: ReadonlyMap<string, string>
) {
  return {
    name: link.target.displayName,
    from: typeNames.get(link.target.objectType) ?? link.target.objectType,
    to: typeNames.get(link.source.objectType) ?? link.source.objectType,
    foreignKey: link.foreignKeyProperty ?? null,
  }
}

/**
 * Tables a query reads (FROM and JOIN targets), without the names of its own common table expressions.
 * A reading aid for lineage, not an SQL parser: quoted identifiers are unquoted, subqueries are skipped.
 */
export function sqlTables(query: string): string[] {
  const ctes = new Set(
    [
      ...query.matchAll(
        /(?:\bWITH\s+(?:RECURSIVE\s+)?|,\s*)([A-Za-z_][\w]*)\s*(?:\([^)]*\))?\s+AS\s*(?:(?:NOT\s+)?MATERIALIZED\s*)?\(/gi
      ),
    ].map((match) => match[1].toLowerCase())
  )
  // Aliases: "table alias", "table AS alias" and "(subquery) alias".
  const aliases = new Set(
    [
      ...query.matchAll(
        /(?:\b(?:FROM|JOIN)\s+[\w."]+|\))\s+(?:AS\s+)?([A-Za-z_]\w*)/gi
      ),
    ]
      .map((match) => match[1].toLowerCase())
      .filter((word) => !sqlKeywords.has(word))
  )
  const tables = new Set<string>()
  for (const match of query.matchAll(
    /\b(?:FROM|JOIN)\s+((?:"[^"]+"|[A-Za-z_][\w$]*)(?:\s*\.\s*(?:"[^"]+"|[A-Za-z_][\w$]*))?)/gi
  )) {
    const name = match[1].replace(/"/g, "").replace(/\s+/g, "")
    const next = query
      .slice((match.index ?? 0) + match[0].length)
      .trimStart()[0]
    // A function call ("unnest(", "CAST("), a column inside EXTRACT(… FROM x) or TRIM(… FROM x), or a keyword is not a table.
    if (next === "(" || next === ")" || sqlKeywords.has(name.toLowerCase()))
      continue
    const [prefix, table] = name.includes(".") ? name.split(".") : [null, name]
    if (
      prefix !== null &&
      (prefix.length <= 2 ||
        ctes.has(prefix.toLowerCase()) ||
        aliases.has(prefix.toLowerCase()))
    )
      continue
    if (
      prefix === null &&
      (ctes.has(table.toLowerCase()) || aliases.has(table.toLowerCase()))
    )
      continue
    tables.add(name)
  }
  return [...tables]
}

const sqlKeywords = new Set([
  "lateral",
  "cast",
  "select",
  "values",
  "on",
  "where",
  "join",
  "left",
  "right",
  "inner",
  "outer",
  "full",
  "cross",
  "group",
  "order",
  "limit",
  "union",
  "and",
  "or",
  "using",
  "natural",
  "with",
  "as",
  "unnest",
  "only",
])

export type CanvasNode = Readonly<{ id: string; x: number; y: number }>

/**
 * A deterministic force layout (no randomness, so the canvas keeps its shape between visits): linked types pull
 * together, every pair pushes apart, and a weak pull keeps the graph centred. Coordinates are node centres.
 */
export function layoutModel(
  ids: readonly string[],
  edges: readonly (readonly [string, string])[],
  width = 1600,
  height = 1000,
  box: Readonly<{ width: number; height: number }> = { width: 190, height: 75 }
): CanvasNode[] {
  const count = ids.length
  if (count === 0) return []
  const index = new Map(ids.map((id, i) => [id, i]))
  const degree = new Array<number>(count).fill(0)
  const pairs = edges
    .map(([a, b]) => [index.get(a), index.get(b)] as const)
    .filter(
      (pair): pair is readonly [number, number] =>
        pair[0] !== undefined && pair[1] !== undefined && pair[0] !== pair[1]
    )
  for (const [a, b] of pairs) {
    degree[a]++
    degree[b]++
  }
  // Start on a spiral ordered by degree: hubs near the centre.
  const order = [...ids.keys()].sort((a, b) => degree[b] - degree[a] || a - b)
  const x = new Array<number>(count),
    y = new Array<number>(count)
  order.forEach((node, rank) => {
    const angle = rank * 2.399963
    const radius = 60 * Math.sqrt(rank)
    x[node] = width / 2 + radius * Math.cos(angle)
    y[node] = height / 2 + radius * Math.sin(angle)
  })
  const area = width * height
  const k = Math.sqrt(area / count) * 0.5
  let temperature = width / 8
  for (let step = 0; step < 300; step++) {
    const dx = new Array<number>(count).fill(0),
      dy = new Array<number>(count).fill(0)
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        let ddx = x[i] - x[j],
          ddy = y[i] - y[j]
        let distance = Math.hypot(ddx, ddy)
        if (distance < 0.01) {
          ddx = 0.01 * (i - j)
          ddy = 0.01
          distance = Math.hypot(ddx, ddy)
        }
        const force = (k * k) / distance
        dx[i] += (ddx / distance) * force
        dy[i] += (ddy / distance) * force
        dx[j] -= (ddx / distance) * force
        dy[j] -= (ddy / distance) * force
      }
    }
    for (const [a, b] of pairs) {
      const ddx = x[a] - x[b],
        ddy = y[a] - y[b]
      const distance = Math.max(Math.hypot(ddx, ddy), 0.01)
      const force = (distance * distance) / k
      dx[a] -= (ddx / distance) * force
      dy[a] -= (ddy / distance) * force
      dx[b] += (ddx / distance) * force
      dy[b] += (ddy / distance) * force
    }
    for (let i = 0; i < count; i++) {
      dx[i] += (width / 2 - x[i]) * 0.02
      dy[i] += (height / 2 - y[i]) * 0.02
      const length = Math.max(Math.hypot(dx[i], dy[i]), 0.01)
      // Stay inside the drawing area (node boxes are about 170 × 60).
      x[i] = Math.min(
        width - 100,
        Math.max(100, x[i] + (dx[i] / length) * Math.min(length, temperature))
      )
      y[i] = Math.min(
        height - 45,
        Math.max(45, y[i] + (dy[i] / length) * Math.min(length, temperature))
      )
    }
    temperature = Math.max(temperature * 0.985, 1)
  }
  // Boxes must not overlap: push overlapping pairs apart along the axis where they overlap least.
  for (let pass = 0; pass < 200; pass++) {
    let moved = false
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const overlapX = box.width - Math.abs(x[i] - x[j]),
          overlapY = box.height - Math.abs(y[i] - y[j])
        if (overlapX <= 0 || overlapY <= 0) continue
        moved = true
        if (overlapX < overlapY) {
          const shift = overlapX / 2 + 1,
            sign = x[i] < x[j] || (x[i] === x[j] && i < j) ? -1 : 1
          x[i] += sign * shift
          x[j] -= sign * shift
        } else {
          const shift = overlapY / 2 + 1,
            sign = y[i] < y[j] || (y[i] === y[j] && i < j) ? -1 : 1
          y[i] += sign * shift
          y[j] -= sign * shift
        }
      }
    }
    if (!moved) break
  }
  return ids.map((id, i) => ({ id, x: Math.round(x[i]), y: Math.round(y[i]) }))
}
