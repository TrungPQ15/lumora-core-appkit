"use client"

import { useRef, useState } from "react"
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  RefreshCw,
  Sparkles,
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
  Button,
  Input,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useDeleteOntologyModelFileMutation,
  useGetOntologyModelFilesQuery,
  useRegenerateOntologySpecMutation,
  useUploadOntologyModelFileMutation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import {
  OntologyModelFileKind,
  type OntologyModelFiles,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { SectionFrame } from "./ontologyModelSections"
import { OntologyIssueList } from "./ontologyIssueList"

const sizeLabel = (bytes: number) =>
  bytes < 1024
    ? `${bytes} B`
    : bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(1)} KB`
      : `${(bytes / 1024 / 1024).toFixed(1)} MB`

/** Settings (Phase 12): the ontology model (OWL/Turtle) and its R2RML mapping. An upload rebuilds the draft version. */
export function OntologySettingsSection({
  packId,
  canEdit,
}: Readonly<{ packId: string; canEdit: boolean }>) {
  const { t, locale } = useLocale()
  const query = useGetOntologyModelFilesQuery(packId)
  const [upload, uploadState] = useUploadOntologyModelFileMutation()
  const [remove, removeState] = useDeleteOntologyModelFileMutation()
  const [regenerate, regenerateState] = useRegenerateOntologySpecMutation()
  const [result, setResult] = useState<OntologyModelFiles | null>(null)
  const [confirm, setConfirm] = useState<OntologyModelFileKind | null>(null)
  const files = query.data
  const busy =
    uploadState.isLoading || removeState.isLoading || regenerateState.isLoading

  async function send(kind: OntologyModelFileKind, file: File | undefined) {
    if (!file) return
    try {
      const response = await upload({ packId, kind, file }).unwrap()
      setResult(response)
      notify.success(
        t(
          kind === OntologyModelFileKind.Model
            ? "ontology.settings.modelUploaded"
            : "ontology.settings.mappingUploaded"
        )
      )
    } catch (error: unknown) {
      notify.error(
        getApiErrorMessage(error, t("ontology.settings.uploadFailed"))
      )
    }
  }

  async function confirmRemove() {
    if (!confirm) return
    try {
      setResult(await remove({ packId, kind: confirm }).unwrap())
      notify.success(t("ontology.settings.removed"))
    } catch (error: unknown) {
      notify.error(
        getApiErrorMessage(error, t("ontology.settings.uploadFailed"))
      )
    }
    setConfirm(null)
  }

  if (query.isLoading)
    return (
      <div
        className="flex items-center gap-2 text-sm text-muted-foreground"
        role="status"
      >
        <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
        {t("ontology.loading")}
      </div>
    )
  if (query.isError || !files) {
    return (
      <div
        className="flex items-center justify-between gap-3 text-sm text-destructive"
        role="alert"
      >
        <span>{getApiErrorMessage(query.error, t("ontology.loadFailed"))}</span>
        <Button
          onClick={() => void query.refetch()}
          size="sm"
          type="button"
          variant="outline"
        >
          {t("ontology.retry")}
        </Button>
      </div>
    )
  }
  const summary = files.summary
  return (
    <SectionFrame title={t("ontology.settings.title")}>
      <p className="text-xs text-muted-foreground">
        {t("ontology.settings.hint")}
      </p>
      <div className="divide-y divide-border rounded-md border border-border">
        <FileRow
          busy={busy}
          canEdit={canEdit}
          description={t("ontology.settings.modelHint")}
          file={files.model}
          onRemove={() => setConfirm(OntologyModelFileKind.Model)}
          onUpload={(file) => void send(OntologyModelFileKind.Model, file)}
          title={t("ontology.settings.modelFile")}
        >
          {summary ? (
            <p className="flex items-center gap-1.5 text-xs text-success">
              <CheckCircle2 aria-hidden="true" className="size-3.5" />
              {fillMessage(t("ontology.settings.modelRead"), {
                types: summary.objectTypes,
                links: summary.linkTypes,
                properties: summary.properties,
                valueTypes: summary.valueTypes,
              })}
              {summary.ontologyLabel
                ? ` · ${summary.ontologyLabel}${summary.ontologyVersion ? ` ${summary.ontologyVersion}` : ""}`
                : ""}
            </p>
          ) : null}
          {summary?.repairedTexts ? (
            <p className="text-xs text-muted-foreground">
              {fillMessage(t("ontology.settings.repaired"), {
                count: summary.repairedTexts,
              })}
            </p>
          ) : null}
        </FileRow>
        <FileRow
          busy={busy || !files.model}
          canEdit={canEdit}
          description={t("ontology.settings.mappingHint")}
          disabledReason={
            files.model ? null : t("ontology.settings.modelFirst")
          }
          file={files.mapping}
          onRemove={() => setConfirm(OntologyModelFileKind.Mapping)}
          onUpload={(file) => void send(OntologyModelFileKind.Mapping, file)}
          title={t("ontology.settings.mappingFile")}
        >
          {summary ? (
            <p
              className={`flex items-center gap-1.5 text-xs ${summary.boundObjectTypes === summary.objectTypes ? "text-success" : "text-warning"}`}
            >
              {summary.boundObjectTypes === summary.objectTypes ? (
                <CheckCircle2 aria-hidden="true" className="size-3.5" />
              ) : (
                <AlertTriangle aria-hidden="true" className="size-3.5" />
              )}
              {fillMessage(t("ontology.settings.bound"), {
                bound: summary.boundObjectTypes,
                total: summary.objectTypes,
                unbound: summary.objectTypes - summary.boundObjectTypes,
              })}
            </p>
          ) : null}
        </FileRow>
      </div>
      {files.model && files.specGeneration ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border p-3">
          <div className="space-y-0.5">
            <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              <Sparkles aria-hidden="true" className="size-4 text-primary" />
              {t("ontology.spec.title")}
            </p>
            <p
              className={`text-xs ${files.specGeneration.status === "KeptEdited" ? "text-warning" : "text-muted-foreground"}`}
            >
              {fillMessage(
                t(
                  files.specGeneration.status === "KeptEdited"
                    ? "ontology.spec.keptEdited"
                    : "ontology.spec.generated"
                ),
                {
                  date: new Intl.DateTimeFormat(locale, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(files.specGeneration.at)),
                }
              )}
            </p>
          </div>
          {canEdit ? (
            <Button
              disabled={busy}
              loading={regenerateState.isLoading}
              onClick={() =>
                void (async () => {
                  try {
                    setResult(await regenerate(packId).unwrap())
                    notify.success(t("ontology.spec.regenerated"))
                  } catch (error: unknown) {
                    notify.error(
                      getApiErrorMessage(
                        error,
                        t("ontology.settings.uploadFailed")
                      )
                    )
                  }
                })()
              }
              size="sm"
              type="button"
              variant="outline"
            >
              {t("ontology.spec.regenerate")}
            </Button>
          ) : null}
        </div>
      ) : null}
      {summary?.warnings.length ? (
        <details className="rounded-md border border-border p-3 text-xs">
          <summary className="cursor-pointer font-medium text-warning">
            {fillMessage(t("ontology.settings.warnings"), {
              count: summary.warnings.length,
            })}
          </summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
            {summary.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </details>
      ) : null}
      {result?.validation && result.validation.issues.length > 0 ? (
        <OntologyIssueList validation={result.validation} />
      ) : null}

      <AlertDialog
        onOpenChange={(open) => {
          if (!open && !busy) setConfirm(null)
        }}
        open={confirm !== null}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t(
                confirm === OntologyModelFileKind.Model
                  ? "ontology.settings.removeModelTitle"
                  : "ontology.settings.removeMappingTitle"
              )}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t(
                confirm === OntologyModelFileKind.Model
                  ? "ontology.settings.removeModelDescription"
                  : "ontology.settings.removeMappingDescription"
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={busy}>
              {t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={busy}
              loading={removeState.isLoading}
              onClick={() => void confirmRemove()}
              variant="destructive"
            >
              {t("ontology.settings.remove")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SectionFrame>
  )
}

function FileRow({
  title,
  description,
  file,
  canEdit,
  busy,
  disabledReason = null,
  onUpload,
  onRemove,
  children,
}: Readonly<{
  title: string
  description: string
  file: OntologyModelFiles["model"]
  canEdit: boolean
  busy: boolean
  disabledReason?: string | null
  onUpload: (file: File | undefined) => void
  onRemove: () => void
  children?: React.ReactNode
}>) {
  const { t, locale } = useLocale()
  const input = useRef<HTMLInputElement>(null)
  const date = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  })
  return (
    <div className="grid gap-3 p-4 md:grid-cols-[16rem_1fr]">
      <div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-muted/30 p-3">
          {file ? (
            <div className="flex min-w-0 items-center gap-3">
              <FileText
                aria-hidden="true"
                className="size-5 shrink-0 text-success"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {file.fileName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {sizeLabel(file.sizeBytes)} ·{" "}
                  {date.format(new Date(file.uploadedAt))}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {t("ontology.settings.noFile")}
            </p>
          )}
          {canEdit ? (
            <div className="flex items-center gap-1">
              <Input
                accept=".ttl,text/turtle"
                aria-label={`${t("ontology.settings.upload")}: ${title}`}
                className="hidden"
                disabled={busy}
                onChange={(event) => {
                  onUpload(event.target.files?.[0])
                  event.target.value = ""
                }}
                ref={input}
                type="file"
              />
              <Button
                disabled={busy}
                onClick={() => input.current?.click()}
                size="sm"
                title={disabledReason ?? undefined}
                type="button"
                variant={file ? "outline" : "default"}
              >
                <Upload aria-hidden="true" />
                {t(
                  file
                    ? "ontology.settings.replace"
                    : "ontology.settings.upload"
                )}
              </Button>
              {file ? (
                <Button
                  aria-label={`${t("ontology.settings.remove")}: ${file.fileName}`}
                  disabled={busy}
                  onClick={onRemove}
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <Trash2 aria-hidden="true" className="text-destructive" />
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
        {disabledReason && canEdit ? (
          <p className="text-xs text-muted-foreground">{disabledReason}</p>
        ) : null}
        {children}
      </div>
    </div>
  )
}
