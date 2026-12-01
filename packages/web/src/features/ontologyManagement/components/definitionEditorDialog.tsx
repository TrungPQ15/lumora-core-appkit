"use client"

import { useId, useState, type ReactNode, type SubmitEvent } from "react"
import { Plus, RefreshCw, Trash2 } from "lucide-react"
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  OntologyBaseType,
  OntologyDefinitionKind,
  OntologyLinkCardinality,
  type OntologyDefinitionBody,
  type OntologyDefinitions,
  type OntologyLinkType,
  type OntologyObjectType,
  type OntologyValueType,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import {
  baseTypes,
  definitionTemplate,
  formatJson,
  parseJsonObject,
  parseLines,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyEditing"
import { AutomationAgentEffect } from "@trungpq15/lumora-core-web/features/ontologyManagement/components/automationAgentEffect"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export const kindLabels: Record<OntologyDefinitionKind, MessageKey> = {
  [OntologyDefinitionKind.ObjectType]: "ontology.kind.objectType",
  [OntologyDefinitionKind.LinkType]: "ontology.kind.linkType",
  [OntologyDefinitionKind.ValueType]: "ontology.kind.valueType",
  [OntologyDefinitionKind.ActionType]: "ontology.kind.actionType",
  [OntologyDefinitionKind.Function]: "ontology.kind.function",
  [OntologyDefinitionKind.Datasource]: "ontology.kind.datasource",
  [OntologyDefinitionKind.Interface]: "ontology.kind.interface",
  [OntologyDefinitionKind.Automation]: "ontology.kind.automation",
}

type EditorProps = Readonly<{
  open: boolean
  onOpenChange: (open: boolean) => void
  kind: OntologyDefinitionKind
  /** The definition being edited, or null to add one. */
  initial: OntologyDefinitionBody | null
  definitions: OntologyDefinitions
  readOnly: boolean
  /** Saves the body; resolves to an error message, or null when saved. */
  onSave: (body: OntologyDefinitionBody) => Promise<string | null>
}>

/** One dialog for every definition kind: forms for object, value and link types, JSON for the rest. */
export function DefinitionEditorDialog(props: EditorProps) {
  const { t } = useLocale()
  const [notice, setNotice] = useState("")
  const [saving, setSaving] = useState(false)

  async function save(body: OntologyDefinitionBody | null) {
    if (!body) {
      setNotice(t("ontology.jsonInvalid"))
      return
    }
    setSaving(true)
    const error = await props.onSave(body)
    setSaving(false)
    if (error) setNotice(error)
    else props.onOpenChange(false)
  }

  const shared = { ...props, saving, notice, onSubmit: save }
  return (
    <Dialog onOpenChange={props.onOpenChange} open={props.open}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{t(kindLabels[props.kind])}</DialogTitle>
          <DialogDescription>
            {t(
              props.readOnly
                ? "ontology.readOnlyDefinition"
                : "ontology.definitionHint"
            )}
          </DialogDescription>
        </DialogHeader>
        {props.kind === OntologyDefinitionKind.ObjectType ? (
          <ObjectTypeForm {...shared} />
        ) : props.kind === OntologyDefinitionKind.ValueType ? (
          <ValueTypeForm {...shared} />
        ) : props.kind === OntologyDefinitionKind.LinkType ? (
          <LinkTypeForm {...shared} />
        ) : (
          <JsonForm {...shared} />
        )}
      </DialogContent>
    </Dialog>
  )
}

type FormProps = EditorProps &
  Readonly<{
    saving: boolean
    notice: string
    onSubmit: (body: OntologyDefinitionBody | null) => void
  }>

function Footer({
  readOnly,
  saving,
  notice,
  onOpenChange,
}: Pick<FormProps, "readOnly" | "saving" | "notice" | "onOpenChange">) {
  const { t } = useLocale()
  return (
    <>
      {notice ? (
        <p className="text-xs text-destructive" role="alert">
          {notice}
        </p>
      ) : null}
      <DialogFooter>
        <Button
          onClick={() => onOpenChange(false)}
          type="button"
          variant="outline"
        >
          {t(readOnly ? "ontology.close" : "common.cancel")}
        </Button>
        {readOnly ? null : (
          <Button disabled={saving} type="submit">
            {saving ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : null}
            {t("common.save")}
          </Button>
        )}
      </DialogFooter>
    </>
  )
}

function Field({
  id,
  label,
  children,
  hint,
}: Readonly<{
  id: string
  label: string
  children: ReactNode
  hint?: string
}>) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint ? (
        <p
          className="text-[11px] leading-4 text-muted-foreground"
          id={`${id}-hint`}
        >
          {hint}
        </p>
      ) : null}
    </div>
  )
}

function submitWith(
  build: () => OntologyDefinitionBody | null,
  onSubmit: FormProps["onSubmit"]
) {
  return (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit(build())
  }
}

// A property's type is either a base type or a value type of the same pack.
const valuePrefix = "value:"

type PropertyRow = {
  key: number
  apiName: string
  displayName: string
  type: string
  isRequired: boolean
  isArray: boolean
}

function ObjectTypeForm(props: FormProps) {
  const { t } = useLocale()
  const id = useId()
  const initial = props.initial as OntologyObjectType | null
  const [apiName, setApiName] = useState(initial?.apiName ?? "")
  const [displayName, setDisplayName] = useState(initial?.displayName ?? "")
  const [pluralDisplayName, setPluralDisplayName] = useState(
    initial?.pluralDisplayName ?? ""
  )
  const [description, setDescription] = useState(initial?.description ?? "")
  const [rows, setRows] = useState<PropertyRow[]>(() =>
    (
      initial?.properties ?? [
        {
          apiName: "id",
          displayName: "ID",
          baseType: OntologyBaseType.String,
          isRequired: true,
          isArray: false,
        },
      ]
    ).map((property, index) => ({
      key: index,
      apiName: property.apiName,
      displayName: property.displayName,
      type: property.valueType
        ? `${valuePrefix}${property.valueType}`
        : (property.baseType ?? OntologyBaseType.String),
      isRequired: property.isRequired ?? false,
      isArray: property.isArray ?? false,
    }))
  )
  const [primaryKey, setPrimaryKey] = useState(
    initial?.primaryKeyProperty ?? rows[0]?.apiName ?? ""
  )
  const [titleProperty, setTitleProperty] = useState(
    initial?.titleProperty ?? rows[0]?.apiName ?? ""
  )
  const valueTypes = props.definitions.valueTypes.map((item) => item.apiName)
  const names = rows.map((row) => row.apiName).filter(Boolean)
  const disabled = props.readOnly

  function update(key: number, change: Partial<PropertyRow>) {
    setRows((current) =>
      current.map((row) => (row.key === key ? { ...row, ...change } : row))
    )
  }

  function build(): OntologyDefinitionBody {
    return {
      ...initial,
      apiName: apiName.trim(),
      displayName: displayName.trim(),
      pluralDisplayName: pluralDisplayName.trim() || null,
      description: description.trim() || null,
      primaryKeyProperty: primaryKey,
      titleProperty,
      properties: rows.map((row) => {
        const previous = initial?.properties.find(
          (property) => property.apiName === row.apiName
        )
        return {
          ...previous,
          apiName: row.apiName.trim(),
          displayName: row.displayName.trim(),
          baseType: row.type.startsWith(valuePrefix)
            ? null
            : (row.type as OntologyBaseType),
          valueType: row.type.startsWith(valuePrefix)
            ? row.type.slice(valuePrefix.length)
            : null,
          isRequired: row.isRequired,
          isArray: row.isArray,
        }
      }),
    } as OntologyObjectType
  }

  const typeLabel = (type: string) =>
    type.startsWith(valuePrefix) ? type.slice(valuePrefix.length) : type
  return (
    <form className="space-y-4" onSubmit={submitWith(build, props.onSubmit)}>
      <fieldset className="grid gap-3 sm:grid-cols-2" disabled={disabled}>
        <Field id={`${id}-api`} label={t("ontology.field.apiName")}>
          <Input
            className="font-mono"
            id={`${id}-api`}
            maxLength={100}
            onChange={(event) => setApiName(event.target.value.trim())}
            required
            value={apiName}
          />
        </Field>
        <Field id={`${id}-name`} label={t("ontology.field.displayName")}>
          <Input
            id={`${id}-name`}
            maxLength={200}
            onChange={(event) => setDisplayName(event.target.value)}
            required
            value={displayName}
          />
        </Field>
        <Field
          id={`${id}-plural`}
          label={t("ontology.field.pluralDisplayName")}
        >
          <Input
            id={`${id}-plural`}
            maxLength={200}
            onChange={(event) => setPluralDisplayName(event.target.value)}
            value={pluralDisplayName}
          />
        </Field>
        <Field id={`${id}-description`} label={t("ontology.description")}>
          <Input
            id={`${id}-description`}
            maxLength={2000}
            onChange={(event) => setDescription(event.target.value)}
            value={description}
          />
        </Field>
      </fieldset>

      <fieldset className="space-y-2" disabled={disabled}>
        <legend className="text-sm font-semibold text-foreground">
          {t("ontology.field.properties")}
        </legend>
        <div className="space-y-2">
          {rows.map((row, index) => (
            <div
              className="grid items-end gap-2 rounded-md border border-border p-2 sm:grid-cols-[1fr_1fr_10rem_auto_auto_auto]"
              key={row.key}
            >
              <Field
                id={`${id}-p${row.key}-api`}
                label={t("ontology.field.apiName")}
              >
                <Input
                  className="font-mono"
                  id={`${id}-p${row.key}-api`}
                  maxLength={100}
                  onChange={(event) =>
                    update(row.key, { apiName: event.target.value.trim() })
                  }
                  required
                  value={row.apiName}
                />
              </Field>
              <Field
                id={`${id}-p${row.key}-name`}
                label={t("ontology.field.displayName")}
              >
                <Input
                  id={`${id}-p${row.key}-name`}
                  maxLength={200}
                  onChange={(event) =>
                    update(row.key, { displayName: event.target.value })
                  }
                  required
                  value={row.displayName}
                />
              </Field>
              <Field
                id={`${id}-p${row.key}-type`}
                label={t("ontology.field.type")}
              >
                <Select
                  disabled={disabled}
                  onValueChange={(value) => {
                    if (value) update(row.key, { type: value })
                  }}
                  value={row.type}
                >
                  <SelectTrigger id={`${id}-p${row.key}-type`}>
                    <SelectValue>{typeLabel(row.type)}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {baseTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                    {valueTypes.map((name) => (
                      <SelectItem key={name} value={`${valuePrefix}${name}`}>
                        {name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <label
                className="flex h-9 items-center gap-2 text-xs text-foreground"
                htmlFor={`${id}-p${row.key}-required`}
              >
                <Checkbox
                  checked={row.isRequired}
                  disabled={disabled}
                  id={`${id}-p${row.key}-required`}
                  onCheckedChange={(checked) =>
                    update(row.key, { isRequired: checked === true })
                  }
                />
                {t("ontology.field.required")}
              </label>
              <label
                className="flex h-9 items-center gap-2 text-xs text-foreground"
                htmlFor={`${id}-p${row.key}-array`}
              >
                <Checkbox
                  checked={row.isArray}
                  disabled={disabled}
                  id={`${id}-p${row.key}-array`}
                  onCheckedChange={(checked) =>
                    update(row.key, { isArray: checked === true })
                  }
                />
                {t("ontology.field.list")}
              </label>
              <Button
                aria-label={`${t("ontology.removeProperty")}: ${row.apiName || index + 1}`}
                disabled={disabled || rows.length === 1}
                onClick={() =>
                  setRows((current) =>
                    current.filter((item) => item.key !== row.key)
                  )
                }
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          ))}
        </div>
        {disabled ? null : (
          <Button
            onClick={() =>
              setRows((current) => [
                ...current,
                {
                  key: Math.max(0, ...current.map((item) => item.key)) + 1,
                  apiName: "",
                  displayName: "",
                  type: OntologyBaseType.String,
                  isRequired: false,
                  isArray: false,
                },
              ])
            }
            size="sm"
            type="button"
            variant="outline"
          >
            <Plus aria-hidden="true" />
            {t("ontology.addProperty")}
          </Button>
        )}
      </fieldset>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          hint={t("ontology.primaryKeyHint")}
          id={`${id}-key`}
          label={t("ontology.field.primaryKey")}
        >
          <Select
            disabled={disabled}
            onValueChange={(value) => setPrimaryKey(value ?? "")}
            value={primaryKey}
          >
            <SelectTrigger aria-describedby={`${id}-key-hint`} id={`${id}-key`}>
              <SelectValue>{primaryKey}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {names.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field id={`${id}-title`} label={t("ontology.field.titleProperty")}>
          <Select
            disabled={disabled}
            onValueChange={(value) => setTitleProperty(value ?? "")}
            value={titleProperty}
          >
            <SelectTrigger id={`${id}-title`}>
              <SelectValue>{titleProperty}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {names.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>
      <Footer {...props} />
    </form>
  )
}

function ValueTypeForm(props: FormProps) {
  const { t } = useLocale()
  const id = useId()
  const initial = props.initial as OntologyValueType | null
  const [apiName, setApiName] = useState(initial?.apiName ?? "")
  const [displayName, setDisplayName] = useState(initial?.displayName ?? "")
  const [description, setDescription] = useState(initial?.description ?? "")
  const [baseType, setBaseType] = useState<OntologyBaseType>(
    initial?.baseType ?? OntologyBaseType.String
  )
  const [allowed, setAllowed] = useState(
    (initial?.constraints?.allowedValues ?? []).join("\n")
  )
  const [pattern, setPattern] = useState(initial?.constraints?.pattern ?? "")
  const [minimum, setMinimum] = useState(
    initial?.constraints?.minimum?.toString() ?? ""
  )
  const [maximum, setMaximum] = useState(
    initial?.constraints?.maximum?.toString() ?? ""
  )
  const numeric =
    baseType === OntologyBaseType.Integer ||
    baseType === OntologyBaseType.Long ||
    baseType === OntologyBaseType.Decimal

  function build(): OntologyDefinitionBody {
    const values = parseLines(allowed)
    const constraints = {
      ...initial?.constraints,
      allowedValues: values.length > 0 ? values : null,
      pattern:
        baseType === OntologyBaseType.String && pattern.trim()
          ? pattern.trim()
          : null,
      minimum: numeric && minimum.trim() !== "" ? Number(minimum) : null,
      maximum: numeric && maximum.trim() !== "" ? Number(maximum) : null,
    }
    const empty = Object.values(constraints).every(
      (value) => value === null || value === undefined
    )
    return {
      apiName: apiName.trim(),
      displayName: displayName.trim(),
      description: description.trim() || null,
      baseType,
      constraints: empty ? null : constraints,
    }
  }

  return (
    <form className="space-y-4" onSubmit={submitWith(build, props.onSubmit)}>
      <fieldset className="grid gap-3 sm:grid-cols-2" disabled={props.readOnly}>
        <Field id={`${id}-api`} label={t("ontology.field.apiName")}>
          <Input
            className="font-mono"
            id={`${id}-api`}
            maxLength={100}
            onChange={(event) => setApiName(event.target.value.trim())}
            required
            value={apiName}
          />
        </Field>
        <Field id={`${id}-name`} label={t("ontology.field.displayName")}>
          <Input
            id={`${id}-name`}
            maxLength={200}
            onChange={(event) => setDisplayName(event.target.value)}
            required
            value={displayName}
          />
        </Field>
        <Field id={`${id}-base`} label={t("ontology.field.baseType")}>
          <Select
            disabled={props.readOnly}
            onValueChange={(value) => {
              if (value) setBaseType(value as OntologyBaseType)
            }}
            value={baseType}
          >
            <SelectTrigger id={`${id}-base`}>
              <SelectValue>{baseType}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {baseTypes
                .filter((type) => type !== OntologyBaseType.ObjectReference)
                .map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </Field>
        <Field id={`${id}-description`} label={t("ontology.description")}>
          <Input
            id={`${id}-description`}
            maxLength={2000}
            onChange={(event) => setDescription(event.target.value)}
            value={description}
          />
        </Field>
        {baseType === OntologyBaseType.String ? (
          <Field id={`${id}-pattern`} label={t("ontology.field.pattern")}>
            <Input
              className="font-mono"
              id={`${id}-pattern`}
              maxLength={500}
              onChange={(event) => setPattern(event.target.value)}
              value={pattern}
            />
          </Field>
        ) : null}
        {numeric ? (
          <>
            <Field id={`${id}-min`} label={t("ontology.field.minimum")}>
              <Input
                id={`${id}-min`}
                inputMode="decimal"
                onChange={(event) => setMinimum(event.target.value)}
                type="number"
                value={minimum}
              />
            </Field>
            <Field id={`${id}-max`} label={t("ontology.field.maximum")}>
              <Input
                id={`${id}-max`}
                inputMode="decimal"
                onChange={(event) => setMaximum(event.target.value)}
                type="number"
                value={maximum}
              />
            </Field>
          </>
        ) : null}
        <div className="sm:col-span-2">
          <Field id={`${id}-allowed`} label={t("ontology.field.allowedValues")}>
            <Textarea
              className="font-mono"
              id={`${id}-allowed`}
              onChange={(event) => setAllowed(event.target.value)}
              rows={4}
              value={allowed}
            />
          </Field>
        </div>
      </fieldset>
      <Footer {...props} />
    </form>
  )
}

function LinkTypeForm(props: FormProps) {
  const { t } = useLocale()
  const id = useId()
  const initial = props.initial as OntologyLinkType | null
  const objectTypes = props.definitions.objectTypes.map((item) => item.apiName)
  const [apiName, setApiName] = useState(initial?.apiName ?? "")
  const [description, setDescription] = useState(initial?.description ?? "")
  const [cardinality, setCardinality] = useState<OntologyLinkCardinality>(
    initial?.cardinality ?? OntologyLinkCardinality.OneToMany
  )
  const [source, setSource] = useState(
    initial?.source ?? {
      objectType: objectTypes[0] ?? "",
      apiName: "",
      displayName: "",
    }
  )
  const [target, setTarget] = useState(
    initial?.target ?? {
      objectType: objectTypes[0] ?? "",
      apiName: "",
      displayName: "",
    }
  )
  const [foreignKey, setForeignKey] = useState(
    initial?.foreignKeyProperty ?? ""
  )
  const [through, setThrough] = useState(
    initial?.through ?? {
      objectType: "",
      sourceKeyProperty: "",
      targetKeyProperty: "",
    }
  )
  const throughProperties =
    props.definitions.objectTypes
      .find((item) => item.apiName === through.objectType)
      ?.properties.map((item) => item.apiName) ?? []
  const noForeignKey = "__none__"
  const targetProperties =
    props.definitions.objectTypes
      .find((item) => item.apiName === target.objectType)
      ?.properties.map((item) => item.apiName) ?? []
  const canHaveForeignKey = cardinality !== OntologyLinkCardinality.ManyToMany

  function build(): OntologyDefinitionBody {
    return {
      apiName: apiName.trim(),
      description: description.trim() || null,
      cardinality,
      source,
      target,
      foreignKeyProperty: canHaveForeignKey && foreignKey ? foreignKey : null,
      through: !canHaveForeignKey && through.objectType ? through : null,
    }
  }

  const side = (
    label: string,
    key: string,
    value: typeof source,
    change: (next: typeof source) => void
  ) => (
    <fieldset
      className="space-y-2 rounded-md border border-border p-3"
      disabled={props.readOnly}
    >
      <legend className="px-1 text-sm font-semibold text-foreground">
        {label}
      </legend>
      <Field id={`${id}-${key}-type`} label={t("ontology.field.objectType")}>
        <Select
          disabled={props.readOnly}
          onValueChange={(next) => change({ ...value, objectType: next ?? "" })}
          value={value.objectType}
        >
          <SelectTrigger id={`${id}-${key}-type`}>
            <SelectValue>{value.objectType}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {objectTypes.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field
        hint={t("ontology.sideNameHint")}
        id={`${id}-${key}-name`}
        label={t("ontology.field.sideName")}
      >
        <Input
          aria-describedby={`${id}-${key}-name-hint`}
          className="font-mono"
          id={`${id}-${key}-name`}
          maxLength={100}
          onChange={(event) =>
            change({ ...value, apiName: event.target.value.trim() })
          }
          required
          value={value.apiName}
        />
      </Field>
      <Field id={`${id}-${key}-label`} label={t("ontology.field.sideLabel")}>
        <Input
          id={`${id}-${key}-label`}
          maxLength={200}
          onChange={(event) =>
            change({ ...value, displayName: event.target.value })
          }
          required
          value={value.displayName}
        />
      </Field>
    </fieldset>
  )

  return (
    <form className="space-y-4" onSubmit={submitWith(build, props.onSubmit)}>
      <fieldset className="grid gap-3 sm:grid-cols-2" disabled={props.readOnly}>
        <Field id={`${id}-api`} label={t("ontology.field.apiName")}>
          <Input
            className="font-mono"
            id={`${id}-api`}
            maxLength={100}
            onChange={(event) => setApiName(event.target.value.trim())}
            required
            value={apiName}
          />
        </Field>
        <Field id={`${id}-cardinality`} label={t("ontology.field.cardinality")}>
          <Select
            disabled={props.readOnly}
            onValueChange={(value) => {
              if (value) setCardinality(value as OntologyLinkCardinality)
            }}
            value={cardinality}
          >
            <SelectTrigger id={`${id}-cardinality`}>
              <SelectValue>{cardinality}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {Object.values(OntologyLinkCardinality).map((value) => (
                <SelectItem key={value} value={value}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <div className="sm:col-span-2">
          <Field id={`${id}-description`} label={t("ontology.description")}>
            <Input
              id={`${id}-description`}
              maxLength={2000}
              onChange={(event) => setDescription(event.target.value)}
              value={description}
            />
          </Field>
        </div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        {side(t("ontology.field.source"), "source", source, setSource)}
        {side(t("ontology.field.target"), "target", target, setTarget)}
      </div>
      {canHaveForeignKey ? (
        <fieldset className="max-w-md" disabled={props.readOnly}>
          <Field
            hint={t("ontology.foreignKeyHint")}
            id={`${id}-foreign-key`}
            label={t("ontology.field.foreignKey")}
          >
            <Select
              disabled={props.readOnly}
              onValueChange={(value) =>
                setForeignKey(!value || value === noForeignKey ? "" : value)
              }
              value={foreignKey || noForeignKey}
            >
              <SelectTrigger
                aria-describedby={`${id}-foreign-key-hint`}
                id={`${id}-foreign-key`}
              >
                <SelectValue>
                  {foreignKey || t("ontology.noForeignKey")}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={noForeignKey}>
                  {t("ontology.noForeignKey")}
                </SelectItem>
                {targetProperties.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </fieldset>
      ) : (
        <fieldset
          className="space-y-2 rounded-md border border-border p-3"
          disabled={props.readOnly}
        >
          <legend className="px-1 text-sm font-semibold text-foreground">
            {t("ontology.field.through")}
          </legend>
          <p
            className="text-xs text-muted-foreground"
            id={`${id}-through-hint`}
          >
            {t("ontology.throughHint")}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Field
              id={`${id}-through-type`}
              label={t("ontology.field.objectType")}
            >
              <Select
                disabled={props.readOnly}
                onValueChange={(next) =>
                  setThrough({
                    objectType: next === noForeignKey ? "" : (next ?? ""),
                    sourceKeyProperty: "",
                    targetKeyProperty: "",
                  })
                }
                value={through.objectType || noForeignKey}
              >
                <SelectTrigger
                  aria-describedby={`${id}-through-hint`}
                  id={`${id}-through-type`}
                >
                  <SelectValue>
                    {through.objectType || t("ontology.noThrough")}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={noForeignKey}>
                    {t("ontology.noThrough")}
                  </SelectItem>
                  {objectTypes.map((name) => (
                    <SelectItem key={name} value={name}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            {(["sourceKeyProperty", "targetKeyProperty"] as const).map(
              (key) => (
                <Field
                  id={`${id}-through-${key}`}
                  key={key}
                  label={t(
                    key === "sourceKeyProperty"
                      ? "ontology.field.throughSourceKey"
                      : "ontology.field.throughTargetKey"
                  )}
                >
                  <Select
                    disabled={props.readOnly || !through.objectType}
                    onValueChange={(next) =>
                      setThrough({ ...through, [key]: next ?? "" })
                    }
                    value={through[key]}
                  >
                    <SelectTrigger id={`${id}-through-${key}`}>
                      <SelectValue>{through[key]}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {throughProperties.map((name) => (
                        <SelectItem key={name} value={name}>
                          {name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              )
            )}
          </div>
        </fieldset>
      )}
      <Footer {...props} />
    </form>
  )
}

function JsonForm(props: FormProps) {
  const { t } = useLocale()
  const id = useId()
  const [text, setText] = useState(() =>
    formatJson(
      props.initial ??
        definitionTemplate(
          props.kind,
          props.definitions.objectTypes[0]?.apiName
        )
    )
  )
  return (
    <form
      className="space-y-4"
      onSubmit={submitWith(
        () => parseJsonObject(text) as OntologyDefinitionBody | null,
        props.onSubmit
      )}
    >
      {props.kind === OntologyDefinitionKind.Automation && !props.readOnly ? (
        <AutomationAgentEffect onChange={setText} text={text} />
      ) : null}
      <Field
        hint={t("ontology.jsonHint")}
        id={id}
        label={t("ontology.field.json")}
      >
        <Textarea
          aria-describedby={`${id}-hint`}
          className="min-h-80 font-mono text-xs"
          id={id}
          onChange={(event) => setText(event.target.value)}
          readOnly={props.readOnly}
          spellCheck={false}
          value={text}
        />
      </Field>
      <Footer {...props} />
    </form>
  )
}
