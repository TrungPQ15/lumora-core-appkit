"use client"

import { useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { RowActionsMenu } from "@trungpq15/lumora-core-web/shared/components/rowActionsMenu"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useAdminHelpArticlesQuery,
  useDeleteHelpArticleMutation,
} from "@trungpq15/lumora-core-web/features/helpCenter/api/helpCenterApi"
import { HelpArticleEditorDialog } from "@trungpq15/lumora-core-web/features/helpCenter/components/admin/helpArticleEditorDialog"
import type { HelpArticleAdminSummary } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterContracts"
import { helpCategoryLabels } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterPresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function HelpArticlesPanel() {
  const { t } = useLocale()
  const articles = useAdminHelpArticlesQuery()
  const [editing, setEditing] = useState<{ id: string | null } | null>(null)
  const [deleting, setDeleting] = useState<HelpArticleAdminSummary | null>(null)
  const [deleteError, setDeleteError] = useState("")
  const [remove, removeState] = useDeleteHelpArticleMutation()
  const pagination = useClientPagination(articles.currentData ?? [])

  async function confirmDelete() {
    if (!deleting) return
    setDeleteError("")
    try {
      await remove({ id: deleting.id, version: deleting.version }).unwrap()
      setDeleting(null)
    } catch (error: unknown) {
      setDeleteError(getApiErrorMessage(error, t("helpAdmin.saveFailed")))
    }
  }

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <p className="text-sm font-medium text-foreground">
          {t("helpAdmin.tabArticles")}{" "}
          <span className="ml-1 font-normal tabular-nums text-muted-foreground">
            {articles.currentData?.length ?? "—"}
          </span>
        </p>
        <Button onClick={() => setEditing({ id: null })} type="button">
          <Plus aria-hidden="true" />
          {t("helpAdmin.newArticle")}
        </Button>
      </div>
      {articles.isLoading ? (
        <div
          aria-busy="true"
          className="divide-y divide-border/70 px-4 sm:px-5"
          role="status"
        >
          {Array.from({ length: 4 }, (_, index) => (
            <div aria-hidden="true" className="space-y-1.5 py-3.5" key={index}>
              <Skeleton className="h-3.5 w-56" />
              <Skeleton className="h-3 w-32" />
            </div>
          ))}
        </div>
      ) : null}
      {articles.isError ? (
        <div className="p-4">
          <Alert role="alert" variant="destructive">
            <AlertDescription className="flex flex-wrap items-center gap-3">
              {getApiErrorMessage(articles.error, t("help.loadFailed"))}
              <Button
                onClick={() => void articles.refetch()}
                size="sm"
                variant="outline"
              >
                {t("help.retry")}
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      ) : null}
      {articles.currentData?.length === 0 ? (
        <p className="px-6 py-14 text-center text-sm text-muted-foreground">
          {t("helpAdmin.noArticles")}
        </p>
      ) : null}
      {articles.currentData?.length ? (
        <>
          <div className="overflow-x-auto">
            <Table className="sm:min-w-[680px]">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-4 sm:pl-5">
                    {t("helpAdmin.title")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("help.category")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("helpAdmin.translations")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("common.status")}
                  </TableHead>
                  <TableHead className="w-14 pr-4 sm:pr-5">
                    <span className="sr-only">{t("common.actions")}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagination.pageItems.map((article) => (
                  <TableRow key={article.id}>
                    <TableCell className="whitespace-normal py-3 pl-4 sm:pl-5">
                      <span className="block text-sm font-medium">
                        {article.title}
                      </span>
                      <span className="block font-mono text-xs text-muted-foreground">
                        /{article.slug}
                      </span>
                      {/* On a phone the secondary facts sit under the name instead of in columns that scroll away. */}
                      <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:hidden">
                        <Badge
                          variant={article.isPublished ? "success" : "muted"}
                        >
                          {t(
                            article.isPublished
                              ? "helpAdmin.published"
                              : "helpAdmin.draft"
                          )}
                        </Badge>
                        <span>{t(helpCategoryLabels[article.category])}</span>
                      </span>
                    </TableCell>
                    <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                      {t(helpCategoryLabels[article.category])}
                    </TableCell>
                    <TableCell className="hidden text-xs sm:table-cell">
                      {article.missingLocales.length ? (
                        <span className="text-warning-foreground">
                          {t("helpAdmin.missingList").replace(
                            "{locales}",
                            article.missingLocales.join(", ")
                          )}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">
                          {t("helpAdmin.allTranslated")}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge
                        variant={article.isPublished ? "success" : "muted"}
                      >
                        {t(
                          article.isPublished
                            ? "helpAdmin.published"
                            : "helpAdmin.draft"
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-4 text-right sm:pr-5">
                      <RowActionsMenu
                        actions={[
                          {
                            id: "edit",
                            label: t("common.edit"),
                            icon: <Pencil aria-hidden="true" />,
                            onSelect: () => setEditing({ id: article.id }),
                          },
                          {
                            id: "delete",
                            label: t("common.delete"),
                            icon: <Trash2 aria-hidden="true" />,
                            destructive: true,
                            separatorBefore: true,
                            onSelect: () => {
                              setDeleteError("")
                              setDeleting(article)
                            },
                          },
                        ]}
                        label={`${t("common.moreActions")}: ${article.title}`}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <TablePagination
            currentPage={pagination.page}
            onPageChange={pagination.setPage}
            onPageSizeChange={pagination.setPageSize}
            pageSize={pagination.pageSize}
            totalItems={pagination.totalItems}
          />
        </>
      ) : null}
      {editing ? (
        <HelpArticleEditorDialog
          articleId={editing.id}
          key={editing.id ?? "new"}
          onClose={() => setEditing(null)}
        />
      ) : null}
      <Dialog
        onOpenChange={(open) => {
          if (!open && !removeState.isLoading) setDeleting(null)
        }}
        open={!!deleting}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {t("common.delete")}: {deleting?.title}
            </DialogTitle>
            <DialogDescription>{t("helpAdmin.deleteHint")}</DialogDescription>
          </DialogHeader>
          {deleteError ? (
            <p className="text-sm text-destructive" role="alert">
              {deleteError}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={removeState.isLoading}
              onClick={() => setDeleting(null)}
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={removeState.isLoading}
              onClick={() => void confirmDelete()}
              variant="destructive"
            >
              {t("common.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
