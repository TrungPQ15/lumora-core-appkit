"use client"

import Link from "next/link"
import { skipToken } from "@reduxjs/toolkit/query"
import { Database, Info, TriangleAlert } from "lucide-react"
import { Button } from "@trungpq15/lumora-core-web/components/controls"
import { AgentOntologyCard } from "./agentOntologyCard"
import { useCheckAgentOntologiesQuery } from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import type {
  AgentOntologyRequest,
  AgentOntologyScope,
  AgentOntologyScopeRequest,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentContracts"
import { useListSelectableOntologyPacksQuery } from "@trungpq15/lumora-core-web/features/ontologyManagement"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

type AgentOntologyFieldProps = Readonly<{
  /** The user's edit; null until changed, so saving keeps the stored ontologies. */
  selection: AgentOntologyScopeRequest | null
  stored: AgentOntologyScope | null | undefined
  /** False when the user cannot see the Ontology area; the stored ontologies are then shown read-only. */
  canBrowse: boolean
  disabled: boolean
  onChange: (selection: AgentOntologyScopeRequest) => void
  /** Whether the agent has objects.query; without it the agent cannot read any of these records. Undefined: unknown (new agent). */
  queryEnabled?: boolean
  onEnableQuery?: () => void
}>

/**
 * The data the agent can answer from: any number of ontologies, all alike, each with its version, what it lets the agent
 * answer and the actions the agent may propose (Phase 25).
 */
export function AgentOntologyField({
  selection,
  stored,
  canBrowse,
  disabled,
  onChange,
  queryEnabled,
  onEnableQuery,
}: AgentOntologyFieldProps) {
  const { t } = useLocale()
  const packsQuery = useListSelectableOntologyPacksQuery(undefined, {
    skip: !canBrowse,
  })
  const packs = packsQuery.data ?? []
  const storedPacks = stored?.packs ?? []
  const chosen: AgentOntologyRequest[] =
    selection?.packs ??
    storedPacks.map(({ packId, versionId, actionTypes }) => ({
      packId,
      versionId,
      actionTypes,
    }))
  // Chosen ontologies this user cannot view keep their card, so saving does not drop them unnoticed.
  const hidden = storedPacks.filter(
    (item) => !packs.some((pack) => pack.packId === item.packId)
  )
  const check = useCheckAgentOntologiesQuery(
    chosen.length > 0 && canBrowse && !disabled ? { packs: chosen } : skipToken,
    { refetchOnMountOrArgChange: true }
  )
  const truncated = (check.currentData?.truncatedPackIds ?? [])
    .map(
      (id) =>
        packs.find((pack) => pack.packId === id)?.displayName ??
        storedPacks.find((item) => item.packId === id)?.packDisplayName
    )
    .filter((name): name is string => Boolean(name))

  function toggle(packId: string, checked: boolean) {
    if (!checked) {
      onChange({ packs: chosen.filter((item) => item.packId !== packId) })
      return
    }
    // Choosing a stored ontology again brings back its version and actions.
    const previous = storedPacks.find((item) => item.packId === packId)
    onChange({
      packs: [
        ...chosen,
        previous
          ? {
              packId,
              versionId: previous.versionId,
              actionTypes: previous.actionTypes,
            }
          : { packId, versionId: null, actionTypes: null },
      ],
    })
  }

  function update(next: AgentOntologyRequest) {
    onChange({
      packs: chosen.map((item) => (item.packId === next.packId ? next : item)),
    })
  }

  return (
    <section
      aria-labelledby="agent-ontology-heading"
      className="space-y-4 rounded-xl border border-border bg-card p-5 sm:p-6"
    >
      <div>
        <h3
          className="flex items-center gap-2 text-base font-semibold text-foreground"
          id="agent-ontology-heading"
        >
          <Database
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
          {t("agents.ontology")}
        </h3>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">
          {t("agents.ontologyDescription")}
        </p>
      </div>
      {packsQuery.isError ? (
        <p className="text-xs text-destructive" role="alert">
          {getApiErrorMessage(packsQuery.error, t("agents.ontologyLoadFailed"))}
        </p>
      ) : null}

      {chosen.length > 0 && queryEnabled === false ? (
        <div
          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-warning/40 bg-warning/10 p-2.5 text-xs text-foreground"
          role="status"
        >
          <span className="flex items-center gap-2">
            <TriangleAlert
              aria-hidden="true"
              className="size-4 text-warning-foreground"
            />
            {t("agents.ontologyNeedsQuery")}
          </span>
          {onEnableQuery && !disabled ? (
            <Button
              onClick={onEnableQuery}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("agents.ontologyEnableQuery")}
            </Button>
          ) : null}
        </div>
      ) : null}

      {check.currentData && check.currentData.issues.length > 0 ? (
        <div
          className="rounded-md border border-destructive/40 bg-destructive/10 p-2.5 text-xs text-foreground"
          role="alert"
        >
          <p className="font-medium">{t("agents.ontologyConflict")}</p>
          <ul className="mt-1 list-disc pl-4">
            {check.currentData.issues.map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {truncated.length > 0 ? (
        <p
          className="flex items-start gap-2 rounded-md border border-warning/40 bg-warning/10 p-2.5 text-xs text-foreground"
          role="status"
        >
          <TriangleAlert
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-warning-foreground"
          />
          <span>
            {fillMessage(t("agents.ontologyTruncated"), {
              names: truncated.join(", "),
            })}
          </span>
        </p>
      ) : null}

      <fieldset className="grid items-start gap-3 xl:grid-cols-2">
        <legend className="sr-only">{t("agents.ontology")}</legend>
        {hidden.map((item) => (
          <AgentOntologyCard
            choice={chosen.find((choice) => choice.packId === item.packId)}
            disabled={disabled || !canBrowse}
            key={item.packId}
            name={
              packsQuery.isSuccess || !canBrowse
                ? fillMessage(t("agents.ontologyUnavailable"), {
                    name: item.packDisplayName,
                  })
                : item.packDisplayName
            }
            onToggle={(checked) => toggle(item.packId, checked)}
            onUpdate={update}
            packId={item.packId}
            storedVersionNumber={item.versionNumber}
          />
        ))}
        {packs.map((pack) => (
          <AgentOntologyCard
            choice={chosen.find((choice) => choice.packId === pack.packId)}
            disabled={disabled || !canBrowse}
            key={pack.packId}
            name={pack.displayName}
            onToggle={(checked) => toggle(pack.packId, checked)}
            onUpdate={update}
            packId={pack.packId}
            system={Boolean(pack.systemKey)}
            versions={pack.publishedVersions}
          />
        ))}
        {packsQuery.isSuccess && packs.length === 0 && hidden.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            {t("agents.ontologyEmpty")}
          </p>
        ) : null}
      </fieldset>

      {chosen.length > 0 ? (
        <p className="flex items-start gap-2 text-[11px] leading-4 text-muted-foreground">
          <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          <span>
            {t("agents.ontologyAccessNote")}{" "}
            <Link
              className="underline underline-offset-2 hover:text-foreground"
              href="/ontology"
            >
              {t("agents.ontologyAccessLink")}
            </Link>
          </span>
        </p>
      ) : null}
    </section>
  )
}
