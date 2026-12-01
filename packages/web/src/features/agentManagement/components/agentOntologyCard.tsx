"use client"

import { skipToken } from "@reduxjs/toolkit/query"
import {
  Badge,
  Checkbox,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@trungpq15/lumora-core-web/components/controls"
import { AgentActionTypesField } from "./agentActionTypesField"
import type { AgentOntologyRequest } from "@trungpq15/lumora-core-web/features/agentManagement/model/agentContracts"
import {
  useGetOntologyPackQuery,
  useGetOntologyVersionQuery,
} from "@trungpq15/lumora-core-web/features/ontologyManagement"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const latest = "latest"

type AgentOntologyCardProps = Readonly<{
  packId: string
  name: string
  /** The agent's choice of this ontology; undefined when it is not chosen. */
  choice: AgentOntologyRequest | undefined
  /** Published versions the user may choose; omitted when the user cannot view the ontology. */
  versions?: readonly Readonly<{ id: string; number: number }>[]
  storedVersionNumber?: number | null
  system?: boolean
  disabled: boolean
  onToggle: (checked: boolean) => void
  onUpdate: (choice: AgentOntologyRequest) => void
}>

/** One ontology: whether the agent reads it and, when it does, which version, what it answers and what it may propose. */
export function AgentOntologyCard({
  packId,
  name,
  choice,
  versions,
  storedVersionNumber,
  system = false,
  disabled,
  onToggle,
  onUpdate,
}: AgentOntologyCardProps) {
  const { t } = useLocale()
  const id = `agent-ontology-${packId}`
  const versionId = choice?.versionId ?? null
  const number =
    versions?.find((item) => item.id === versionId)?.number ??
    storedVersionNumber
  const versionLabel =
    versionId && number
      ? fillMessage(t("ontology.versionLabel"), { number })
      : t("agents.ontologyLatest")

  return (
    <div
      className={`min-w-0 space-y-2 rounded-md border p-2.5 ${choice ? "border-primary/40 bg-primary/5" : "border-border"}`}
    >
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
        <label
          className="flex min-w-0 flex-1 items-center gap-2 text-xs text-foreground"
          htmlFor={id}
        >
          <Checkbox
            checked={Boolean(choice)}
            disabled={disabled}
            id={id}
            onCheckedChange={(value) => onToggle(value === true)}
          />
          <span className="min-w-0 truncate">{name}</span>
          {system ? (
            <Badge variant="secondary">{t("ontology.system.badge")}</Badge>
          ) : null}
        </label>
        {choice && versions ? (
          <Select
            disabled={disabled}
            onValueChange={(value) =>
              onUpdate({
                ...choice,
                versionId: value === latest || !value ? null : value,
              })
            }
            value={versionId ?? latest}
          >
            <SelectTrigger
              aria-label={`${t("agents.ontologyVersion")}: ${name}`}
              className="w-full sm:w-52"
              size="sm"
            >
              <SelectValue>{versionLabel}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={latest}>
                {t("agents.ontologyLatest")}
              </SelectItem>
              {versions.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {fillMessage(t("ontology.versionLabel"), {
                    number: item.number,
                  })}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : null}
      </div>
      {choice && versions ? (
        <div className="space-y-3 pl-6">
          <OntologyTypes packId={packId} versionId={versionId} />
          <AgentActionTypesField
            disabled={disabled}
            onChange={(actionTypes) => onUpdate({ ...choice, actionTypes })}
            packId={packId}
            value={choice.actionTypes ?? null}
            versionId={versionId}
          />
        </div>
      ) : null}
    </div>
  )
}

/** What the agent can answer about with one ontology: its object types, in the reader's language. */
function OntologyTypes({
  packId,
  versionId,
}: Readonly<{ packId: string; versionId: string | null }>) {
  const { t, locale } = useLocale()
  const packQuery = useGetOntologyPackQuery(packId)
  const target =
    versionId ??
    packQuery.data?.versions
      .filter((item) => item.status === "Published")
      .sort((a, b) => b.number - a.number)[0]?.id
  const versionQuery = useGetOntologyVersionQuery(
    target ? { packId, versionId: target } : skipToken
  )
  const types = versionQuery.data?.definitions.objectTypes ?? []
  const imports = versionQuery.data?.imports ?? []
  if (!versionQuery.data) return null
  return (
    <div className="flex flex-wrap gap-1">
      {types.map((type) => (
        <Badge key={type.apiName} variant="outline">
          {type.labels?.[locale] ?? type.displayName}
        </Badge>
      ))}
      {imports.map((name) => (
        <Badge key={name} variant="secondary">
          {fillMessage(t("agents.ontologyImports"), { name })}
        </Badge>
      ))}
      {types.length === 0 && imports.length === 0 ? (
        <span className="text-[11px] text-muted-foreground">
          {t("agents.ontologyNoTypes")}
        </span>
      ) : null}
    </div>
  )
}
