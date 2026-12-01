"use client"

import { useState } from "react"
import { RefreshCw, RotateCcw, Sparkles } from "lucide-react"
import {
  Badge,
  Button,
  Card,
  CardContent,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useApplyLumoraDefaultMutation,
  useGetLumoraDefaultQuery,
  useRestoreLumoraDefaultMutation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import type { LumoraDefaultItem } from "@trungpq15/lumora-ai-sdk"
import { OntologyDefinitionKind } from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { kindLabels } from "./definitionEditorDialog"

const changeLabels: Record<string, MessageKey> = {
  Added: "ontology.lumora.change.added",
  Changed: "ontology.lumora.change.changed",
  Removed: "ontology.lumora.change.removed",
}

/**
 * Phase 24 (owner feedback, 2026-11-25): a Lumora pack is a default the owner may customize. This card says whether the
 * pack still follows Lumora's default, lists what was customized (each item restorable), and offers Lumora's update,
 * merged so the pack's own changes stay. Applying or restoring makes a draft to review and publish.
 */
export function LumoraDefaultCard({
  packId,
  editable,
  onDraft,
}: Readonly<{
  packId: string
  editable: boolean
  onDraft: (versionId: string) => void
}>) {
  const { t } = useLocale()
  const statusQuery = useGetLumoraDefaultQuery(packId)
  const [apply, applyState] = useApplyLumoraDefaultMutation()
  const [restore, restoreState] = useRestoreLumoraDefaultMutation()
  const [conflicts, setConflicts] = useState<readonly LumoraDefaultItem[]>([])
  const busy = applyState.isLoading || restoreState.isLoading
  const status = statusQuery.data

  const label = (item: LumoraDefaultItem) => {
    if (item.key === "spec") return t("ontology.lumora.item.spec")
    if (item.key === "imports") return t("ontology.lumora.item.imports")
    const kind = item.kind as OntologyDefinitionKind | null
    return kind && kindLabels[kind]
      ? `${t(kindLabels[kind])}: ${item.name}`
      : item.name
  }

  async function run(
    action: () => Promise<{
      versionId: string
      number: number
      conflicts: readonly LumoraDefaultItem[]
    }>,
    success: string
  ) {
    try {
      const result = await action()
      setConflicts(result.conflicts)
      onDraft(result.versionId)
      notify.success(fillMessage(success, { number: result.number }))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("ontology.saveFailed")))
    }
  }

  if (statusQuery.isError)
    return (
      <p className="text-sm text-destructive" role="alert">
        {getApiErrorMessage(statusQuery.error, t("ontology.loadFailed"))}
      </p>
    )
  if (!status) return null
  return (
    <Card className="gap-3 py-4">
      <CardContent className="space-y-3 px-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
              {t("ontology.lumora.title")}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("ontology.lumora.hint")}
            </p>
          </div>
          {editable && !status.followsDefault ? (
            <Button
              disabled={busy}
              onClick={() =>
                void run(
                  () => restore({ packId }).unwrap(),
                  t("ontology.lumora.restoredAll")
                )
              }
              size="sm"
              type="button"
              variant="outline"
            >
              <RotateCcw aria-hidden="true" />
              {t("ontology.lumora.restoreAll")}
            </Button>
          ) : null}
        </div>

        {status.updateAvailable ? (
          <div className="space-y-2 rounded-md border border-primary/30 bg-primary/5 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-foreground">
                {fillMessage(t("ontology.lumora.updateAvailable"), {
                  count: status.updateChanges.length,
                })}
              </p>
              {editable ? (
                <Button
                  disabled={busy}
                  onClick={() =>
                    void run(
                      () => apply(packId).unwrap(),
                      t("ontology.lumora.applied")
                    )
                  }
                  size="sm"
                  type="button"
                >
                  {applyState.isLoading ? (
                    <RefreshCw aria-hidden="true" className="animate-spin" />
                  ) : null}
                  {t("ontology.lumora.apply")}
                </Button>
              ) : null}
            </div>
            <p className="text-xs text-muted-foreground">
              {t("ontology.lumora.applyHint")}
            </p>
            <ItemList items={status.updateChanges} label={label} />
          </div>
        ) : null}

        {conflicts.length > 0 ? (
          <div
            className="space-y-2 rounded-md border border-warning/40 bg-warning/10 p-3"
            role="status"
          >
            <p className="text-sm text-foreground">
              {fillMessage(t("ontology.lumora.conflicts"), {
                count: conflicts.length,
              })}
            </p>
            <ItemList items={conflicts} label={label} />
          </div>
        ) : null}

        {status.followsDefault ? (
          <p className="text-sm text-foreground">
            {t("ontology.lumora.follows")}
          </p>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-foreground">
              {fillMessage(t("ontology.lumora.customized"), {
                count: status.customized.length,
              })}
            </p>
            <ul className="divide-y divide-border rounded-md border border-border">
              {status.customized.map((item) => (
                <li
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                  key={item.key}
                >
                  <span className="flex min-w-0 items-center gap-2 text-sm text-foreground">
                    <span className="truncate">{label(item)}</span>
                    <Badge variant="outline">
                      {t(
                        changeLabels[item.change] ??
                          "ontology.lumora.change.changed"
                      )}
                    </Badge>
                  </span>
                  {editable ? (
                    <Button
                      disabled={busy}
                      onClick={() =>
                        void run(
                          () => restore({ packId, key: item.key }).unwrap(),
                          t("ontology.lumora.restored")
                        )
                      }
                      size="sm"
                      type="button"
                      variant="ghost"
                    >
                      <RotateCcw aria-hidden="true" />
                      {t("ontology.lumora.restore")}
                    </Button>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        )}
        {status.hasDraft ? (
          <p className="text-xs text-muted-foreground">
            {t("ontology.lumora.draftNote")}
          </p>
        ) : null}
      </CardContent>
    </Card>
  )
}

function ItemList({
  items,
  label,
}: Readonly<{
  items: readonly LumoraDefaultItem[]
  label: (item: LumoraDefaultItem) => string
}>) {
  const { t } = useLocale()
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item.key}>
          <Badge variant="secondary">
            {label(item)} ·{" "}
            {t(changeLabels[item.change] ?? "ontology.lumora.change.changed")}
          </Badge>
        </li>
      ))}
    </ul>
  )
}
