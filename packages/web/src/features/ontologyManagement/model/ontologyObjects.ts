import {
  OntologyBaseType,
  OntologyFilterOperator,
  OntologyLinkCardinality,
  type ObjectQueryRequest,
  type OntologyDefinitions,
  type OntologyObjectType,
  type OntologyRole,
} from "@trungpq15/lumora-ai-sdk"

export const maxSourceFileBytes = 10 * 1024 * 1024
export const sourceFileAccept = ".xlsx,.csv"
export const objectPageSize = 25
export const maxObjectFilters = 10

/**
 * The definitions as a caller with this role on the ontology sees objects: properties a type's security policy restricts from
 * the role are left out, so lists, sorting, filters and details never offer them (the API refuses or removes them).
 */
export function visibleDefinitions(
  definitions: OntologyDefinitions,
  role: OntologyRole | null
): OntologyDefinitions {
  return {
    ...definitions,
    objectTypes: definitions.objectTypes.map((type) => {
      const hidden = new Set(
        (type.security?.restrictedProperties ?? [])
          .filter((group) => !role || !group.visibleTo.includes(role))
          .flatMap((group) => group.properties)
      )
      return hidden.size === 0
        ? type
        : {
            ...type,
            properties: type.properties.filter(
              (property) => !hidden.has(property.apiName)
            ),
          }
    }),
  }
}

/** A property's base type, through its value type when it has one. */
export function propertyBaseType(
  definitions: OntologyDefinitions,
  type: OntologyObjectType,
  property: string
): OntologyBaseType | null {
  const item = type.properties.find(
    (candidate) => candidate.apiName === property
  )
  if (!item) return null
  if (item.baseType) return item.baseType
  return (
    definitions.valueTypes.find(
      (valueType) => valueType.apiName === item.valueType
    )?.baseType ?? null
  )
}

const numeric = new Set<OntologyBaseType>([
  OntologyBaseType.Integer,
  OntologyBaseType.Long,
  OntologyBaseType.Decimal,
])
const ordered = new Set<OntologyBaseType>([
  ...numeric,
  OntologyBaseType.Date,
  OntologyBaseType.Timestamp,
])

/** The operators the object service accepts for a property; mirrors its kind checks. */
export function operatorsFor(
  baseType: OntologyBaseType | null,
  isArray = false
): OntologyFilterOperator[] {
  const operators = [
    OntologyFilterOperator.Equals,
    OntologyFilterOperator.NotEquals,
    OntologyFilterOperator.In,
  ]
  if (baseType && ordered.has(baseType) && !isArray)
    operators.push(
      OntologyFilterOperator.GreaterThan,
      OntologyFilterOperator.GreaterOrEqual,
      OntologyFilterOperator.LessThan,
      OntologyFilterOperator.LessOrEqual
    )
  if (baseType === OntologyBaseType.String || isArray)
    operators.push(OntologyFilterOperator.Contains)
  operators.push(
    OntologyFilterOperator.IsNull,
    OntologyFilterOperator.IsNotNull
  )
  return operators
}

export function operatorTakesValue(operator: OntologyFilterOperator): boolean {
  return (
    operator !== OntologyFilterOperator.IsNull &&
    operator !== OntologyFilterOperator.IsNotNull
  )
}

export type ObjectFilterDraft = Readonly<{
  property: string
  operator: OntologyFilterOperator
  value: string
}>
export type ObjectSortDraft = Readonly<{
  property: string
  descending: boolean
}>
type FilterValue = string | number | boolean | Array<string | number | boolean>

function scalar(
  baseType: OntologyBaseType | null,
  text: string
): string | number | boolean | null {
  const value = text.trim()
  if (!value) return null
  if (baseType && numeric.has(baseType)) {
    const number = Number(value)
    return Number.isFinite(number) ? number : null
  }
  if (baseType === OntologyBaseType.Boolean)
    return value === "true" ? true : value === "false" ? false : null
  return value
}

/** Turns typed text into the request value, or null when the text does not fit the property's type. */
export function filterValue(
  baseType: OntologyBaseType | null,
  operator: OntologyFilterOperator,
  text: string
): FilterValue | null {
  if (operator !== OntologyFilterOperator.In) return scalar(baseType, text)
  const values = text.split(",").map((part) => scalar(baseType, part))
  return values.length > 0 && values.every((value) => value !== null)
    ? (values as Array<string | number | boolean>)
    : null
}

/** The list request for one page; keyset paging applies only without a sort. */
export function buildObjectRequest(
  definitions: OntologyDefinitions,
  type: OntologyObjectType,
  filters: readonly ObjectFilterDraft[],
  sort: ObjectSortDraft | null,
  after: string | null
): ObjectQueryRequest {
  return {
    objectType: type.apiName,
    filters: filters.map((filter) => ({
      property: filter.property,
      operator: filter.operator,
      ...(operatorTakesValue(filter.operator)
        ? {
            value: filterValue(
              propertyBaseType(definitions, type, filter.property),
              filter.operator,
              filter.value
            ),
          }
        : {}),
    })),
    ...(sort
      ? { orderBy: { property: sort.property, descending: sort.descending } }
      : {}),
    limit: objectPageSize,
    ...(after && !sort ? { after } : {}),
  }
}

export type ObjectLink = Readonly<{
  name: string
  displayName: string
  objectType: string
  many: boolean
}>

/** The links an object can follow, by the side name it sees: links with a foreign key, and many-to-many links with a join type. */
export function followableLinks(
  definitions: OntologyDefinitions,
  objectType: string
): ObjectLink[] {
  const links: ObjectLink[] = []
  for (const link of definitions.linkTypes) {
    const manyToMany = link.cardinality === OntologyLinkCardinality.ManyToMany
    if (manyToMany ? !link.through : !link.foreignKeyProperty) continue
    if (link.source.objectType === objectType)
      links.push({
        name: link.source.apiName,
        displayName: link.source.displayName,
        objectType: link.target.objectType,
        many:
          manyToMany || link.cardinality === OntologyLinkCardinality.OneToMany,
      })
    if (link.target.objectType === objectType)
      links.push({
        name: link.target.apiName,
        displayName: link.target.displayName,
        objectType: link.source.objectType,
        many: manyToMany,
      })
  }
  return links
}

/** A cell's text: arrays joined, objects as JSON, empty for missing values. */
export function formatObjectValue(value: unknown): string {
  if (value === null || value === undefined) return ""
  if (Array.isArray(value)) return value.map(formatObjectValue).join("; ")
  if (typeof value === "object") return JSON.stringify(value)
  return String(value)
}

/** Client-side checks before upload; the server checks the content again. */
export function sourceFileProblem(
  file: Readonly<{ name: string; size: number }>
): "type" | "size" | "empty" | null {
  if (!/\.(xlsx|csv)$/i.test(file.name)) return "type"
  if (file.size === 0) return "empty"
  if (file.size > maxSourceFileBytes) return "size"
  return null
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
