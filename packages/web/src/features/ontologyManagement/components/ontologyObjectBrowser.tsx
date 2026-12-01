"use client"

import { useId, useMemo, useState, type SubmitEvent } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  ChevronLeft,
  ChevronRight,
  Link2,
  Play,
  Plus,
  RefreshCw,
  RotateCw,
  X,
} from "lucide-react"
import {
  Badge,
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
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
  useGetOntologyObjectQuery,
  useListOntologyActionTypesQuery,
  useQueryOntologyObjectsQuery,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import { subjectParameter } from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyActions"
import { actionResultMessage, OntologyActionForm } from "./ontologyActionForm"
import {
  OntologyFilterOperator,
  type ActionType,
  type OntologyDefinitions,
  type OntologyObjectType,
  type OntologyRole,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import {
  buildObjectRequest,
  filterValue,
  followableLinks,
  formatObjectValue,
  maxObjectFilters,
  operatorTakesValue,
  operatorsFor,
  propertyBaseType,
  visibleDefinitions,
  type ObjectFilterDraft,
  type ObjectLink,
  type ObjectSortDraft,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyObjects"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const shownColumns = 5
const defaultSort = "__key__"

type ObjectRef = Readonly<{ objectType: string; key: string }>

/** Browses a pack's objects with its latest published version: filter, sort, page, and open an object with its links. */
export function OntologyObjectBrowser({
  packId,
  definitions: published,
  role,
  versionNumber,
  initialObject,
}: Readonly<{
  packId: string
  definitions: OntologyDefinitions
  /** The caller's role on the ontology: properties the published policies restrict from it are not offered. */
  role: OntologyRole | null
  versionNumber: number
  initialObject?: ObjectRef | null
}>) {
  const { t, locale } = useLocale()
  // Names in the reader's language when the model has them (Phase 12 labels), and no hidden key columns.
  const definitions = useMemo(() => {
    const visible = visibleDefinitions(published, role)
    return {
      ...visible,
      objectTypes: visible.objectTypes.map((type) => ({
        ...type,
        displayName: type.labels?.[locale] ?? type.displayName,
        properties: type.properties.map((property) => ({
          ...property,
          displayName: property.labels?.[locale] ?? property.displayName,
        })),
      })),
    }
  }, [published, role, locale])
  const types = definitions.objectTypes
  const [typeName, setTypeName] = useState(() =>
    types.some((type) => type.apiName === initialObject?.objectType)
      ? initialObject!.objectType
      : (types[0]?.apiName ?? "")
  )
  const [opened, setOpened] = useState<ObjectRef | null>(initialObject ?? null)
  const type = types.find((item) => item.apiName === typeName)

  if (!type)
    return (
      <p className="py-4 text-sm text-muted-foreground">
        {t("ontology.objects.noTypes")}
      </p>
    )
  return (
    <section aria-labelledby="ontology-objects-heading" className="space-y-3">
      <div className="space-y-1">
        <h2
          className="text-sm font-semibold text-foreground"
          id="ontology-objects-heading"
        >
          {t("ontology.objects.title")}
        </h2>
        <p className="text-xs text-muted-foreground">
          {fillMessage(t("ontology.objects.hint"), { number: versionNumber })}
        </p>
      </div>
      <div className="flex max-w-xs flex-col gap-1.5">
        <Label htmlFor="ontology-object-type">
          {t("ontology.field.objectType")}
        </Label>
        <Select
          onValueChange={(value) => {
            if (value) setTypeName(value)
          }}
          value={typeName}
        >
          <SelectTrigger id="ontology-object-type">
            <SelectValue>{type.displayName}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {types.map((item) => (
              <SelectItem key={item.apiName} value={item.apiName}>
                {item.displayName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {/* A new type starts with fresh filters, sort and paging. */}
      <ObjectList
        definitions={definitions}
        key={type.apiName}
        onOpen={(key) => setOpened({ objectType: type.apiName, key })}
        packId={packId}
        type={type}
      />
      <ObjectDetail
        definitions={definitions}
        onClose={() => setOpened(null)}
        onOpen={setOpened}
        opened={opened}
        packId={packId}
      />
    </section>
  )
}

function ObjectList({
  packId,
  definitions,
  type,
  onOpen,
}: Readonly<{
  packId: string
  definitions: OntologyDefinitions
  type: OntologyObjectType
  onOpen: (key: string) => void
}>) {
  const { t } = useLocale()
  const [filters, setFilters] = useState<ObjectFilterDraft[]>([])
  const [sort, setSort] = useState<ObjectSortDraft | null>(null)
  const [pages, setPages] = useState<string[]>([])
  const after = pages.at(-1) ?? null
  const query = useQueryOntologyObjectsQuery({
    packId,
    request: buildObjectRequest(definitions, type, filters, sort, after),
  })
  const columns = type.properties
    .filter(
      (property) =>
        property.apiName !== type.primaryKeyProperty &&
        property.apiName !== type.titleProperty &&
        property.visibility !== "Hidden"
    )
    .slice(0, shownColumns)
  // The title opens the object; the key gets its own column only when there is no separate title.
  const titled = Boolean(
    type.titleProperty && type.titleProperty !== type.primaryKeyProperty
  )
  const labelOf = (name: string) =>
    type.properties.find((property) => property.apiName === name)
      ?.displayName ?? name

  function change(next: () => void) {
    next()
    setPages([])
  }

  return (
    <div className="space-y-3">
      <FilterBuilder
        definitions={definitions}
        disabled={filters.length >= maxObjectFilters}
        onAdd={(filter) =>
          change(() => setFilters((current) => [...current, filter]))
        }
        type={type}
      />
      {filters.length > 0 ? (
        <ul
          aria-label={t("ontology.objects.activeFilters")}
          className="flex flex-wrap gap-1.5"
        >
          {filters.map((filter, index) => (
            <li key={`${filter.property}-${filter.operator}-${index}`}>
              <Badge className="gap-1 pr-0.5" variant="secondary">
                <span>
                  {labelOf(filter.property)}{" "}
                  {t(`ontology.operator.${filter.operator}`)}
                  {operatorTakesValue(filter.operator)
                    ? ` ${filter.value}`
                    : ""}
                </span>
                <Button
                  aria-label={fillMessage(t("ontology.objects.removeFilter"), {
                    name: labelOf(filter.property),
                  })}
                  className="size-5"
                  onClick={() =>
                    change(() =>
                      setFilters((current) =>
                        current.filter((_, position) => position !== index)
                      )
                    )
                  }
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <X aria-hidden="true" className="size-3" />
                </Button>
              </Badge>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex flex-wrap items-end gap-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`sort-${type.apiName}`}>
            {t("ontology.objects.sortBy")}
          </Label>
          <Select
            onValueChange={(value) =>
              change(() =>
                setSort(
                  !value || value === defaultSort
                    ? null
                    : { property: value, descending: sort?.descending ?? false }
                )
              )
            }
            value={sort?.property ?? defaultSort}
          >
            <SelectTrigger className="w-48" id={`sort-${type.apiName}`}>
              <SelectValue>
                {sort
                  ? labelOf(sort.property)
                  : t("ontology.objects.sortDefault")}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={defaultSort}>
                {t("ontology.objects.sortDefault")}
              </SelectItem>
              {type.properties
                .filter((property) => property.visibility !== "Hidden")
                .map((property) => (
                  <SelectItem key={property.apiName} value={property.apiName}>
                    {property.displayName}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>
        {sort ? (
          <Button
            aria-pressed={sort.descending}
            onClick={() =>
              change(() => setSort({ ...sort, descending: !sort.descending }))
            }
            size="sm"
            type="button"
            variant="outline"
          >
            {t(
              sort.descending
                ? "ontology.objects.descending"
                : "ontology.objects.ascending"
            )}
          </Button>
        ) : null}
        <Button
          aria-label={t("ontology.objects.refresh")}
          className="ml-auto"
          disabled={query.isFetching}
          onClick={() => void query.refetch()}
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          <RotateCw
            aria-hidden="true"
            className={query.isFetching ? "animate-spin" : undefined}
          />
        </Button>
      </div>

      {query.isLoading ? (
        <div
          className="flex items-center gap-2 py-4 text-sm text-muted-foreground"
          role="status"
        >
          <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
          {t("ontology.loading")}
        </div>
      ) : query.isError || !query.data ? (
        <div className="space-y-2 py-2">
          <p className="text-sm text-destructive" role="alert">
            {getApiErrorMessage(query.error, t("ontology.loadFailed"))}
          </p>
          <Button
            onClick={() => void query.refetch()}
            size="sm"
            type="button"
            variant="outline"
          >
            <RotateCw aria-hidden="true" />
            {t("ontology.retry")}
          </Button>
        </div>
      ) : query.data.objects.length === 0 ? (
        <p className="py-4 text-sm text-muted-foreground">
          {t(
            filters.length > 0
              ? "ontology.objects.noMatches"
              : "ontology.objects.empty"
          )}
        </p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <Table aria-busy={query.isFetching}>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    {labelOf(
                      titled ? type.titleProperty : type.primaryKeyProperty
                    )}
                  </TableHead>
                  {columns.map((property) => (
                    <TableHead key={property.apiName}>
                      {property.displayName}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {query.data.objects.map((row) => (
                  <TableRow key={row.primaryKey}>
                    <TableCell className="max-w-64">
                      <Button
                        className={`h-auto max-w-full justify-start truncate px-0 ${titled && row.title ? "text-sm" : "font-mono text-xs"}`}
                        onClick={() => onOpen(row.primaryKey)}
                        type="button"
                        variant="link"
                      >
                        {titled && row.title ? row.title : row.primaryKey}
                      </Button>
                    </TableCell>
                    {columns.map((property) => (
                      <TableCell
                        className="max-w-48 truncate text-xs"
                        key={property.apiName}
                      >
                        {formatObjectValue(row.properties[property.apiName])}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {sort && query.data.truncated ? (
              <p className="text-xs text-muted-foreground">
                {t("ontology.objects.sortedTruncated")}
              </p>
            ) : null}
            {!sort ? (
              <nav
                aria-label={t("ontology.objects.pages")}
                className="ml-auto flex items-center gap-2"
              >
                <span className="text-xs text-muted-foreground">
                  {fillMessage(t("ontology.objects.page"), {
                    number: pages.length + 1,
                  })}
                </span>
                <Button
                  disabled={pages.length === 0 || query.isFetching}
                  onClick={() => setPages((current) => current.slice(0, -1))}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  <ChevronLeft aria-hidden="true" />
                  {t("ontology.objects.previous")}
                </Button>
                <Button
                  disabled={!query.data.nextAfter || query.isFetching}
                  onClick={() => {
                    const next = query.data?.nextAfter
                    if (next) setPages((current) => [...current, next])
                  }}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  {t("ontology.objects.next")}
                  <ChevronRight aria-hidden="true" />
                </Button>
              </nav>
            ) : null}
          </div>
        </>
      )}
    </div>
  )
}

function FilterBuilder({
  definitions,
  type,
  disabled,
  onAdd,
}: Readonly<{
  definitions: OntologyDefinitions
  type: OntologyObjectType
  disabled: boolean
  onAdd: (filter: ObjectFilterDraft) => void
}>) {
  const { t } = useLocale()
  const id = useId()
  const [property, setProperty] = useState(type.properties[0]?.apiName ?? "")
  const definition = type.properties.find((item) => item.apiName === property)
  const baseType = propertyBaseType(definitions, type, property)
  const operators = operatorsFor(baseType, definition?.isArray ?? false)
  const [chosenOperator, setOperator] = useState<OntologyFilterOperator>(
    OntologyFilterOperator.Equals
  )
  const operator = operators.includes(chosenOperator)
    ? chosenOperator
    : operators[0]!
  const [value, setValue] = useState("")
  const [error, setError] = useState("")

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (
      operatorTakesValue(operator) &&
      filterValue(baseType, operator, value) === null
    ) {
      setError(
        fillMessage(t("ontology.objects.badValue"), {
          type: baseType ?? "String",
        })
      )
      return
    }
    onAdd({ property, operator, value: value.trim() })
    setValue("")
    setError("")
  }

  return (
    <form
      aria-label={t("ontology.objects.addFilter")}
      className="flex flex-wrap items-end gap-2"
      onSubmit={submit}
    >
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${id}-property`}>
          {t("ontology.objects.property")}
        </Label>
        <Select
          onValueChange={(next) => {
            if (next) {
              setProperty(next)
              setError("")
            }
          }}
          value={property}
        >
          <SelectTrigger className="w-48" id={`${id}-property`}>
            <SelectValue>{definition?.displayName ?? property}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {type.properties.map((item) => (
              <SelectItem key={item.apiName} value={item.apiName}>
                {item.displayName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${id}-operator`}>
          {t("ontology.objects.operator")}
        </Label>
        <Select
          onValueChange={(next) => {
            if (next) setOperator(next as OntologyFilterOperator)
          }}
          value={operator}
        >
          <SelectTrigger className="w-44" id={`${id}-operator`}>
            <SelectValue>{t(`ontology.operator.${operator}`)}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {operators.map((item) => (
              <SelectItem key={item} value={item}>
                {t(`ontology.operator.${item}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {operatorTakesValue(operator) ? (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-value`}>{t("ontology.objects.value")}</Label>
          <Input
            aria-describedby={error ? `${id}-error` : undefined}
            aria-invalid={error ? true : undefined}
            className="w-48"
            id={`${id}-value`}
            maxLength={200}
            onChange={(event) => {
              setValue(event.target.value)
              setError("")
            }}
            placeholder={
              operator === OntologyFilterOperator.In
                ? t("ontology.objects.inPlaceholder")
                : baseType === "Date"
                  ? "2026-04-01"
                  : undefined
            }
            required
            value={value}
          />
        </div>
      ) : null}
      <Button disabled={disabled} size="sm" type="submit" variant="outline">
        <Plus aria-hidden="true" />
        {t("ontology.objects.addFilter")}
      </Button>
      {error ? (
        <p
          className="w-full text-xs text-destructive"
          id={`${id}-error`}
          role="alert"
        >
          {error}
        </p>
      ) : null}
    </form>
  )
}

function ObjectDetail({
  packId,
  definitions,
  opened,
  onOpen,
  onClose,
}: Readonly<{
  packId: string
  definitions: OntologyDefinitions
  opened: ObjectRef | null
  onOpen: (next: ObjectRef) => void
  onClose: () => void
}>) {
  const { t } = useLocale()
  const type = definitions.objectTypes.find(
    (item) => item.apiName === opened?.objectType
  )
  const object = useGetOntologyObjectQuery(
    opened && type
      ? { packId, objectType: opened.objectType, primaryKey: opened.key }
      : skipToken
  )
  const links = type ? followableLinks(definitions, type.apiName) : []

  return (
    <Sheet
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open={opened !== null}
    >
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="break-words">
            {object.data?.title ?? opened?.key}
          </SheetTitle>
          <SheetDescription className="font-mono text-xs">
            {type?.displayName ?? opened?.objectType} · {opened?.key}
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-5 px-4 pb-6">
          {!type ? (
            <p className="text-sm text-destructive" role="alert">
              {t("ontology.objects.unknownType")}
            </p>
          ) : object.isLoading ? (
            <div
              className="flex items-center gap-2 text-sm text-muted-foreground"
              role="status"
            >
              <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
              {t("ontology.loading")}
            </div>
          ) : object.isError || !object.data ? (
            <p className="text-sm text-destructive" role="alert">
              {getApiErrorMessage(object.error, t("ontology.loadFailed"))}
            </p>
          ) : (
            <dl className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-3 gap-y-2 text-sm">
              {type.properties.map((property) => (
                <div className="contents" key={property.apiName}>
                  <dt className="text-muted-foreground">
                    {property.displayName}
                  </dt>
                  <dd className="break-words text-foreground">
                    {formatObjectValue(
                      object.data.properties[property.apiName]
                    ) || <span className="text-muted-foreground">—</span>}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {type && opened && object.data ? (
            <ObjectActions
              key={`${opened.objectType}-${opened.key}`}
              label={
                object.data.title && object.data.title !== opened.key
                  ? `${opened.key} · ${object.data.title}`
                  : opened.key
              }
              objectKey={opened.key}
              objectType={opened.objectType}
              packId={packId}
            />
          ) : null}
          {type && opened && object.data && links.length > 0 ? (
            <section
              aria-labelledby="ontology-object-links"
              className="space-y-3"
            >
              <h3
                className="text-sm font-semibold text-foreground"
                id="ontology-object-links"
              >
                {t("ontology.objects.links")}
              </h3>
              {links.map((link) => (
                <LinkedObjects
                  definitions={definitions}
                  from={opened}
                  key={link.name}
                  link={link}
                  onOpen={onOpen}
                  packId={packId}
                />
              ))}
            </section>
          ) : null}
        </div>
      </SheetContent>
    </Sheet>
  )
}

function LinkedObjects({
  packId,
  definitions,
  from,
  link,
  onOpen,
}: Readonly<{
  packId: string
  definitions: OntologyDefinitions
  from: ObjectRef
  link: ObjectLink
  onOpen: (next: ObjectRef) => void
}>) {
  const { t } = useLocale()
  const query = useQueryOntologyObjectsQuery({
    packId,
    request: {
      objectType: from.objectType,
      traverse: { fromPrimaryKey: from.key, link: link.name },
      limit: 25,
    },
  })
  const target = definitions.objectTypes.find(
    (item) => item.apiName === link.objectType
  )
  return (
    <div className="flex flex-col gap-1.5">
      <h4 className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
        <Link2 aria-hidden="true" className="size-3.5" />
        {link.displayName}
        {query.data ? (
          <span className="font-normal normal-case">
            ({query.data.objects.length}
            {query.data.truncated ? "+" : ""})
          </span>
        ) : null}
      </h4>
      {query.isLoading ? (
        <p className="text-xs text-muted-foreground" role="status">
          {t("ontology.loading")}
        </p>
      ) : query.isError || !query.data ? (
        <p className="text-xs text-destructive" role="alert">
          {getApiErrorMessage(query.error, t("ontology.loadFailed"))}
        </p>
      ) : query.data.objects.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          {t("ontology.objects.noLinked")}
        </p>
      ) : (
        <ul className="space-y-1">
          {query.data.objects.map((row) => (
            <li key={row.primaryKey}>
              <Button
                className="h-auto justify-start whitespace-normal px-0 text-left text-sm"
                onClick={() =>
                  onOpen({ objectType: link.objectType, key: row.primaryKey })
                }
                type="button"
                variant="link"
              >
                <span className="font-mono text-xs">{row.primaryKey}</span>
                {row.title && row.title !== row.primaryKey ? (
                  <span> · {row.title}</span>
                ) : null}
                <span className="sr-only">
                  {" "}
                  ({target?.displayName ?? link.objectType})
                </span>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function ObjectActions({
  packId,
  objectType,
  objectKey,
  label,
}: Readonly<{
  packId: string
  objectType: string
  objectKey: string
  label: string
}>) {
  const { t } = useLocale()
  const query = useListOntologyActionTypesQuery({ packId, objectType })
  const [running, setRunning] = useState<ActionType | null>(null)
  const actions = query.data?.actions ?? []
  if (query.isLoading || actions.length === 0) return null
  const runnable = actions.filter(
    (action) => action.canApply || action.canRequest
  )
  return (
    <section aria-labelledby="ontology-object-actions" className="space-y-2">
      <h3
        className="text-sm font-semibold text-foreground"
        id="ontology-object-actions"
      >
        {t("ontology.actions.title")}
      </h3>
      {runnable.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          {t("ontology.actions.viewOnly")}
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {runnable.map((action) => (
            <Button
              key={action.apiName}
              onClick={() => {
                setRunning(action)
              }}
              size="sm"
              type="button"
              variant="outline"
            >
              <Play aria-hidden="true" />
              {action.displayName}
            </Button>
          ))}
        </div>
      )}
      {running ? (
        <OntologyActionForm
          action={running}
          onDone={(result) => {
            setRunning(null)
            notify.success(actionResultMessage(result, t))
          }}
          onOpenChange={(open) => {
            if (!open) setRunning(null)
          }}
          packId={packId}
          subject={
            subjectParameter(running, objectType)
              ? {
                  parameter: subjectParameter(running, objectType)!.apiName,
                  key: objectKey,
                  label,
                }
              : null
          }
        />
      ) : null}
    </section>
  )
}
