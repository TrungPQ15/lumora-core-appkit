"use client"

import {
  anyPending,
  pollWhilePending,
} from "@trungpq15/lumora-core-web/shared/api/pendingPolling"
import { useState } from "react"
import { Play, RefreshCw } from "lucide-react"
import {
  Badge,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  ontologyManagementApi,
  useListOntologyAutomationsQuery,
  useListOntologyConnectorSyncsQuery,
  useRunOntologyAutomationMutation,
  useSyncOntologyConnectorsMutation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const statusVariant: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  Succeeded: "default",
  Queued: "outline",
  Running: "secondary",
  Failed: "destructive",
  Skipped: "outline",
  Indexed: "default",
  Indexing: "secondary",
  Uploaded: "outline",
}

/** The published version's automations and their run log (Phase 8). Owners can run a scheduled automation now. */
const pendingAutomationStatuses: ReadonlySet<string> = new Set([
  "Queued",
  "Running",
])
const pendingSyncStatuses: ReadonlySet<string> = new Set(["Queued", "Indexing"])

export function OntologyAutomationsPanel({
  packId,
}: Readonly<{ packId: string }>) {
  const { t, locale } = useLocale()
  // Runs are written in the background: the log is asked for again only while a run is queued or running, and when the
  // tab comes back into view (for scheduled runs that started meanwhile).
  const cached =
    ontologyManagementApi.endpoints.listOntologyAutomations.useQueryState(
      packId
    )
  const query = useListOntologyAutomationsQuery(packId, {
    ...pollWhilePending(
      anyPending(cached.data?.runs, pendingAutomationStatuses),
      10_000
    ),
    refetchOnFocus: true,
  })
  const [runNow, running] = useRunOntologyAutomationMutation()
  const [error, setError] = useState("")

  async function start(automation: string, name: string) {
    setError("")
    try {
      await runNow({ packId, automation }).unwrap()
      notify.success(fillMessage(t("ontology.automations.queued"), { name }))
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("ontology.automations.failed")))
    }
  }

  if (query.isLoading)
    return (
      <p
        className="flex items-center gap-2 text-sm text-muted-foreground"
        role="status"
      >
        <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
        {t("ontology.loading")}
      </p>
    )
  if (query.isError || !query.data)
    return (
      <p className="text-sm text-destructive" role="alert">
        {getApiErrorMessage(query.error, t("ontology.loadFailed"))}
      </p>
    )
  const { automations, runs, canRun } = query.data
  const time = (value: string | null) =>
    value ? new Date(value).toLocaleString(locale) : "—"
  return (
    <div className="space-y-6">
      <section aria-labelledby="automations-heading" className="space-y-2">
        <h2
          className="text-sm font-semibold text-foreground"
          id="automations-heading"
        >
          {t("ontology.automations.title")}
        </h2>
        <p className="text-xs text-muted-foreground">
          {t("ontology.automations.hint")}
        </p>
        {error ? (
          <p className="text-xs text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        {automations.length === 0 ? (
          <p className="py-2 text-sm text-muted-foreground">
            {t("ontology.automations.none")}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("ontology.automations.name")}</TableHead>
                  <TableHead>{t("ontology.automations.trigger")}</TableHead>
                  <TableHead>{t("ontology.automations.effect")}</TableHead>
                  <TableHead>{t("ontology.automations.nextRun")}</TableHead>
                  <TableHead className="w-28">
                    <span className="sr-only">
                      {t("ontology.column.actions")}
                    </span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {automations.map((automation) => (
                  <TableRow key={automation.apiName}>
                    <TableCell>
                      <span className="text-sm text-foreground">
                        {automation.displayName}
                      </span>
                      {!automation.enabled ? (
                        <Badge className="ml-2" variant="outline">
                          {t("ontology.automations.off")}
                        </Badge>
                      ) : null}
                      <code className="block font-mono text-xs text-muted-foreground">
                        {automation.apiName}
                      </code>
                    </TableCell>
                    <TableCell className="text-xs">
                      {t(
                        `ontology.automations.trigger.${automation.triggerKind}`
                      )}
                      {automation.cron ? (
                        <code className="ml-1 font-mono">
                          {automation.cron}
                        </code>
                      ) : null}
                    </TableCell>
                    <TableCell className="text-xs">
                      {t(
                        `ontology.automations.effect.${automation.effectKind}`
                      )}
                    </TableCell>
                    <TableCell className="text-xs">
                      {time(automation.nextRunAt)}
                    </TableCell>
                    <TableCell>
                      {canRun &&
                      automation.triggerKind === "Schedule" &&
                      automation.enabled ? (
                        <Button
                          disabled={running.isLoading}
                          onClick={() =>
                            start(automation.apiName, automation.displayName)
                          }
                          size="sm"
                          type="button"
                          variant="outline"
                        >
                          <Play aria-hidden="true" />
                          {t("ontology.automations.runNow")}
                        </Button>
                      ) : null}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>
      <section aria-labelledby="automation-runs-heading" className="space-y-2">
        <h2
          className="text-sm font-semibold text-foreground"
          id="automation-runs-heading"
        >
          {t("ontology.automations.runs")}
        </h2>
        {runs.length === 0 ? (
          <p className="py-2 text-sm text-muted-foreground">
            {t("ontology.automations.noRuns")}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("ontology.automations.when")}</TableHead>
                  <TableHead>{t("ontology.automations.name")}</TableHead>
                  <TableHead>{t("ontology.automations.cause")}</TableHead>
                  <TableHead>{t("ontology.automations.status")}</TableHead>
                  <TableHead>{t("ontology.automations.detail")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {runs.map((run) => (
                  <TableRow key={run.id}>
                    <TableCell className="whitespace-nowrap text-xs">
                      <time dateTime={run.createdAt}>
                        {time(run.createdAt)}
                      </time>
                    </TableCell>
                    <TableCell className="text-xs">
                      {run.displayName ?? run.automation}
                    </TableCell>
                    <TableCell className="text-xs">
                      {run.objectType && run.objectKey
                        ? `${run.objectType} ${run.objectKey}`
                        : run.scheduledFor
                          ? fillMessage(
                              t("ontology.automations.scheduledFor"),
                              { time: time(run.scheduledFor) }
                            )
                          : t(
                              `ontology.automations.trigger.${run.triggerKind}`
                            )}
                      {run.depth > 0 ? (
                        <span className="ml-1 text-muted-foreground">
                          ·{" "}
                          {fillMessage(t("ontology.automations.depth"), {
                            depth: run.depth,
                          })}
                        </span>
                      ) : null}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[run.status] ?? "outline"}>
                        {t(`ontology.automations.status.${run.status}`)}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-80 text-xs text-muted-foreground">
                      {run.errorMessage ?? "—"}
                      {run.attempts > 1 ? (
                        <span className="ml-1">
                          ·{" "}
                          {fillMessage(t("ontology.automations.attempts"), {
                            count: run.attempts,
                          })}
                        </span>
                      ) : null}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>
    </div>
  )
}

/** External object types read from tenant connectors, with their sync state (Phase 8). Editors can sync now. */
export function OntologyConnectorSyncs({
  packId,
  canEdit,
}: Readonly<{ packId: string; canEdit: boolean }>) {
  const { t, locale } = useLocale()
  const cached =
    ontologyManagementApi.endpoints.listOntologyConnectorSyncs.useQueryState(
      packId
    )
  const query = useListOntologyConnectorSyncsQuery(packId, {
    ...pollWhilePending(anyPending(cached.data, pendingSyncStatuses), 15_000),
    refetchOnFocus: true,
  })
  const [syncNow, syncing] = useSyncOntologyConnectorsMutation()
  const [error, setError] = useState("")
  if (!query.data || query.data.length === 0) return null

  async function sync() {
    setError("")
    try {
      await syncNow(packId).unwrap()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("ontology.connectors.failed")))
    }
  }

  return (
    <section aria-labelledby="connector-syncs-heading" className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2
            className="text-sm font-semibold text-foreground"
            id="connector-syncs-heading"
          >
            {t("ontology.connectors.title")}
          </h2>
          <p className="text-xs text-muted-foreground">
            {t("ontology.connectors.hint")}
          </p>
        </div>
        {canEdit ? (
          <Button
            disabled={syncing.isLoading}
            onClick={sync}
            size="sm"
            type="button"
            variant="outline"
          >
            <RefreshCw
              aria-hidden="true"
              className={syncing.isLoading ? "animate-spin" : undefined}
            />
            {t("ontology.connectors.syncNow")}
          </Button>
        ) : null}
      </div>
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("ontology.field.objectType")}</TableHead>
              <TableHead>{t("ontology.connectors.source")}</TableHead>
              <TableHead>{t("ontology.automations.status")}</TableHead>
              <TableHead>{t("ontology.connectors.objects")}</TableHead>
              <TableHead>{t("ontology.connectors.synced")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {query.data.map((sync) => (
              <TableRow key={sync.objectType}>
                <TableCell>
                  <code className="font-mono text-xs">{sync.objectType}</code>
                </TableCell>
                <TableCell className="text-xs">
                  <code className="font-mono">
                    {sync.connector}
                    {sync.path ? `/${sync.path.replace(/^\//, "")}` : ""}
                  </code>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[sync.status] ?? "outline"}>
                    {t(`ontology.connectors.status.${sync.status}`)}
                  </Badge>
                  {!sync.currentVersion && sync.syncedAt ? (
                    <span className="ml-1 text-xs text-muted-foreground">
                      {t("ontology.connectors.olderVersion")}
                    </span>
                  ) : null}
                </TableCell>
                <TableCell className="text-xs">
                  {sync.objectCount}
                  {sync.errorCount > 0 ? (
                    <span className="ml-1 text-destructive">
                      ·{" "}
                      {fillMessage(t("ontology.connectors.errors"), {
                        count: sync.errorCount,
                      })}
                    </span>
                  ) : null}
                  {sync.errorMessage ? (
                    <span className="block text-muted-foreground">
                      {sync.errorMessage}
                    </span>
                  ) : null}
                </TableCell>
                <TableCell className="whitespace-nowrap text-xs">
                  {sync.syncedAt
                    ? new Date(sync.syncedAt).toLocaleString(locale)
                    : "—"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  )
}
