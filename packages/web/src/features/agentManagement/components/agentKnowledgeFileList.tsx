"use client"

import { useState } from "react"
import { FileText, Trash2 } from "lucide-react"
import { Badge, Button } from "@trungpq15/lumora-core-web/components/controls"
import { useDeleteAgentKnowledgeFileMutation } from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import {
  AgentKnowledgeFileStatus,
  type AgentId,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentContracts"
import type { AgentKnowledgeFileResponse } from "@trungpq15/lumora-ai-sdk"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const statusLabels: Record<AgentKnowledgeFileStatus, MessageKey> = {
  [AgentKnowledgeFileStatus.Uploaded]: "agents.fileStatusUploaded",
  [AgentKnowledgeFileStatus.QueuedForIngestion]: "agents.fileStatusQueued",
  [AgentKnowledgeFileStatus.Ingesting]: "agents.fileStatusIngesting",
  [AgentKnowledgeFileStatus.Indexed]: "agents.fileStatusIndexed",
  [AgentKnowledgeFileStatus.Failed]: "agents.fileStatusFailed",
  [AgentKnowledgeFileStatus.Deleted]: "agents.fileStatusDeleted",
}

// Core keeps a stable code in errorMessage when indexing fails (KnowledgeIngestionFailures); any other value,
// including the text older Core versions stored, gets the general message.
const failureMessages: Readonly<Record<string, MessageKey>> = {
  ProviderFileUploadFailed: "agents.fileFailure.upload",
  ProviderFileIndexingFailed: "agents.fileFailure.indexing",
  ProviderFileIndexingTimeout: "agents.fileFailure.timeout",
  ProviderNotConfigured: "agents.fileFailure.notConfigured",
  KnowledgeStoreNotReady: "agents.fileFailure.storeNotReady",
  UnsupportedAgent: "agents.fileFailure.unsupportedAgent",
  StoredFileMissing: "agents.fileFailure.fileMissing",
}

function failureMessage(errorMessage: string | null | undefined): MessageKey {
  return errorMessage && Object.hasOwn(failureMessages, errorMessage)
    ? failureMessages[errorMessage]
    : "agents.fileFailure.unknown"
}

type AgentKnowledgeFileListProps = {
  agentId: AgentId
  files: readonly AgentKnowledgeFileResponse[]
}

function formatSize(bytes: number, locale: string) {
  const [value, unit] =
    bytes >= 1024 * 1024
      ? [bytes / (1024 * 1024), "MB"]
      : bytes >= 1024
        ? [bytes / 1024, "KB"]
        : [bytes, "B"]
  return `${value.toLocaleString(locale, { maximumFractionDigits: 1 })} ${unit}`
}

/** The agent's knowledge files, each removable after an inline confirmation (no nested dialog). */
export function AgentKnowledgeFileList({
  agentId,
  files,
}: AgentKnowledgeFileListProps) {
  const pagination = useClientPagination(files)
  const { locale, t } = useLocale()
  const [deleteKnowledgeFile, deleteState] =
    useDeleteAgentKnowledgeFileMutation()
  const [confirmingId, setConfirmingId] = useState<string | null>(null)
  const [error, setError] = useState("")

  async function remove(file: AgentKnowledgeFileResponse) {
    setError("")
    try {
      await deleteKnowledgeFile({ agentId, knowledgeFileId: file.id }).unwrap()
      setConfirmingId(null)
    } catch (deleteError) {
      setError(
        getApiErrorMessage(deleteError, t("agents.knowledgeDeleteFailed"))
      )
    }
  }

  return (
    <>
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <div className="overflow-hidden rounded-md border border-border">
        <ul className="divide-y divide-border">
          {pagination.pageItems.map((file) => {
            const confirming = confirmingId === file.id
            const indexing = file.status === AgentKnowledgeFileStatus.Ingesting
            return (
              <li
                className="flex min-w-0 flex-col gap-2 px-3 py-2.5"
                key={file.id}
              >
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-2">
                    <FileText
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {file.fileName}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {formatSize(file.sizeInBytes, locale)}
                      </p>
                      {file.status === AgentKnowledgeFileStatus.Failed ? (
                        <p className="mt-1 text-[11px] text-destructive">
                          {t(failureMessage(file.errorMessage))}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Badge variant="outline">
                      {t(statusLabels[file.status])}
                    </Badge>
                    <Button
                      aria-label={fillMessage(
                        t("agents.knowledgeDeleteNamed"),
                        { name: file.fileName }
                      )}
                      disabled={indexing || deleteState.isLoading}
                      onClick={() => {
                        setError("")
                        setConfirmingId(confirming ? null : file.id)
                      }}
                      size="icon-sm"
                      title={
                        indexing
                          ? t("agents.knowledgeDeleteWhileIndexing")
                          : undefined
                      }
                      type="button"
                      variant="ghost"
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </div>
                </div>
                {confirming ? (
                  <div
                    className="flex flex-col gap-2 rounded-md bg-muted/60 p-2 sm:flex-row sm:items-center sm:justify-between"
                    role="group"
                    aria-label={t("agents.knowledgeDeleteTitle")}
                  >
                    <p className="text-[11px] leading-4 text-muted-foreground">
                      {t("agents.knowledgeDeleteConfirm")}
                    </p>
                    <div className="flex shrink-0 gap-1">
                      <Button
                        disabled={deleteState.isLoading}
                        onClick={() => setConfirmingId(null)}
                        size="sm"
                        type="button"
                        variant="ghost"
                      >
                        {t("common.cancel")}
                      </Button>
                      <Button
                        disabled={deleteState.isLoading}
                        onClick={() => {
                          void remove(file)
                        }}
                        size="sm"
                        type="button"
                        variant="destructive"
                      >
                        {t("agents.knowledgeDelete")}
                      </Button>
                    </div>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
        <TablePagination
          currentPage={pagination.page}
          onPageChange={pagination.setPage}
          onPageSizeChange={pagination.setPageSize}
          pageSize={pagination.pageSize}
          totalItems={pagination.totalItems}
        />
      </div>
    </>
  )
}
