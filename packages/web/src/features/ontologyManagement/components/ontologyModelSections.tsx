"use client"

import { useMemo, useState, type ReactNode } from "react"
import {
  ChevronDown,
  ChevronRight,
  Link2,
  Search,
  Type,
  Unlink,
} from "lucide-react"
import {
  Badge,
  Button,
  Input,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  OntologyBackingSourceKind,
  OntologyBaseType,
  OntologyTypeStatus,
  type OntologyDefinitions,
  type OntologyProperty,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import {
  datasourceLabel,
  linkView,
  objectTypeViews,
  sqlTables,
  type ObjectTypeView,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyModelView"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const statusLabels: Record<OntologyTypeStatus, MessageKey> = {
  [OntologyTypeStatus.Active]: "ontology.model.statusActive",
  [OntologyTypeStatus.Experimental]: "ontology.model.statusExperimental",
  [OntologyTypeStatus.Deprecated]: "ontology.model.statusDeprecated",
}

function propertyType(property: OntologyProperty): string {
  if (property.valueType) return property.valueType
  const base = property.baseType ?? OntologyBaseType.String
  return `${base.charAt(0).toLowerCase()}${base.slice(1)}${property.isArray ? "[]" : ""}`
}

export function StatusBadge({
  status,
}: Readonly<{ status: OntologyTypeStatus }>) {
  const { t } = useLocale()
  return (
    <Badge
      variant={status === OntologyTypeStatus.Active ? "secondary" : "outline"}
    >
      {t(statusLabels[status])}
    </Badge>
  )
}

/** Section frame: title with a count, an optional search box and actions. */
export function SectionFrame({
  title,
  count,
  search,
  onSearch,
  searchLabel,
  actions,
  children,
}: Readonly<{
  title: string
  count?: number
  search?: string
  onSearch?: (value: string) => void
  searchLabel?: string
  actions?: ReactNode
  children: ReactNode
}>) {
  return (
    <section
      className="space-y-3 rounded-lg border border-border bg-card p-4"
      aria-label={title}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
          {title}
          {count !== undefined ? (
            <Badge variant="secondary">{count}</Badge>
          ) : null}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {onSearch ? (
            <div className="relative w-64 max-w-full">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                aria-label={searchLabel}
                className="pl-8"
                onChange={(event) => onSearch(event.target.value)}
                placeholder={searchLabel}
                value={search ?? ""}
              />
            </div>
          ) : null}
          {actions}
        </div>
      </div>
      {children}
    </section>
  )
}

function EmptyState({
  icon,
  title,
  description,
  action,
}: Readonly<{
  icon: ReactNode
  title: string
  description: string
  action?: ReactNode
}>) {
  return (
    <div className="flex flex-col items-center gap-2 py-10 text-center">
      <span aria-hidden="true" className="text-muted-foreground">
        {icon}
      </span>
      <p className="text-sm font-medium text-foreground">{title}</p>
      <p className="max-w-xl text-sm text-muted-foreground">{description}</p>
      {action}
    </div>
  )
}

const matches = (query: string, ...values: (string | null | undefined)[]) =>
  !query.trim() ||
  values.some((value) =>
    value?.toLowerCase().includes(query.trim().toLowerCase())
  )

export function ObjectTypesSection({
  definitions,
  onOpen,
}: Readonly<{
  definitions: OntologyDefinitions
  onOpen: (apiName: string) => void
}>) {
  const { t, locale } = useLocale()
  // Phase 23: where the rows come from in plain words; the model's own name in the reader's language when it has one.
  const sourceOf = (datasource: Parameters<typeof datasourceLabel>[0]) =>
    datasource?.kind === OntologyBackingSourceKind.Sql
      ? `${t("ontology.pack.source.database")} · ${datasource.source}`
      : datasource?.kind === OntologyBackingSourceKind.System
        ? t("ontology.pack.source.lumora")
        : datasourceLabel(datasource)
  const [search, setSearch] = useState("")
  const views = useMemo(() => objectTypeViews(definitions), [definitions])
  const shown = views.filter((view) =>
    matches(
      search,
      view.type.displayName,
      view.type.apiName,
      view.type.description
    )
  )
  return (
    <SectionFrame
      count={views.length}
      onSearch={setSearch}
      search={search}
      searchLabel={t("ontology.model.searchTypes")}
      title={t("ontology.model.objectTypes")}
    >
      {views.length === 0 ? (
        <EmptyState
          description={t("ontology.model.noModelDescription")}
          icon={<Type className="size-6" />}
          title={t("ontology.model.noModel")}
        />
      ) : (
        <div className="@container overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("ontology.model.name")}</TableHead>
                <TableHead>{t("ontology.model.description")}</TableHead>
                <TableHead className="hidden @4xl:table-cell">
                  {t("ontology.model.datasource")}
                </TableHead>
                <TableHead className="text-right">
                  {t("ontology.model.propertiesShort")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((view) => (
                <TableRow key={view.type.apiName}>
                  <TableCell className="min-w-36">
                    <Button
                      className="h-auto p-0 font-medium text-foreground"
                      onClick={() => onOpen(view.type.apiName)}
                      type="button"
                      variant="link"
                    >
                      {view.type.labels?.[locale] ?? view.type.displayName}
                    </Button>
                    <code className="block font-mono text-[11px] text-muted-foreground">
                      {view.type.apiName}
                    </code>
                  </TableCell>
                  <TableCell className="min-w-32 max-w-xs whitespace-normal">
                    <p
                      className="line-clamp-2 text-xs text-muted-foreground"
                      title={view.type.description ?? undefined}
                    >
                      {view.type.description ?? "—"}
                    </p>
                  </TableCell>
                  <TableCell className="hidden text-xs text-muted-foreground @4xl:table-cell">
                    {sourceOf(view.datasource) ?? "—"}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {
                      view.properties.filter(
                        (property) => property.visibility !== "Hidden"
                      ).length
                    }
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </SectionFrame>
  )
}

export function PropertiesSection({
  definitions,
}: Readonly<{ definitions: OntologyDefinitions }>) {
  const { t } = useLocale()
  const [search, setSearch] = useState("")
  const [open, setOpen] = useState<ReadonlySet<string>>(
    () =>
      new Set(definitions.objectTypes.slice(0, 1).map((type) => type.apiName))
  )
  const views = useMemo(() => objectTypeViews(definitions), [definitions])
  const total = views.reduce((sum, view) => sum + view.properties.length, 0)
  return (
    <SectionFrame
      count={total}
      onSearch={setSearch}
      search={search}
      searchLabel={t("ontology.model.searchProperties")}
      title={t("ontology.model.properties")}
    >
      {views.length === 0 ? (
        <EmptyState
          description={t("ontology.model.noModelDescription")}
          icon={<Type className="size-6" />}
          title={t("ontology.model.noModel")}
        />
      ) : (
        <div className="@container overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("ontology.model.name")}</TableHead>
                <TableHead>{t("ontology.model.type")}</TableHead>
                <TableHead>{t("ontology.model.description")}</TableHead>
                <TableHead className="hidden @4xl:table-cell">
                  {t("ontology.model.unitSource")}
                </TableHead>
                <TableHead>{t("ontology.model.backingColumn")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {views.map((view) => {
                const properties = view.properties.filter((property) =>
                  matches(
                    search,
                    property.displayName,
                    property.apiName,
                    property.description
                  )
                )
                if (search.trim() && properties.length === 0) return null
                const expanded =
                  Boolean(search.trim()) || open.has(view.type.apiName)
                return (
                  <PropertyGroup
                    expanded={expanded}
                    key={view.type.apiName}
                    onToggle={() =>
                      setOpen((current) => {
                        const next = new Set(current)
                        if (next.has(view.type.apiName))
                          next.delete(view.type.apiName)
                        else next.add(view.type.apiName)
                        return next
                      })
                    }
                    properties={properties}
                    view={view}
                  />
                )
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </SectionFrame>
  )
}

function PropertyGroup({
  view,
  properties,
  expanded,
  onToggle,
}: Readonly<{
  view: ObjectTypeView
  properties: readonly OntologyProperty[]
  expanded: boolean
  onToggle: () => void
}>) {
  return (
    <>
      <TableRow className="bg-muted/40">
        <TableCell colSpan={5}>
          <Button
            aria-expanded={expanded}
            className="h-auto gap-2 px-1 font-medium text-foreground"
            onClick={onToggle}
            size="sm"
            type="button"
            variant="ghost"
          >
            {expanded ? (
              <ChevronDown aria-hidden="true" className="size-4" />
            ) : (
              <ChevronRight aria-hidden="true" className="size-4" />
            )}
            {view.type.displayName}
            <Badge variant="secondary">{view.properties.length}</Badge>
          </Button>
        </TableCell>
      </TableRow>
      {expanded
        ? properties.map((property) => (
            <TableRow key={`${view.type.apiName}.${property.apiName}`}>
              <TableCell className="pl-10">
                <span className="text-foreground">{property.displayName}</span>
                {property.labels ? (
                  <span className="block text-[11px] text-muted-foreground">
                    {Object.values(property.labels).join(" · ")}
                  </span>
                ) : null}
              </TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">
                {propertyType(property)}
              </TableCell>
              <TableCell className="min-w-44 max-w-xs whitespace-normal">
                <p
                  className="line-clamp-2 text-xs text-muted-foreground"
                  title={property.description ?? undefined}
                >
                  {property.description ?? "—"}
                </p>
              </TableCell>
              <TableCell className="hidden text-xs text-muted-foreground @4xl:table-cell">
                {[property.unit, property.sourceSystem]
                  .filter(Boolean)
                  .join(" · ") || "—"}
              </TableCell>
              <TableCell>
                {view.columns.get(property.apiName) ? (
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                    {view.columns.get(property.apiName)}
                  </code>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
            </TableRow>
          ))
        : null}
    </>
  )
}

export function LinkTypesSection({
  definitions,
}: Readonly<{ definitions: OntologyDefinitions }>) {
  const { t } = useLocale()
  const [search, setSearch] = useState("")
  const names = useMemo(
    () =>
      new Map(
        definitions.objectTypes.map((type) => [type.apiName, type.displayName])
      ),
    [definitions]
  )
  const groups = useMemo(
    () =>
      new Map(
        definitions.objectTypes.map((type) => [
          type.apiName,
          type.groups?.[0] ?? "",
        ])
      ),
    [definitions]
  )
  const links = definitions.linkTypes
    .map((link) => ({ link, view: linkView(link, names) }))
    .filter(({ view, link }) =>
      matches(search, view.name, view.from, view.to, link.description)
    )
  return (
    <SectionFrame
      count={definitions.linkTypes.length}
      onSearch={setSearch}
      search={search}
      searchLabel={t("ontology.model.searchLinks")}
      title={t("ontology.model.linkTypes")}
    >
      {definitions.linkTypes.length === 0 ? (
        <EmptyState
          description={t("ontology.model.noLinksDescription")}
          icon={<Link2 className="size-6" />}
          title={t("ontology.model.noLinks")}
        />
      ) : (
        <div className="@container overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("ontology.model.name")}</TableHead>
                <TableHead>{t("ontology.model.sourceTarget")}</TableHead>
                <TableHead className="hidden @3xl:table-cell">
                  {t("ontology.model.group")}
                </TableHead>
                <TableHead>{t("ontology.model.keyColumn")}</TableHead>
                <TableHead>{t("ontology.model.description")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {links.map(({ link, view }) => (
                <TableRow key={link.apiName}>
                  <TableCell className="font-medium text-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Link2
                        aria-hidden="true"
                        className="size-3.5 text-muted-foreground"
                      />
                      {view.name}
                    </span>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm">
                    {view.from}{" "}
                    <span aria-hidden="true" className="text-muted-foreground">
                      →
                    </span>
                    <span className="sr-only">
                      {t("ontology.model.pointsTo")}
                    </span>{" "}
                    {view.to}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground @3xl:table-cell">
                    {groups.get(link.target.objectType) || "—"}
                  </TableCell>
                  <TableCell>
                    {view.foreignKey ? (
                      <code className="font-mono text-[11px]">
                        {view.foreignKey}
                      </code>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <Unlink aria-hidden="true" className="size-3" />
                        {t("ontology.model.notFollowable")}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="min-w-28 max-w-xs whitespace-normal">
                    <p
                      className="line-clamp-2 text-xs text-muted-foreground"
                      title={link.description ?? undefined}
                    >
                      {link.description ?? "—"}
                    </p>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </SectionFrame>
  )
}

export function ValueTypesSection({
  definitions,
}: Readonly<{ definitions: OntologyDefinitions }>) {
  const { t } = useLocale()
  const usage = useMemo(() => {
    const counts = new Map<string, number>()
    for (const type of definitions.objectTypes)
      for (const property of type.properties)
        if (property.valueType)
          counts.set(
            property.valueType,
            (counts.get(property.valueType) ?? 0) + 1
          )
    return counts
  }, [definitions])
  return (
    <SectionFrame
      count={definitions.valueTypes.length}
      title={t("ontology.model.valueTypes")}
    >
      {definitions.valueTypes.length === 0 ? (
        <EmptyState
          description={t("ontology.model.noValueTypesDescription")}
          icon={<Type className="size-6" />}
          title={t("ontology.model.noValueTypes")}
        />
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("ontology.model.valueType")}</TableHead>
                <TableHead>{t("ontology.model.constraints")}</TableHead>
                <TableHead className="text-right">
                  {t("ontology.model.usedBy")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {definitions.valueTypes.map((valueType) => (
                <TableRow key={valueType.apiName}>
                  <TableCell>
                    <span className="font-medium text-foreground">
                      {valueType.displayName}
                    </span>
                    <span className="block font-mono text-[11px] text-muted-foreground">
                      {valueType.apiName} · {valueType.baseType}
                    </span>
                  </TableCell>
                  <TableCell className="max-w-xl">
                    {valueType.constraints?.allowedValues?.length ? (
                      <div className="flex flex-wrap gap-1">
                        {valueType.constraints.allowedValues.map((code) => (
                          <Badge key={code} variant="outline">
                            {code}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        {valueType.description ?? "—"}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {usage.get(valueType.apiName) ?? 0}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        {t("ontology.model.valueTypesHint")}
      </p>
    </SectionFrame>
  )
}

export function LineageSection({
  definitions,
  onOpenSettings,
}: Readonly<{ definitions: OntologyDefinitions; onOpenSettings: () => void }>) {
  const { t } = useLocale()
  const [search, setSearch] = useState("")
  const views = useMemo(() => objectTypeViews(definitions), [definitions])
  const bound = views.filter((view) => view.datasource?.sqlSources?.length)
  if (bound.length === 0) {
    return (
      <SectionFrame title={t("ontology.model.lineage")}>
        <EmptyState
          action={
            <Button onClick={onOpenSettings} size="sm" type="button">
              {t("ontology.model.uploadInSettings")}
            </Button>
          }
          description={fillMessage(t("ontology.model.noMappingDescription"), {
            count: views.length,
          })}
          icon={<Unlink className="size-6" />}
          title={t("ontology.model.noMapping")}
        />
      </SectionFrame>
    )
  }
  const shown = bound.filter((view) =>
    matches(
      search,
      view.type.displayName,
      ...(view.datasource?.sqlSources ?? []).flatMap((source) =>
        sqlTables(source.query)
      )
    )
  )
  return (
    <SectionFrame
      count={bound.length}
      onSearch={setSearch}
      search={search}
      searchLabel={t("ontology.model.searchTypes")}
      title={t("ontology.model.lineage")}
    >
      <p className="text-xs text-muted-foreground">
        {fillMessage(t("ontology.model.lineageSummary"), {
          bound: bound.length,
          total: views.length,
        })}
      </p>
      <div className="space-y-3">
        {shown.map((view) => (
          <details
            className="rounded-md border border-border p-3"
            key={view.type.apiName}
          >
            <summary className="cursor-pointer text-sm font-medium text-foreground">
              {view.type.displayName}
              <span className="ml-2 text-xs font-normal text-muted-foreground">
                {(view.datasource?.sqlSources ?? [])
                  .flatMap((source) => sqlTables(source.query))
                  .filter((table, index, all) => all.indexOf(table) === index)
                  .join(", ") || "—"}
              </span>
            </summary>
            <div className="mt-3 space-y-3">
              {(view.datasource?.sqlSources ?? []).map((source, index) => {
                const columns = (view.datasource?.mappings ?? []).filter(
                  (mapping) =>
                    (mapping.sourceName ??
                      view.datasource?.sqlSources?.[0]?.name) === source.name
                )
                const names = new Map(
                  view.type.properties.map((property) => [
                    property.apiName,
                    property.displayName,
                  ])
                )
                return (
                  <div className="space-y-2" key={source.name}>
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">
                        {source.name}
                      </span>
                      {index === 0
                        ? ` · ${t("ontology.model.mainQuery")}`
                        : ` · ${t("ontology.model.extraQuery")}`}
                      {" · "}
                      {t("ontology.model.tables")}:{" "}
                      {sqlTables(source.query).join(", ") || "—"}
                      {" · "}
                      {t("ontology.model.key")}: {source.keyColumns.join(", ")}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {columns.map((mapping) => (
                        <span
                          className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px]"
                          key={mapping.property}
                        >
                          {mapping.sourceField}{" "}
                          <span
                            aria-hidden="true"
                            className="text-muted-foreground"
                          >
                            →
                          </span>{" "}
                          {names.get(mapping.property) ?? mapping.property}
                        </span>
                      ))}
                    </div>
                    <details>
                      <summary className="cursor-pointer text-xs text-muted-foreground">
                        {t("ontology.model.showQuery")}
                      </summary>
                      <pre className="mt-2 max-h-72 overflow-auto rounded bg-muted p-2 font-mono text-[11px] text-foreground">
                        {source.query}
                      </pre>
                    </details>
                  </div>
                )
              })}
            </div>
          </details>
        ))}
      </div>
    </SectionFrame>
  )
}

/** Side panel for one object type: group, datasource, status, properties and links (used by the list and the canvas). */
/**
 * One object type: group, datasource and status, its data properties (the first few, then all) and
 * its object links. `onOpenType` makes the link targets clickable (the model canvas moves to them).
 */
export function ObjectTypeDetails({
  definitions,
  apiName,
  onOpenType,
}: Readonly<{
  definitions: OntologyDefinitions
  apiName: string
  onOpenType?: (apiName: string) => void
}>) {
  const { t } = useLocale()
  const [allProperties, setAllProperties] = useState(false)
  const view = useMemo(
    () =>
      objectTypeViews(definitions).find(
        (item) => item.type.apiName === apiName
      ) ?? null,
    [definitions, apiName]
  )
  const names = useMemo(
    () =>
      new Map(
        definitions.objectTypes.map((type) => [type.apiName, type.displayName])
      ),
    [definitions]
  )
  if (!view) return null
  const shownProperties = allProperties
    ? view.properties
    : view.properties.slice(0, 8)
  return (
    <div className="space-y-5 px-4 pb-6 text-sm">
      <div>
        <h3 className="text-base font-semibold">{view.type.displayName}</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {view.type.description ?? view.type.apiName}
        </p>
      </div>
      <dl className="grid grid-cols-[7rem_1fr] gap-y-1.5">
        <dt className="text-muted-foreground">{t("ontology.model.group")}</dt>
        <dd>{view.group || "—"}</dd>
        <dt className="text-muted-foreground">
          {t("ontology.model.datasource")}
        </dt>
        <dd className={view.datasource ? "" : "font-mono text-xs text-warning"}>
          {datasourceLabel(view.datasource) ?? t("ontology.model.noDatasource")}
        </dd>
        <dt className="text-muted-foreground">{t("ontology.model.status")}</dt>
        <dd>
          <StatusBadge status={view.status} />
        </dd>
        {view.type.labels ? (
          <>
            <dt className="text-muted-foreground">
              {t("ontology.model.otherNames")}
            </dt>
            <dd>
              {Object.entries(view.type.labels)
                .map(([lang, label]) => `${label} (${lang})`)
                .join(" · ")}
            </dd>
          </>
        ) : null}
      </dl>
      <div>
        <h4 className="mb-2 text-xs font-semibold text-muted-foreground">
          {t("ontology.model.properties")} · {view.properties.length}
        </h4>
        <ul className="space-y-1">
          {shownProperties.map((property) => (
            <li
              className="flex items-baseline justify-between gap-3"
              key={property.apiName}
            >
              <span className="truncate">{property.displayName}</span>
              <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                {propertyType(property)}
              </span>
            </li>
          ))}
        </ul>
        {view.properties.length > 8 ? (
          <Button
            className="mt-1 h-auto px-0 text-xs"
            onClick={() => setAllProperties((value) => !value)}
            type="button"
            variant="link"
          >
            {allProperties
              ? t("ontology.model.fewerProperties")
              : fillMessage(t("ontology.model.seeAllProperties"), {
                  count: view.properties.length,
                })}
          </Button>
        ) : null}
      </div>
      <div>
        <h4 className="mb-2 text-xs font-semibold text-muted-foreground">
          {t("ontology.model.links")} · {view.links.length}
        </h4>
        <ul className="space-y-1">
          {view.links.map((link) => {
            const item = linkView(link, names)
            const other =
              link.source.objectType === apiName
                ? link.target.objectType
                : link.source.objectType
            return (
              <li className="flex items-center gap-1.5" key={link.apiName}>
                <Link2
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-muted-foreground"
                />
                {onOpenType ? (
                  <Button
                    className="h-auto min-w-0 justify-start px-0 text-left text-sm font-normal"
                    onClick={() => onOpenType(other)}
                    type="button"
                    variant="link"
                  >
                    {item.name}{" "}
                    <span className="text-muted-foreground">
                      ({item.from} → {item.to})
                    </span>
                  </Button>
                ) : (
                  <span>
                    {item.name}{" "}
                    <span className="text-muted-foreground">
                      ({item.from} → {item.to})
                    </span>
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export function ObjectTypeSheet({
  definitions,
  apiName,
  onClose,
}: Readonly<{
  definitions: OntologyDefinitions
  apiName: string | null
  onClose: () => void
}>) {
  const { t } = useLocale()
  const view = useMemo(
    () =>
      objectTypeViews(definitions).find(
        (item) => item.type.apiName === apiName
      ) ?? null,
    [definitions, apiName]
  )
  return (
    <Sheet
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open={Boolean(view)}
    >
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        {view ? (
          <>
            <SheetHeader>
              <SheetTitle>{view.type.displayName}</SheetTitle>
              <SheetDescription>{t("ontology.model.details")}</SheetDescription>
            </SheetHeader>
            <ObjectTypeDetails
              apiName={view.type.apiName}
              definitions={definitions}
            />
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
