"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import {
  ChevronRight,
  MoreHorizontal,
  PencilLine,
  Plus,
  Search,
  Trash2,
  Type,
} from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { MoveToTrashDialog } from "@trungpq15/lumora-core-web/features/dataLifecycle"
import {
  useCreateCustomEmailTemplateMutation,
  useListEmailTemplatesQuery,
  useRenameCustomEmailTemplateMutation,
} from "@trungpq15/lumora-core-web/features/emailTemplates/api/emailTemplateApi"
import {
  LanguageChip,
  useEmailTemplateName,
} from "@trungpq15/lumora-core-web/features/emailTemplates/components/emailTemplateBadges"
import {
  EmailTemplateLanguageState,
  EmailTemplateScope,
  type EmailTemplateListItem,
} from "@trungpq15/lumora-core-web/features/emailTemplates/model/emailTemplateContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { FilterTabs } from "@trungpq15/lumora-core-web/shared/components/filterTabs"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** The list's views: Lumora's emails for this workspace, the platform defaults, and the workspace's own templates (2026-11-28). */
type TemplateView = EmailTemplateScope | "custom"

/** Every email Lumora sends, per language, for this workspace or for the platform defaults. */
export function EmailTemplatesPage() {
  const { locale, t } = useLocale()
  const session = useAuthSession()
  const canEditDefaults = hasPermission(
    session,
    PermissionCode.EmailTemplateManageDefaults
  )
  const canManage =
    hasPermission(session, PermissionCode.EmailTemplateManage) &&
    !!session?.tenantId
  const router = useRouter()
  const [view, setView] = useState<TemplateView>(
    useSearchParams().get("tab") === "custom"
      ? "custom"
      : EmailTemplateScope.Tenant
  )
  const scope = view === "custom" ? EmailTemplateScope.Tenant : view
  const [query, setQuery] = useState("")
  const [creating, setCreating] = useState(false)
  const templates = useListEmailTemplatesQuery(scope)
  const nameOf = useEmailTemplateName()
  const all = templates.currentData ?? templates.data ?? []
  const lumoraCount = all.filter((item) => !item.custom).length
  const customCount =
    scope === EmailTemplateScope.Tenant
      ? all.filter((item) => item.custom).length
      : 0
  const term = query.trim().toLowerCase()
  const filtered = all
    .filter((item) => (view === "custom" ? item.custom : !item.custom))
    .filter(
      (item) =>
        !term ||
        nameOf(item.eventKey, item.name).toLowerCase().includes(term) ||
        item.eventKey.includes(term)
    )
  // A workspace's own templates keep growing (campaigns): the latest changes first. Lumora's emails keep their order.
  const rows =
    view === "custom"
      ? [...filtered].sort((a, b) =>
          (b.lastModifiedAt ?? "").localeCompare(a.lastModifiedAt ?? "")
        )
      : filtered
  // 2026-12-06: paged, so a long list stays readable.
  const pagination = useClientPagination(rows)
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))

  return (
    <div className="w-full">
      <PageHeading title={t("nav.emailTemplates")} />
      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">
              {t("nav.emailTemplates")}
            </p>
            <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
              {t(
                view === "custom"
                  ? "emailTemplates.customHint"
                  : scope === EmailTemplateScope.Tenant
                    ? "emailTemplates.scopeTenantHint"
                    : "emailTemplates.scopeDefaultHint"
              )}
            </p>
          </div>
          {canManage ? (
            <Button
              className="shrink-0"
              onClick={() => setCreating(true)}
              size="sm"
              type="button"
            >
              <Plus aria-hidden="true" />
              {t("emailTemplates.createCustom")}
            </Button>
          ) : null}
        </div>
        <div className="flex flex-col gap-2 border-b border-border/70 px-4 py-2.5 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <FilterTabs
            label={t("emailTemplates.scope")}
            onChange={(next: TemplateView) => {
              setView(next)
              pagination.setPage(1)
            }}
            tabs={[
              ...(session?.tenantId
                ? [
                    {
                      value: "custom" as TemplateView,
                      label: t("emailTemplates.customTab"),
                      count: customCount,
                    },
                  ]
                : []),
              {
                value: EmailTemplateScope.Tenant as TemplateView,
                label: t("emailTemplates.scopeTenant"),
                count: lumoraCount,
              },
              ...(canEditDefaults ||
              hasPermission(session, PermissionCode.EmailTemplateView)
                ? [
                    {
                      value: EmailTemplateScope.Default as TemplateView,
                      label: t("emailTemplates.scopeDefault"),
                      count: lumoraCount,
                    },
                  ]
                : []),
            ]}
            value={view}
          />
          <div className="relative w-full lg:w-[320px]">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label={t("emailTemplates.search")}
              className="h-9 pl-9"
              onChange={(event) => {
                setQuery(event.target.value)
                pagination.setPage(1)
              }}
              placeholder={t("emailTemplates.search")}
              type="search"
              value={query}
            />
          </div>
        </div>
        {templates.isLoading ? (
          <div aria-busy="true" className="space-y-3 p-4" role="status">
            {Array.from({ length: 2 }, (_, index) => (
              <Skeleton className="h-12 w-full" key={index} />
            ))}
          </div>
        ) : templates.isError ? (
          <div
            className="flex flex-wrap items-center gap-3 p-4 text-sm text-destructive"
            role="alert"
          >
            {getApiErrorMessage(
              templates.error,
              t("emailTemplates.loadFailed")
            )}
            <Button
              onClick={() => void templates.refetch()}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("emailTemplates.retry")}
            </Button>
          </div>
        ) : rows.length === 0 ? (
          view === "custom" && !term ? (
            <div className="px-6 py-14 text-center">
              <p className="text-sm text-muted-foreground">
                {t("emailTemplates.customEmpty")}
              </p>
              {canManage ? (
                <Button
                  className="mt-4"
                  onClick={() => setCreating(true)}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  <Plus aria-hidden="true" />
                  {t("emailTemplates.createCustom")}
                </Button>
              ) : null}
            </div>
          ) : (
            <p className="px-6 py-14 text-center text-sm text-muted-foreground">
              {t("emailTemplates.noMatches")}
            </p>
          )
        ) : (
          <div className="overflow-x-auto">
            <Table
              aria-busy={templates.isFetching}
              className={`sm:min-w-[760px] transition-opacity ${templates.isFetching ? "opacity-60" : ""}`}
            >
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-4 sm:pl-5">
                    {t("emailTemplates.template")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("emailTemplates.languages")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("emailTemplates.status")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("emailTemplates.lastModified")}
                  </TableHead>
                  <TableHead className="w-12 pr-4 sm:pr-5">
                    <span className="sr-only">{t("common.actions")}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagination.pageItems.map((item) => {
                  const href = `/admin/email-templates/${encodeURIComponent(item.eventKey)}?scope=${scope}`
                  const drafts = item.languages.filter(
                    (language) => language.hasDraft
                  ).length
                  const customised = item.languages.filter(
                    (language) =>
                      language.state === EmailTemplateLanguageState.Published
                  ).length
                  return (
                    <TableRow className="group" key={item.eventKey}>
                      <TableCell className="py-3 pl-4 sm:pl-5">
                        <Link
                          className="block text-sm font-medium text-foreground hover:underline"
                          href={href}
                        >
                          {nameOf(item.eventKey, item.name)}
                        </Link>
                        {item.custom ? null : (
                          <span className="block font-mono text-xs text-muted-foreground">
                            {item.eventKey}
                          </span>
                        )}
                        {/* On a phone the secondary facts sit under the name instead of in columns that scroll away. */}
                        <div className="mt-1.5 flex flex-wrap gap-1 sm:hidden">
                          {item.languages.map((language) => (
                            <LanguageChip
                              hasDraft={language.hasDraft}
                              key={language.language}
                              language={language.language}
                              state={language.state}
                            />
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <div className="flex flex-wrap gap-1">
                          {item.languages.map((language) => (
                            <LanguageChip
                              hasDraft={language.hasDraft}
                              key={language.language}
                              language={language.language}
                              state={language.state}
                            />
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                        {item.custom ? (
                          <span
                            className={`block ${customised > 0 ? "text-foreground" : ""}`}
                          >
                            {customised > 0
                              ? t("emailTemplates.customPublished").replace(
                                  "{count}",
                                  String(customised)
                                )
                              : t("emailTemplates.customNotPublished")}
                          </span>
                        ) : customised > 0 ? (
                          <span className="block text-foreground">
                            {t("emailTemplates.customisedCount").replace(
                              "{count}",
                              String(customised)
                            )}
                          </span>
                        ) : (
                          <span className="block">
                            {t(
                              scope === EmailTemplateScope.Tenant
                                ? "emailTemplates.usesDefault"
                                : "emailTemplates.usesBuiltIn"
                            )}
                          </span>
                        )}
                        {drafts > 0 ? (
                          <span className="block text-warning-foreground">
                            {t("emailTemplates.draftCount").replace(
                              "{count}",
                              String(drafts)
                            )}
                          </span>
                        ) : null}
                      </TableCell>
                      <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                        {item.lastModifiedAt ? (
                          <>
                            <span className="block text-foreground">
                              {item.lastModifiedBy ?? "—"}
                            </span>
                            <span className="block tabular-nums">
                              {date(item.lastModifiedAt)}
                            </span>
                          </>
                        ) : (
                          "—"
                        )}
                      </TableCell>
                      <TableCell className="pr-4 text-right sm:pr-5">
                        {item.custom && canManage ? (
                          <CustomTemplateActions
                            href={href}
                            item={item}
                            onRemoved={() => void templates.refetch()}
                          />
                        ) : (
                          <Link
                            aria-label={`${t("emailTemplates.open")}: ${nameOf(item.eventKey, item.name)}`}
                            className="inline-grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                            href={href}
                          >
                            <ChevronRight
                              aria-hidden="true"
                              className="size-4"
                            />
                          </Link>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        )}
        {rows.length > 0 ? (
          <TablePagination
            currentPage={pagination.page}
            onPageChange={pagination.setPage}
            onPageSizeChange={pagination.setPageSize}
            pageSize={pagination.pageSize}
            totalItems={pagination.totalItems}
          />
        ) : null}
      </section>
      {creating ? (
        <NameDialog
          onClose={() => setCreating(false)}
          onSaved={(item) =>
            router.push(
              `/admin/email-templates/${encodeURIComponent(item.eventKey)}?scope=${EmailTemplateScope.Tenant}`
            )
          }
        />
      ) : null}
    </div>
  )
}

/** Create (no item) or rename (item) a template of the workspace's own. */
function NameDialog({
  item,
  onClose,
  onSaved,
}: Readonly<{
  item?: EmailTemplateListItem
  onClose: () => void
  onSaved: (item: EmailTemplateListItem) => void
}>) {
  const { t } = useLocale()
  const [name, setName] = useState(item?.name ?? "")
  const [error, setError] = useState("")
  const [create, createState] = useCreateCustomEmailTemplateMutation()
  const [rename, renameState] = useRenameCustomEmailTemplateMutation()
  const busy = createState.isLoading || renameState.isLoading

  async function save() {
    setError("")
    try {
      const saved = item
        ? await rename({ eventKey: item.eventKey, name: name.trim() }).unwrap()
        : await create(name.trim()).unwrap()
      notify.success(
        t(
          item ? "emailTemplates.customRenamed" : "emailTemplates.customCreated"
        )
      )
      onSaved(saved)
      onClose()
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("emailTemplates.saveFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !busy) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {t(
              item
                ? "emailTemplates.renameCustom"
                : "emailTemplates.createCustom"
            )}
          </DialogTitle>
          <DialogDescription>
            {t("emailTemplates.customCreateHint")}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-1.5"
          onSubmit={(event) => {
            event.preventDefault()
            if (name.trim()) void save()
          }}
        >
          <Label htmlFor="custom-template-name">
            {t("emailTemplates.customName")}
          </Label>
          <Input
            autoFocus
            id="custom-template-name"
            maxLength={200}
            onChange={(event) => setName(event.target.value)}
            placeholder={t("emailTemplates.customNamePlaceholder")}
            value={name}
          />
        </form>
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={busy}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={busy || !name.trim()}
            onClick={() => void save()}
            type="button"
          >
            {t(
              item ? "emailTemplates.saveName" : "emailTemplates.createAndEdit"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function CustomTemplateActions({
  item,
  href,
  onRemoved,
}: Readonly<{
  item: EmailTemplateListItem
  href: string
  onRemoved: () => void
}>) {
  const { t } = useLocale()
  const router = useRouter()
  const [renaming, setRenaming] = useState(false)
  const [trash, setTrash] = useState(false)
  const id = item.eventKey
    .replace(/^custom\./, "")
    .replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5")
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              aria-label={`${t("common.moreActions")}: ${item.name}`}
              className="text-muted-foreground hover:text-foreground data-popup-open:bg-muted data-popup-open:text-foreground"
              size="icon-sm"
              type="button"
              variant="ghost"
            />
          }
        >
          <MoreHorizontal aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52 p-1">
          <DropdownMenuItem
            className="gap-2 px-2 py-1.5"
            onClick={() => router.push(href)}
          >
            <PencilLine aria-hidden="true" />
            {t("emailTemplates.editContent")}
          </DropdownMenuItem>
          <DropdownMenuItem
            className="gap-2 px-2 py-1.5"
            onClick={() => setRenaming(true)}
          >
            <Type aria-hidden="true" />
            {t("emailTemplates.renameCustom")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="gap-2 px-2 py-1.5"
            onClick={() => setTrash(true)}
            variant="destructive"
          >
            <Trash2 aria-hidden="true" />
            {t("emailTemplates.deleteCustom")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {renaming ? (
        <NameDialog
          item={item}
          onClose={() => setRenaming(false)}
          onSaved={() => undefined}
        />
      ) : null}
      {trash ? (
        <MoveToTrashDialog
          onClose={() => setTrash(false)}
          onDone={onRemoved}
          target={{ kind: "email-templates", id, name: item.name }}
        />
      ) : null}
    </>
  )
}
