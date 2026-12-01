"use client"

import { useState } from "react"
import { Layers, RefreshCw } from "lucide-react"
import {
  Badge,
  Button,
  Checkbox,
} from "@trungpq15/lumora-core-web/components/controls"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import {
  useListSelectableOntologyPacksQuery,
  useUpdateOntologyDraftMutation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import type {
  OntologyPack,
  OntologyPackVersion,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const maxImports = 5

/**
 * Phase 23: the packs this version builds on (owl:imports). Their object types and links are read with this pack and can
 * be linked to; they are not copied and cannot be changed here. Chosen on a draft; validation reports conflicts.
 */
export function OntologyImportsSection({
  pack,
  version,
  editable,
}: Readonly<{
  pack: OntologyPack
  version: OntologyPackVersion
  editable: boolean
}>) {
  const { t } = useLocale()
  const packsQuery = useListSelectableOntologyPacksQuery(undefined, {
    skip: !editable && (version.imports?.length ?? 0) === 0,
  })
  const [save, state] = useUpdateOntologyDraftMutation()
  const current = version.imports ?? []
  const [chosen, setChosen] = useState<string[]>(current)
  const dirty =
    chosen.length !== current.length ||
    chosen.some((name) => !current.includes(name))
  const candidates = (packsQuery.data ?? []).filter(
    (item) => item.apiName !== pack.apiName
  )
  const label = (apiName: string) =>
    candidates.find((item) => item.apiName === apiName)?.displayName ?? apiName

  if (!editable && current.length === 0) return null

  async function submit() {
    try {
      await save({
        packId: pack.id,
        versionId: version.id,
        body: {
          operationalSpec: version.operationalSpec,
          notes: version.notes,
          imports: chosen,
        },
      }).unwrap()
      notify.success(t("ontology.imports.saved"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("ontology.saveFailed")))
    }
  }

  return (
    <section
      aria-labelledby="ontology-imports-title"
      className="space-y-3 rounded-lg border border-border bg-card p-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2
            className="flex items-center gap-2 text-sm font-semibold text-foreground"
            id="ontology-imports-title"
          >
            <Layers
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {t("ontology.imports.title")}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {t("ontology.imports.hint")}
          </p>
        </div>
        {editable ? (
          <Button
            disabled={!dirty || state.isLoading}
            onClick={() => void submit()}
            size="sm"
            type="button"
          >
            {state.isLoading ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : null}
            {t("common.save")}
          </Button>
        ) : null}
      </div>
      {editable ? (
        <div className="grid gap-2 sm:grid-cols-2">
          {candidates.map((item) => {
            const id = `ontology-import-${item.apiName}`
            const checked = chosen.includes(item.apiName)
            return (
              <label
                className="flex min-w-0 items-start gap-2 rounded-md border border-border p-2"
                htmlFor={id}
                key={item.packId}
              >
                <Checkbox
                  checked={checked}
                  disabled={!checked && chosen.length >= maxImports}
                  id={id}
                  onCheckedChange={(value) =>
                    setChosen((list) =>
                      value === true
                        ? [...list, item.apiName]
                        : list.filter((name) => name !== item.apiName)
                    )
                  }
                />
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-xs text-foreground">
                    {item.displayName}
                    {item.systemKey ? (
                      <Badge variant="secondary">
                        {t("ontology.system.badge")}
                      </Badge>
                    ) : null}
                  </span>
                  <code className="block truncate font-mono text-[11px] text-muted-foreground">
                    {item.apiName}
                  </code>
                </span>
              </label>
            )
          })}
          {packsQuery.isSuccess && candidates.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              {t("ontology.imports.none")}
            </p>
          ) : null}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {current.map((name) => (
            <Badge key={name} variant="outline">
              {label(name)}
            </Badge>
          ))}
        </div>
      )}
    </section>
  )
}
