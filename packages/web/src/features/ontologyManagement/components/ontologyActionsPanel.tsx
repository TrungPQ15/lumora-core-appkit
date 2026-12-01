"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  RotateCcw,
  RotateCw,
} from "lucide-react"
import { ActionProposalCard } from "@trungpq15/lumora-ai-ui"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  Button,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useDecideOntologyProposalMutation,
  useListOntologyActionLogQuery,
  useListOntologyProposalsQuery,
  useRevertOntologyActionMutation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import {
  OntologyActionLogKind,
  OntologyActionProposalStatus,
  type ActionLogEntry,
  type ActionProposal,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import { describeEdit } from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyActions"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

/** Pending approval requests and the pack's action log with revert. */
export function OntologyActionsPanel({ packId }: Readonly<{ packId: string }>) {
  return (
    <div className="space-y-6">
      <PendingApprovals packId={packId} />
      <ActionLog packId={packId} />
    </div>
  )
}

function PendingApprovals({ packId }: Readonly<{ packId: string }>) {
  const { t } = useLocale()
  const query = useListOntologyProposalsQuery({
    packId,
    status: OntologyActionProposalStatus.Pending,
  })
  const [decide, state] = useDecideOntologyProposalMutation()
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function run(proposal: ActionProposal, approve: boolean) {
    setErrors((current) => ({ ...current, [proposal.id]: "" }))
    try {
      await decide({ proposal, approve }).unwrap()
      notify.success(
        fillMessage(
          t(
            approve ? "ontology.actions.approved" : "ontology.actions.rejected"
          ),
          { summary: proposal.summary }
        )
      )
    } catch (failure: unknown) {
      setErrors((current) => ({
        ...current,
        [proposal.id]: getApiErrorMessage(
          failure,
          t("ontology.actions.failed")
        ),
      }))
    }
  }

  return (
    <section aria-labelledby="ontology-approvals-heading" className="space-y-2">
      <div className="space-y-1">
        <h2
          className="text-sm font-semibold text-foreground"
          id="ontology-approvals-heading"
        >
          {t("ontology.actions.pendingTitle")}
        </h2>
        <p className="text-xs text-muted-foreground">
          {t("ontology.actions.pendingHint")}
        </p>
      </div>
      {query.isLoading ? (
        <p className="text-sm text-muted-foreground" role="status">
          {t("ontology.loading")}
        </p>
      ) : query.isError ? (
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(query.error, t("ontology.loadFailed"))}
        </p>
      ) : !query.data?.length ? (
        <p className="text-sm text-muted-foreground">
          {t("ontology.actions.noPending")}
        </p>
      ) : (
        <div className="grid gap-2 lg:grid-cols-2">
          {query.data.map((proposal) => (
            <ActionProposalCard
              busy={
                state.isLoading &&
                state.originalArgs?.proposal.id === proposal.id
              }
              detail={
                proposal.requestedByName
                  ? fillMessage(t("ontology.actions.requestedBy"), {
                      name: proposal.requestedByName,
                    })
                  : undefined
              }
              error={errors[proposal.id] || null}
              key={proposal.id}
              labels={{
                proposedAction: t("ontology.actions.approvalRequest"),
                approve: t("chat.action.approve"),
                confirm: t("chat.action.confirm"),
                reject: t("chat.action.reject"),
                withdraw: t("chat.action.withdraw"),
                waitingForOwner: t("chat.action.waitingForOwner"),
                waitingForYou: t("chat.action.waitingForYou"),
                status: {
                  [OntologyActionProposalStatus.Pending]: t(
                    "ontology.actions.status.Pending"
                  ),
                  [OntologyActionProposalStatus.Applied]: t(
                    "ontology.actions.status.Applied"
                  ),
                  [OntologyActionProposalStatus.Rejected]: t(
                    "ontology.actions.status.Rejected"
                  ),
                  [OntologyActionProposalStatus.Expired]: t(
                    "ontology.actions.status.Expired"
                  ),
                  [OntologyActionProposalStatus.Failed]: t(
                    "ontology.actions.status.Failed"
                  ),
                  [OntologyActionProposalStatus.Cancelled]: t(
                    "ontology.actions.status.Cancelled"
                  ),
                },
              }}
              onConfirm={(item) => void run(item, true)}
              onReject={(item) => void run(item, false)}
              proposal={proposal}
            />
          ))}
        </div>
      )}
    </section>
  )
}

function ActionLog({ packId }: Readonly<{ packId: string }>) {
  const { t, locale } = useLocale()
  const [pages, setPages] = useState<string[]>([])
  const query = useListOntologyActionLogQuery({ packId, before: pages.at(-1) })
  const [revert, revertState] = useRevertOntologyActionMutation()
  const [confirm, setConfirm] = useState<ActionLogEntry | null>(null)

  async function revertEntry() {
    if (!confirm) return
    try {
      await revert({ packId, entryId: confirm.id }).unwrap()
      notify.success(
        fillMessage(t("ontology.actions.revertedNotice"), {
          summary: confirm.summary,
        })
      )
    } catch (failure: unknown) {
      notify.error(getApiErrorMessage(failure, t("ontology.actions.failed")))
    }
    setConfirm(null)
  }

  return (
    <section aria-labelledby="ontology-log-heading" className="space-y-2">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="space-y-1">
          <h2
            className="text-sm font-semibold text-foreground"
            id="ontology-log-heading"
          >
            {t("ontology.actions.logTitle")}
          </h2>
          <p className="text-xs text-muted-foreground">
            {t("ontology.actions.logHint")}
          </p>
        </div>
        <Button
          aria-label={t("ontology.actions.refreshLog")}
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
          className="flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
          {t("ontology.loading")}
        </div>
      ) : query.isError || !query.data ? (
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(query.error, t("ontology.loadFailed"))}
        </p>
      ) : query.data.entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {t("ontology.actions.noLog")}
        </p>
      ) : (
        <>
          <ol
            aria-busy={query.isFetching}
            className="divide-y divide-border rounded-md border border-border"
          >
            {query.data.entries.map((entry) => (
              <li
                className="flex flex-col gap-2 p-3 sm:flex-row sm:items-start sm:justify-between"
                key={entry.id}
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-sm font-medium text-foreground">
                      {entry.summary}
                    </span>
                    {entry.kind === OntologyActionLogKind.Revert ? (
                      <Badge variant="outline">
                        {t("ontology.actions.kind.Revert")}
                      </Badge>
                    ) : null}
                    {entry.reverted ? (
                      <Badge variant="outline">
                        {t("ontology.actions.reverted")}
                      </Badge>
                    ) : null}
                    {entry.agentId ? (
                      <Badge variant="outline">
                        {t("ontology.actions.byAgent")}
                      </Badge>
                    ) : null}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <time dateTime={entry.createdAt}>
                      {new Date(entry.createdAt).toLocaleString(locale)}
                    </time>
                    {" · "}
                    {entry.requestedByName ?? t("ontology.actions.someone")}
                    {entry.approvedByName
                      ? ` · ${fillMessage(t("ontology.actions.approvedBy"), { name: entry.approvedByName })}`
                      : ""}
                  </p>
                  <ul
                    aria-label={t("ontology.actions.column.changes")}
                    className="space-y-0.5 break-words font-mono text-xs text-muted-foreground"
                  >
                    {entry.edits.flatMap((edit) => {
                      const head = `${edit.objectType} ${edit.primaryKey}${edit.operation === "Modified" ? "" : ` (${t(`ontology.actions.operation.${edit.operation}`)})`}`
                      return [
                        <li
                          className="text-foreground"
                          key={`${edit.objectType}-${edit.primaryKey}`}
                        >
                          {head}
                        </li>,
                        ...describeEdit(edit)
                          .slice(0, 4)
                          .map((line) => (
                            <li
                              key={`${edit.objectType}-${edit.primaryKey}-${line}`}
                            >
                              {line}
                            </li>
                          )),
                      ]
                    })}
                  </ul>
                </div>
                {entry.canRevert ? (
                  <Button
                    aria-label={`${t("ontology.actions.revert")}: ${entry.summary}`}
                    className="self-start"
                    disabled={revertState.isLoading}
                    onClick={() => setConfirm(entry)}
                    size="sm"
                    type="button"
                    variant="outline"
                  >
                    <RotateCcw aria-hidden="true" />
                    {t("ontology.actions.revert")}
                  </Button>
                ) : null}
              </li>
            ))}
          </ol>
          <nav
            aria-label={t("ontology.actions.logPages")}
            className="flex justify-end gap-2"
          >
            <Button
              disabled={pages.length === 0 || query.isFetching}
              onClick={() => setPages((current) => current.slice(0, -1))}
              size="sm"
              type="button"
              variant="outline"
            >
              <ChevronLeft aria-hidden="true" />
              {t("ontology.actions.newer")}
            </Button>
            <Button
              disabled={!query.data.nextBefore || query.isFetching}
              onClick={() => {
                const next = query.data?.nextBefore
                if (next) setPages((current) => [...current, next])
              }}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("ontology.actions.older")}
              <ChevronRight aria-hidden="true" />
            </Button>
          </nav>
        </>
      )}

      <AlertDialog
        onOpenChange={(open) => {
          if (!open && !revertState.isLoading) setConfirm(null)
        }}
        open={confirm !== null}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {fillMessage(t("ontology.actions.revertTitle"), {
                summary: confirm?.summary ?? "",
              })}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("ontology.actions.revertDescription")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={revertState.isLoading}>
              {t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={revertState.isLoading}
              loading={revertState.isLoading}
              onClick={() => void revertEntry()}
              variant="destructive"
            >
              {t("ontology.actions.revert")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}
