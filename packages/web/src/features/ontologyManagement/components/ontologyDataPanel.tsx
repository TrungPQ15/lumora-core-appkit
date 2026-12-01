"use client"

import { useRef, useState, type ReactNode } from "react"
import {
  FileSpreadsheet,
  RefreshCw,
  RotateCw,
  Trash2,
  Upload,
} from "lucide-react"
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
  Card,
  CardContent,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Input,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  ontologyManagementApi,
  useDeleteOntologySourceMutation,
  useListOntologySourcesQuery,
  useReindexOntologySourceMutation,
  useUploadOntologySourceMutation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import {
  OntologySourceFileStatus,
  type OntologySourceFile,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import {
  formatFileSize,
  sourceFileAccept,
  sourceFileProblem,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyObjects"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

// Tinted success/warning badges fall below AA text contrast, so status uses an outline badge and a colored dot.
const statusDot = {
  [OntologySourceFileStatus.Indexed]: "bg-success",
  [OntologySourceFileStatus.Uploaded]: "bg-muted-foreground",
  [OntologySourceFileStatus.Failed]: "bg-destructive",
  [OntologySourceFileStatus.Queued]: "bg-warning",
  [OntologySourceFileStatus.Indexing]: "bg-info",
} as const

// While a file waits for the background indexer, the list refreshes itself.
const waitingStatuses: ReadonlySet<OntologySourceFileStatus> = new Set([
  OntologySourceFileStatus.Queued,
  OntologySourceFileStatus.Indexing,
])
export const sourcePollingMs = 3_000

function StatusBadge({
  dot,
  children,
}: Readonly<{ dot: string; children: ReactNode }>) {
  return (
    <Badge className="gap-1.5" variant="outline">
      <span aria-hidden="true" className={`size-1.5 rounded-full ${dot}`} />
      {children}
    </Badge>
  )
}

/** Source files of a pack: what the published bindings expect, what is uploaded, and how indexing went. */
export function OntologyDataPanel({
  packId,
  canEdit,
  hasPublished,
}: Readonly<{ packId: string; canEdit: boolean; hasPublished: boolean }>) {
  const { t, locale } = useLocale()
  // Polls only while the cached list has a file waiting for the background indexer.
  const cached =
    ontologyManagementApi.endpoints.listOntologySources.useQueryState(packId)
  const waiting = Boolean(
    cached.data?.files.some((file) => waitingStatuses.has(file.status))
  )
  const sources = useListOntologySourcesQuery(packId, {
    pollingInterval: waiting ? sourcePollingMs : 0,
  })
  const [upload, uploadState] = useUploadOntologySourceMutation()
  const [reindex, reindexState] = useReindexOntologySourceMutation()
  const [remove, removeState] = useDeleteOntologySourceMutation()
  const [confirmDelete, setConfirmDelete] = useState<OntologySourceFile | null>(
    null
  )
  const input = useRef<HTMLInputElement>(null)

  async function uploadFile(file: File | undefined) {
    if (!file) return
    const problem = sourceFileProblem(file)
    if (problem) {
      notify.error(t(`ontology.data.problem.${problem}`))
      return
    }
    try {
      const result = await upload({ packId, file }).unwrap()
      if (result.status === OntologySourceFileStatus.Failed)
        notify.error(
          fillMessage(t("ontology.data.uploadedWithErrors"), {
            name: result.fileName,
            errors: result.errorCount,
          })
        )
      else if (waitingStatuses.has(result.status))
        notify.info(
          fillMessage(t("ontology.data.queued"), { name: result.fileName })
        )
      else
        notify.success(
          fillMessage(t("ontology.data.uploaded"), {
            name: result.fileName,
            objects: result.objectCount,
            errors: result.errorCount,
          })
        )
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("ontology.data.uploadFailed")))
    }
  }

  async function reindexFile(file: OntologySourceFile) {
    try {
      const result = await reindex({ packId, fileId: file.id }).unwrap()
      notify.success(
        waitingStatuses.has(result.status)
          ? fillMessage(t("ontology.data.queued"), { name: result.fileName })
          : fillMessage(t("ontology.data.reindexed"), {
              name: result.fileName,
              objects: result.objectCount,
              errors: result.errorCount,
            })
      )
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("ontology.saveFailed")))
    }
  }

  async function deleteFile() {
    if (!confirmDelete) return
    try {
      await remove({ packId, fileId: confirmDelete.id }).unwrap()
      notify.success(
        fillMessage(t("ontology.data.deleted"), {
          name: confirmDelete.fileName,
        })
      )
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("ontology.saveFailed")))
    }
    setConfirmDelete(null)
  }

  if (sources.isLoading)
    return (
      <div
        className="flex items-center gap-2 py-4 text-sm text-muted-foreground"
        role="status"
      >
        <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
        {t("ontology.loading")}
      </div>
    )
  if (sources.isError || !sources.data) {
    return (
      <div className="space-y-2 py-4">
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(sources.error, t("ontology.loadFailed"))}
        </p>
        <Button
          onClick={() => void sources.refetch()}
          size="sm"
          type="button"
          variant="outline"
        >
          <RotateCw aria-hidden="true" />
          {t("ontology.retry")}
        </Button>
      </div>
    )
  }
  const { files, expected, objectCounts } = sources.data
  const busy = uploadState.isLoading || reindexState.isLoading

  return (
    <section aria-labelledby="ontology-data-heading" className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2
            className="text-sm font-semibold text-foreground"
            id="ontology-data-heading"
          >
            {t("ontology.data.title")}
          </h2>
          <p className="max-w-2xl text-xs text-muted-foreground">
            {t("ontology.data.hint")}
          </p>
        </div>
        {canEdit ? (
          <>
            <Input
              accept={sourceFileAccept}
              aria-label={t("ontology.data.upload")}
              className="hidden"
              disabled={busy}
              onChange={(event) => {
                void uploadFile(event.target.files?.[0])
                event.target.value = ""
              }}
              ref={input}
              type="file"
            />
            <Button
              disabled={busy}
              onClick={() => input.current?.click()}
              size="sm"
              type="button"
            >
              {uploadState.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : (
                <Upload aria-hidden="true" />
              )}
              {uploadState.isLoading
                ? t("ontology.data.uploading")
                : t("ontology.data.upload")}
            </Button>
          </>
        ) : null}
      </div>

      {!hasPublished ? (
        <p className="text-sm text-muted-foreground">
          {t("ontology.data.noPublished")}
        </p>
      ) : null}

      {expected.length > 0 ? (
        <Card>
          <CardContent className="space-y-2 py-3">
            <h3 className="text-xs font-semibold text-muted-foreground">
              {t("ontology.data.expected")}
            </h3>
            <ul className="space-y-1.5">
              {expected.map((item) => (
                <li
                  className="flex flex-wrap items-center gap-2 text-sm"
                  key={item.fileName}
                >
                  <FileSpreadsheet
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  <span className="font-medium text-foreground">
                    {item.fileName}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    →{" "}
                    {item.objectTypes
                      .map((type) => `${type} (${objectCounts[type] ?? 0})`)
                      .join(", ")}
                  </span>
                  <StatusBadge
                    dot={item.uploaded ? "bg-success" : "bg-warning"}
                  >
                    {t(
                      item.uploaded
                        ? "ontology.data.present"
                        : "ontology.data.missing"
                    )}
                  </StatusBadge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}

      {files.length === 0 ? (
        <p className="py-2 text-sm text-muted-foreground">
          {t("ontology.data.empty")}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("ontology.data.file")}</TableHead>
                <TableHead>{t("ontology.data.status")}</TableHead>
                <TableHead className="text-right">
                  {t("ontology.data.objects")}
                </TableHead>
                <TableHead className="text-right">
                  {t("ontology.data.errors")}
                </TableHead>
                <TableHead>{t("ontology.data.indexedAt")}</TableHead>
                <TableHead className="w-24">
                  <span className="sr-only">
                    {t("ontology.column.actions")}
                  </span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {files.map((file) => (
                <TableRow key={file.id}>
                  <TableCell>
                    <div className="font-medium text-foreground">
                      {file.fileName}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatFileSize(file.sizeBytes)}
                    </div>
                    {file.errors.length > 0 ? (
                      <IndexErrors file={file} />
                    ) : null}
                  </TableCell>
                  <TableCell>
                    <StatusBadge dot={statusDot[file.status]}>
                      {t(`ontology.data.statusValue.${file.status}`)}
                    </StatusBadge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {file.objectCount.toLocaleString(locale)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {file.errorCount.toLocaleString(locale)}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {file.indexedAt
                      ? new Date(file.indexedAt).toLocaleString(locale)
                      : "—"}
                  </TableCell>
                  <TableCell>
                    {canEdit ? (
                      <div className="flex justify-end gap-1">
                        <Button
                          aria-label={`${t("ontology.data.reindex")}: ${file.fileName}`}
                          disabled={busy || !hasPublished}
                          onClick={() => void reindexFile(file)}
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                        >
                          <RotateCw aria-hidden="true" />
                        </Button>
                        <Button
                          aria-label={`${t("ontology.delete")}: ${file.fileName}`}
                          disabled={busy}
                          onClick={() => setConfirmDelete(file)}
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                        >
                          <Trash2 aria-hidden="true" />
                        </Button>
                      </div>
                    ) : null}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <AlertDialog
        onOpenChange={(open) => {
          if (!open && !removeState.isLoading) setConfirmDelete(null)
        }}
        open={confirmDelete !== null}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {fillMessage(t("ontology.data.deleteTitle"), {
                name: confirmDelete?.fileName ?? "",
              })}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("ontology.data.deleteDescription")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={removeState.isLoading}>
              {t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={removeState.isLoading}
              loading={removeState.isLoading}
              onClick={() => void deleteFile()}
              variant="destructive"
            >
              {t("ontology.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}

function IndexErrors({ file }: Readonly<{ file: OntologySourceFile }>) {
  const { t } = useLocale()
  return (
    <Collapsible>
      <CollapsibleTrigger className="mt-1 text-xs font-medium text-destructive underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
        {fillMessage(t("ontology.data.showErrors"), { count: file.errorCount })}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="mt-1 max-h-48 space-y-0.5 overflow-y-auto text-xs text-muted-foreground">
          {file.errors.map((error, index) => (
            <li key={`${error.sheet ?? ""}-${error.row ?? ""}-${index}`}>
              {error.sheet || error.row ? (
                <span className="font-mono">
                  {[
                    error.sheet,
                    error.row
                      ? fillMessage(t("ontology.data.row"), { row: error.row })
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                  :{" "}
                </span>
              ) : null}
              {error.message}
            </li>
          ))}
        </ul>
        {file.errorCount > file.errors.length ? (
          <p className="text-xs text-muted-foreground">
            {fillMessage(t("ontology.data.moreErrors"), {
              count: file.errorCount - file.errors.length,
            })}
          </p>
        ) : null}
      </CollapsibleContent>
    </Collapsible>
  )
}
