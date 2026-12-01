"use client"

import { useState } from "react"
import { AlertCircle, Plus, RefreshCw, Search } from "lucide-react"
import { Button, Input } from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { useListTenantsQuery } from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"
import { TenantDetailDialog } from "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantDetailDialog"
import { TenantEditorDialog } from "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantEditorDialog"
import { TenantTable } from "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantTable"
import type { TenantManagementResponse } from "@trungpq15/lumora-core-web/features/tenantManagement/model/tenantContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type EditorState = Readonly<{
  session: number
  tenant?: TenantManagementResponse
}>

/** Tenants as one searchable table; a row opens its details, domains and members in a dialog. */
export function TenantManagementPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  const canCreate = hasPermission(session, PermissionCode.TenantCreate)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [searchTerm, setSearchTerm] = useState("")
  const [openTenantId, setOpenTenantId] = useState<string | null>(null)
  const [editor, setEditor] = useState<EditorState | null>(null)
  const [editorSessions, setEditorSessions] = useState(0)
  const [detailRevision, setDetailRevision] = useState(0)
  const tenantsQuery = useListTenantsQuery({
    page,
    pageSize,
    searchTerm: searchTerm.trim() || undefined,
  })
  // The previous page stays on screen (dimmed) while a search or page change loads.
  const tenantsPage = tenantsQuery.currentData ?? tenantsQuery.data
  const refreshing = tenantsQuery.isFetching && !tenantsQuery.currentData

  function openEditor(tenant?: TenantManagementResponse) {
    const next = editorSessions + 1
    setEditorSessions(next)
    setEditor({ session: next, tenant })
  }

  function handleTenantSaved(tenant: TenantManagementResponse) {
    const wasEditing = Boolean(editor?.tenant)
    setEditor(null)
    notify.success(
      wasEditing ? t("tenants.tenantUpdated") : t("tenants.tenantCreated")
    )
    if (!wasEditing) {
      setSearchTerm("")
      setPage(1)
      setOpenTenantId(tenant.id)
    } else {
      setDetailRevision((current) => current + 1)
    }
    void tenantsQuery.refetch()
  }

  return (
    <>
      <PageHeading
        description={t("tenants.subtitle")}
        title={t("tenants.title")}
      />

      <section
        aria-labelledby="tenant-list-heading"
        className="overflow-hidden rounded-lg border border-border bg-card"
      >
        <div className="flex flex-col gap-3 border-b border-border/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <h2
            className="text-sm font-medium text-foreground"
            id="tenant-list-heading"
          >
            {t("tenants.listTitle")}{" "}
            <span className="ml-1 font-normal tabular-nums text-muted-foreground">
              {tenantsPage?.totalItems ?? "—"}
            </span>
          </h2>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-[260px]">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                aria-label={t("tenants.search")}
                className="h-9 pl-9 text-sm"
                maxLength={100}
                onChange={(event) => {
                  setSearchTerm(event.target.value)
                  setPage(1)
                }}
                placeholder={t("tenants.search")}
                type="search"
                value={searchTerm}
              />
            </div>
            {canCreate ? (
              <Button onClick={() => openEditor()} type="button">
                <Plus aria-hidden="true" />
                {t("tenants.create")}
              </Button>
            ) : null}
          </div>
        </div>

        {tenantsQuery.isError ? (
          <div
            className="grid min-h-48 place-items-center px-6 py-8 text-center"
            role="alert"
          >
            <div className="max-w-md">
              <AlertCircle
                aria-hidden="true"
                className="mx-auto size-5 text-destructive"
              />
              <p className="mt-3 text-sm text-foreground">
                {getApiErrorMessage(
                  tenantsQuery.error,
                  t("tenants.loadFailed")
                )}
              </p>
              <Button
                className="mt-4"
                disabled={tenantsQuery.isFetching}
                onClick={() => {
                  void tenantsQuery.refetch()
                }}
                type="button"
                variant="outline"
              >
                <RefreshCw
                  aria-hidden="true"
                  className={
                    tenantsQuery.isFetching ? "animate-spin" : undefined
                  }
                />
                {t("tenants.retry")}
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <TenantTable
                dimmed={refreshing}
                loading={!tenantsPage}
                onOpen={setOpenTenantId}
                tenants={tenantsPage?.data ?? []}
              />
            </div>
            {tenantsPage ? (
              <TablePagination
                currentPage={page}
                onPageChange={setPage}
                onPageSizeChange={(nextPageSize) => {
                  setPageSize(nextPageSize)
                  setPage(1)
                }}
                pageSize={pageSize}
                totalItems={tenantsPage.totalItems}
              />
            ) : null}
          </>
        )}
      </section>

      <TenantDetailDialog
        onChanged={() => {
          void tenantsQuery.refetch()
        }}
        onClose={() => setOpenTenantId(null)}
        onEdit={openEditor}
        revision={detailRevision}
        tenantId={openTenantId}
      />

      <TenantEditorDialog
        key={editor?.session ?? 0}
        onOpenChange={(open) => {
          if (!open) setEditor(null)
        }}
        onSaved={handleTenantSaved}
        open={editor !== null}
        tenant={editor?.tenant}
      />
    </>
  )
}
