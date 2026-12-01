"use client"

import { useMemo, useState } from "react"
import {
  CheckCheck,
  FilePlus2,
  History,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
} from "lucide-react"
import {
  Badge,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ToggleGroup,
  ToggleGroupItem,
} from "@trungpq15/lumora-core-web/components/controls"
import { useUpsertOntologyDefinitionMutation } from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import {
  OntologyDefinitionKind,
  OntologyFilterOperator,
  OntologyPackVersionStatus,
  OntologyVisibility,
  OntologyRole,
  type OntologyDefinitions,
  type OntologyObjectType,
  type OntologyPack,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { SectionFrame } from "./ontologyModelSections"

const roleLabels: Record<OntologyRole, MessageKey> = {
  [OntologyRole.Viewer]: "ontology.role.viewer",
  [OntologyRole.Editor]: "ontology.role.editor",
  [OntologyRole.Owner]: "ontology.role.owner",
}
const roles = [
  OntologyRole.Viewer,
  OntologyRole.Editor,
  OntologyRole.Owner,
] as const
const rowOperators = [
  OntologyFilterOperator.Equals,
  OntologyFilterOperator.NotEquals,
  OntologyFilterOperator.In,
  OntologyFilterOperator.Contains,
  OntologyFilterOperator.GreaterThan,
  OntologyFilterOperator.LessThan,
] as const

type PolicyRow = Readonly<{
  id: string
  type: OntologyObjectType
  kind: "row" | "mask"
  index: number
  rule: string
}>

/** Policies (Phase 8 object security, Phase 12 view): row policies and property masks per object type, edited in the draft. */
export function OntologyPoliciesSection({
  packId,
  versionId,
  definitions,
  editable,
}: Readonly<{
  packId: string
  versionId: string
  definitions: OntologyDefinitions
  editable: boolean
}>) {
  const { t } = useLocale()
  const [upsert, upsertState] = useUpsertOntologyDefinitionMutation()
  const [dialog, setDialog] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const names = useMemo(
    () =>
      new Map(
        definitions.objectTypes.flatMap((type) =>
          type.properties.map(
            (p) => [`${type.apiName}.${p.apiName}`, p.displayName] as const
          )
        )
      ),
    [definitions]
  )
  const policies: PolicyRow[] = definitions.objectTypes.flatMap((type) => [
    ...(type.security?.rows ?? []).map((row, index) => ({
      id: `${type.apiName}-row-${index}`,
      type,
      kind: "row" as const,
      index,
      rule:
        `${names.get(`${type.apiName}.${row.property}`) ?? row.property} ${row.operator} ${row.value === undefined ? "" : JSON.stringify(row.value)}` +
        (type.security?.allRowsRoles?.length
          ? ` · ${t("ontology.policies.allRows")}: ${type.security.allRowsRoles.map((role) => t(roleLabels[role])).join(", ")}`
          : ""),
    })),
    ...(type.security?.restrictedProperties ?? []).map((group, index) => ({
      id: `${type.apiName}-mask-${index}`,
      type,
      kind: "mask" as const,
      index,
      rule: `${group.properties.map((property) => names.get(`${type.apiName}.${property}`) ?? property).join(", ")} → ${group.visibleTo.map((role) => t(roleLabels[role])).join(", ")}`,
    })),
  ])

  async function save(type: OntologyObjectType) {
    try {
      await upsert({
        packId,
        versionId,
        kind: OntologyDefinitionKind.ObjectType,
        apiName: type.apiName,
        body: type,
      }).unwrap()
      setNotice(null)
      return true
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("ontology.saveFailed")))
      return false
    }
  }

  async function remove(policy: PolicyRow) {
    const security = policy.type.security ?? {}
    const rows =
      policy.kind === "row"
        ? (security.rows ?? []).filter((_, index) => index !== policy.index)
        : security.rows
    const masks =
      policy.kind === "mask"
        ? (security.restrictedProperties ?? []).filter(
            (_, index) => index !== policy.index
          )
        : security.restrictedProperties
    const next = {
      rows: rows?.length ? rows : null,
      allRowsRoles: rows?.length ? security.allRowsRoles : null,
      restrictedProperties: masks?.length ? masks : null,
    }
    await save({
      ...policy.type,
      security: next.rows || next.restrictedProperties ? next : null,
    })
  }

  return (
    <div className="space-y-3">
      <p className="rounded-md border border-info/40 bg-info/10 px-3 py-2 text-sm text-foreground">
        {t("ontology.policies.hint")}
      </p>
      <SectionFrame
        actions={
          editable ? (
            <Button onClick={() => setDialog(true)} size="sm" type="button">
              <Plus aria-hidden="true" />
              {t("ontology.policies.create")}
            </Button>
          ) : null
        }
        count={policies.length}
        title={t("ontology.policies.title")}
      >
        {notice ? (
          <p className="text-sm text-destructive" role="alert">
            {notice}
          </p>
        ) : null}
        {policies.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-center">
            <ShieldCheck
              aria-hidden="true"
              className="size-6 text-muted-foreground"
            />
            <p className="text-sm font-medium text-foreground">
              {t("ontology.policies.empty")}
            </p>
            <p className="text-sm text-muted-foreground">
              {t("ontology.policies.emptyDescription")}
            </p>
            {editable ? (
              <Button onClick={() => setDialog(true)} size="sm" type="button">
                {t("ontology.policies.create")}
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("ontology.policies.kind")}</TableHead>
                  <TableHead>{t("ontology.policies.appliesTo")}</TableHead>
                  <TableHead>{t("ontology.policies.rule")}</TableHead>
                  <TableHead className="w-16">
                    <span className="sr-only">
                      {t("ontology.column.actions")}
                    </span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {policies.map((policy) => (
                  <TableRow key={policy.id}>
                    <TableCell>
                      <Badge variant="outline">
                        {t(
                          policy.kind === "row"
                            ? "ontology.policies.rowPolicy"
                            : "ontology.policies.propertyMask"
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell>{policy.type.displayName}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {policy.rule}
                    </TableCell>
                    <TableCell className="text-right">
                      {editable ? (
                        <Button
                          aria-label={`${t("ontology.delete")}: ${policy.rule}`}
                          disabled={upsertState.isLoading}
                          onClick={() => void remove(policy)}
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                        >
                          <Trash2 aria-hidden="true" />
                        </Button>
                      ) : null}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
        {!editable ? (
          <p className="text-xs text-muted-foreground">
            {t("ontology.policies.readOnly")}
          </p>
        ) : null}
      </SectionFrame>
      {dialog ? (
        <PolicyDialog
          definitions={definitions}
          onClose={() => setDialog(false)}
          onSave={save}
        />
      ) : null}
    </div>
  )
}

function PolicyDialog({
  definitions,
  onClose,
  onSave,
}: Readonly<{
  definitions: OntologyDefinitions
  onClose: () => void
  onSave: (type: OntologyObjectType) => Promise<boolean>
}>) {
  const { t } = useLocale()
  const [typeName, setTypeName] = useState(
    definitions.objectTypes[0]?.apiName ?? ""
  )
  const [kind, setKind] = useState<"row" | "mask">("row")
  const [property, setProperty] = useState("")
  const [operator, setOperator] = useState<OntologyFilterOperator>(
    OntologyFilterOperator.Equals
  )
  const [value, setValue] = useState("")
  const [roleSet, setRoleSet] = useState<ReadonlySet<OntologyRole>>(
    new Set([OntologyRole.Owner])
  )
  const [masked, setMasked] = useState<ReadonlySet<string>>(new Set())
  const [saving, setSaving] = useState(false)
  const type = definitions.objectTypes.find((item) => item.apiName === typeName)
  const properties = (type?.properties ?? []).filter(
    (item) => item.visibility !== OntologyVisibility.Hidden
  )
  const valid =
    Boolean(type) &&
    (kind === "row"
      ? Boolean(property) && value.trim().length > 0
      : masked.size > 0 && roleSet.size > 0)

  function toggle<T>(set: ReadonlySet<T>, item: T, on: boolean) {
    const next = new Set(set)
    if (on) next.add(item)
    else next.delete(item)
    return next
  }

  async function submit() {
    if (!type || !valid) return
    const security = type.security ?? {}
    // "$user.email" and "$user.id" name the caller; a comma list is an In list; numbers stay numbers.
    const parse = (text: string) =>
      text.startsWith("$user.") || Number.isNaN(Number(text))
        ? text
        : Number(text)
    const literal =
      operator === OntologyFilterOperator.In
        ? value
            .split(",")
            .map((item) => parse(item.trim()))
            .filter((item) => item !== "")
        : parse(value.trim())
    const next =
      kind === "row"
        ? {
            ...security,
            rows: [
              ...(security.rows ?? []),
              { property, operator, value: literal },
            ],
            allRowsRoles: [...roleSet],
          }
        : {
            ...security,
            restrictedProperties: [
              ...(security.restrictedProperties ?? []),
              { properties: [...masked], visibleTo: [...roleSet] },
            ],
          }
    setSaving(true)
    if (await onSave({ ...type, security: next })) onClose()
    setSaving(false)
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !saving) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("ontology.policies.create")}</DialogTitle>
          <DialogDescription>
            {t("ontology.policies.dialogHint")}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="policy-type">
              {t("ontology.policies.appliesTo")}
            </Label>
            <Select
              onValueChange={(next) => {
                setTypeName(String(next))
                setProperty("")
                setMasked(new Set())
              }}
              value={typeName}
            >
              <SelectTrigger className="w-full" id="policy-type">
                <SelectValue>{type?.displayName}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {definitions.objectTypes.map((item) => (
                  <SelectItem key={item.apiName} value={item.apiName}>
                    {item.displayName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <ToggleGroup
            aria-label={t("ontology.policies.kind")}
            onValueChange={(next) => {
              const chosen = next[0] as "row" | "mask" | undefined
              if (chosen) setKind(chosen)
            }}
            value={[kind]}
          >
            <ToggleGroupItem value="row">
              {t("ontology.policies.rowPolicy")}
            </ToggleGroupItem>
            <ToggleGroupItem value="mask">
              {t("ontology.policies.propertyMask")}
            </ToggleGroupItem>
          </ToggleGroup>
          {kind === "row" ? (
            <div className="grid gap-3 sm:grid-cols-[1fr_9rem]">
              <div className="space-y-1.5">
                <Label htmlFor="policy-property">
                  {t("ontology.policies.property")}
                </Label>
                <Select
                  onValueChange={(next) => setProperty(String(next))}
                  value={property}
                >
                  <SelectTrigger className="w-full" id="policy-property">
                    <SelectValue
                      placeholder={t("ontology.policies.chooseProperty")}
                    >
                      {
                        properties.find((item) => item.apiName === property)
                          ?.displayName
                      }
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {properties.map((item) => (
                      <SelectItem key={item.apiName} value={item.apiName}>
                        {item.displayName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="policy-operator">
                  {t("ontology.policies.operator")}
                </Label>
                <Select
                  onValueChange={(next) =>
                    setOperator(next as OntologyFilterOperator)
                  }
                  value={operator}
                >
                  <SelectTrigger className="w-full" id="policy-operator">
                    <SelectValue>{operator}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {rowOperators.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="policy-value">
                  {t("ontology.policies.value")}
                </Label>
                <Input
                  id="policy-value"
                  onChange={(event) => setValue(event.target.value)}
                  placeholder="TK1 · $user.email"
                  value={value}
                />
                <p className="text-xs text-muted-foreground">
                  {t("ontology.policies.valueHint")}
                </p>
              </div>
            </div>
          ) : (
            <fieldset className="space-y-1.5">
              <legend className="text-sm font-medium text-foreground">
                {t("ontology.policies.maskedProperties")}
              </legend>
              <div className="grid max-h-48 gap-1.5 overflow-y-auto rounded-md border border-border p-2 sm:grid-cols-2">
                {properties.map((item) => (
                  <Label
                    className="flex items-center gap-2 text-sm font-normal"
                    key={item.apiName}
                  >
                    <Checkbox
                      checked={masked.has(item.apiName)}
                      onCheckedChange={(checked) =>
                        setMasked((current) =>
                          toggle(current, item.apiName, checked === true)
                        )
                      }
                    />
                    <span className="truncate">{item.displayName}</span>
                  </Label>
                ))}
              </div>
            </fieldset>
          )}
          <fieldset className="space-y-1.5">
            <legend className="text-sm font-medium text-foreground">
              {t(
                kind === "row"
                  ? "ontology.policies.allRowsRoles"
                  : "ontology.policies.visibleTo"
              )}
            </legend>
            <div className="flex flex-wrap gap-4">
              {roles.map((role) => (
                <Label
                  className="flex items-center gap-2 text-sm font-normal"
                  key={role}
                >
                  <Checkbox
                    checked={roleSet.has(role)}
                    onCheckedChange={(checked) =>
                      setRoleSet((current) =>
                        toggle(current, role, checked === true)
                      )
                    }
                  />
                  {t(roleLabels[role])}
                </Label>
              ))}
            </div>
          </fieldset>
        </div>
        <DialogFooter>
          <Button
            disabled={saving}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={!valid || saving}
            loading={saving}
            onClick={() => void submit()}
            type="button"
          >
            {t("ontology.policies.save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** Versions: the draft is the working model; publishing freezes it and agents use it. */
export function OntologyVersionsSection({
  pack,
  selectedId,
  onSelect,
  onCreateDraft,
  onValidate,
  onPublish,
  onDiscard,
  busy,
}: Readonly<{
  pack: OntologyPack
  selectedId: string | null
  onSelect: (versionId: string) => void
  onCreateDraft: () => void
  onValidate: (versionId: string) => void
  onPublish: (versionId: string) => void
  onDiscard: (versionId: string) => void
  busy: boolean
}>) {
  const { t, locale } = useLocale()
  const date = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  })
  const versions = [...pack.versions].sort((a, b) => b.number - a.number)
  const hasDraft = versions.some(
    (version) => version.status === OntologyPackVersionStatus.Draft
  )
  const archived = Boolean(pack.archivedAt)
  return (
    <SectionFrame
      actions={
        !hasDraft && pack.access.canEdit && !archived ? (
          <Button
            disabled={busy}
            onClick={onCreateDraft}
            size="sm"
            type="button"
          >
            <FilePlus2 aria-hidden="true" />
            {t("ontology.versions.newDraft")}
          </Button>
        ) : null
      }
      count={versions.length}
      title={t("ontology.versions.title")}
    >
      <p className="text-xs text-muted-foreground">
        {t("ontology.versions.hint")}
      </p>
      {versions.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">
          {t("ontology.versions.empty")}
        </p>
      ) : (
        <div className="@container overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("ontology.versions.version")}</TableHead>
                <TableHead>{t("ontology.model.status")}</TableHead>
                <TableHead className="hidden @3xl:table-cell">
                  {t("ontology.versions.created")}
                </TableHead>
                <TableHead>{t("ontology.versions.published")}</TableHead>
                <TableHead className="text-right">
                  {t("ontology.column.actions")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {versions.map((version) => {
                const draft = version.status === OntologyPackVersionStatus.Draft
                return (
                  <TableRow
                    data-state={
                      version.id === selectedId ? "selected" : undefined
                    }
                    key={version.id}
                  >
                    <TableCell className="font-medium">
                      <Button
                        className="h-auto p-0"
                        onClick={() => onSelect(version.id)}
                        type="button"
                        variant="link"
                      >
                        {fillMessage(t("ontology.versionLabel"), {
                          number: version.number,
                        })}
                      </Button>
                      {version.id === selectedId ? (
                        <span className="ml-2 text-xs text-muted-foreground">
                          {t("ontology.versions.shown")}
                        </span>
                      ) : null}
                    </TableCell>
                    <TableCell>
                      <Badge variant={draft ? "outline" : "secondary"}>
                        {t(
                          draft
                            ? "ontology.versions.workingModel"
                            : "ontology.status.published"
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground @3xl:table-cell">
                      {date.format(new Date(version.createdAt))}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {version.publishedAt
                        ? date.format(new Date(version.publishedAt))
                        : "—"}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap justify-end gap-1">
                        <Button
                          disabled={busy}
                          onClick={() => onValidate(version.id)}
                          size="sm"
                          type="button"
                          variant="ghost"
                        >
                          <CheckCheck aria-hidden="true" />
                          {t("ontology.validate")}
                        </Button>
                        {draft && pack.access.canPublish && !archived ? (
                          <Button
                            disabled={busy}
                            onClick={() => onPublish(version.id)}
                            size="sm"
                            type="button"
                          >
                            <Send aria-hidden="true" />
                            {t("ontology.publish")}
                          </Button>
                        ) : null}
                        {draft && pack.access.canEdit && !archived ? (
                          <Button
                            aria-label={t("ontology.discardDraft")}
                            disabled={busy}
                            onClick={() => onDiscard(version.id)}
                            size="icon-sm"
                            type="button"
                            variant="ghost"
                          >
                            <Trash2 aria-hidden="true" />
                          </Button>
                        ) : null}
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </SectionFrame>
  )
}

/** Publications: the published versions; the newest is the one agents use. */
export function OntologyPublicationsSection({
  pack,
}: Readonly<{ pack: OntologyPack }>) {
  const { t, locale } = useLocale()
  const date = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  })
  const published = pack.versions
    .filter(
      (version) =>
        version.status === OntologyPackVersionStatus.Published &&
        version.publishedAt
    )
    .sort((a, b) => b.number - a.number)
  return (
    <div className="space-y-3">
      <p className="rounded-md border border-info/40 bg-info/10 px-3 py-2 text-sm text-foreground">
        {t("ontology.publications.hint")}
      </p>
      <SectionFrame
        count={published.length}
        title={t("ontology.publications.title")}
      >
        {published.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-center">
            <History
              aria-hidden="true"
              className="size-6 text-muted-foreground"
            />
            <p className="text-sm font-medium text-foreground">
              {t("ontology.publications.empty")}
            </p>
            <p className="text-sm text-muted-foreground">
              {t("ontology.publications.emptyDescription")}
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("ontology.versions.version")}</TableHead>
                <TableHead>{t("ontology.publications.event")}</TableHead>
                <TableHead>{t("ontology.versions.published")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {published.map((version, index) => (
                <TableRow key={version.id}>
                  <TableCell className="font-medium">
                    {fillMessage(t("ontology.versionLabel"), {
                      number: version.number,
                    })}
                  </TableCell>
                  <TableCell>
                    {index === 0 ? (
                      <Badge variant="secondary">
                        {t("ontology.publications.active")}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground">
                        {t("ontology.publications.superseded")}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {date.format(new Date(version.publishedAt!))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </SectionFrame>
    </div>
  )
}
