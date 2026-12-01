"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Building2,
  Database,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Share2,
} from "lucide-react"
import {
  Badge,
  Button,
  Card,
  CardContent,
  Input,
  Checkbox,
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
import { useListOntologyPacksQuery } from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import {
  OntologyPackVersionStatus,
  type OntologyPack,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { UserAvatar } from "@trungpq15/lumora-core-web/shared/components/userAvatar"
import { CreatePackDialog, EditPackDialog } from "./ontologyDialogs"
import { OntologyShareDialog } from "./ontologyShareDialog"
import { CreatePackFromDatabaseDialog } from "./ontologyDatabaseDialog"

function latestPublished(pack: OntologyPack) {
  return pack.versions
    .filter((version) => version.status === OntologyPackVersionStatus.Published)
    .sort((a, b) => b.number - a.number)[0]
}

type Translate = ReturnType<typeof useLocale>["t"]

function sharedCount(
  t: Translate,
  people: number,
  departments: number
): string {
  const parts = [
    ...(departments > 0
      ? [
          departments === 1
            ? t("ontology.sharing.departmentOne")
            : fillMessage(t("ontology.sharing.departmentMany"), {
                count: departments,
              }),
        ]
      : []),
    ...(people > 0
      ? [
          people === 1
            ? t("ontology.sharing.one")
            : fillMessage(t("ontology.sharing.many"), { count: people }),
        ]
      : []),
  ]
  return parts.join(" · ")
}

const previewSize = 3

/**
 * Who an ontology is shared with, at a glance (2026-11-27): departments first, then faces, three marks at most and
 * "+N" for the rest, then how many people and departments. Opens the share dialog. "—" when the caller may not see its
 * sharing.
 */
function SharedWith({
  pack,
  onOpen,
}: Readonly<{ pack: OntologyPack; onOpen: () => void }>) {
  const { t } = useLocale()
  const sharing = pack.sharing
  if (!sharing) return <span className="text-muted-foreground">—</span>
  const departments = sharing.departments ?? []
  if (sharing.count === 0 && departments.length === 0) {
    return (
      <Button
        className="-ml-2 h-8 px-2 font-normal text-muted-foreground"
        onClick={onOpen}
        size="sm"
        type="button"
        variant="ghost"
      >
        {t("ontology.sharing.none")}
      </Button>
    )
  }
  const marks = [
    ...departments.map((department) => ({
      key: `d:${department.departmentId}`,
      name: department.name,
      department: true,
      avatarUrl: null as string | null | undefined,
    })),
    ...sharing.people.map((person) => ({
      key: person.userId,
      name: person.fullName?.trim() || person.email,
      department: false,
      avatarUrl: person.avatarUrl,
    })),
  ]
  const shown = marks.slice(0, previewSize)
  const more = departments.length + sharing.count - shown.length
  const summary = sharedCount(t, sharing.count, departments.length)
  const label = `${summary}: ${marks.map((mark) => mark.name).join(", ")}${sharing.count > sharing.people.length ? "…" : ""}`
  return (
    <Button
      aria-label={`${t("ontology.column.sharedWith")} ${label}`}
      className="-ml-2 h-8 gap-2 px-2 font-normal"
      onClick={onOpen}
      size="sm"
      title={label}
      type="button"
      variant="ghost"
    >
      <span className="flex -space-x-1.5">
        {shown.map((mark) =>
          mark.department ? (
            <span
              aria-hidden="true"
              className="grid size-6 place-items-center rounded-full bg-muted text-muted-foreground ring-2 ring-card"
              key={mark.key}
            >
              <Building2 className="size-3" />
            </span>
          ) : (
            <UserAvatar
              avatarUrl={mark.avatarUrl}
              className="size-6 text-[9px] ring-2 ring-card"
              key={mark.key}
              name={mark.name}
            />
          )
        )}
        {more > 0 ? (
          <span
            aria-hidden="true"
            className="grid size-6 place-items-center rounded-full bg-muted text-[9px] font-semibold text-muted-foreground ring-2 ring-card"
          >
            +{more}
          </span>
        ) : null}
      </span>
      <span className="text-sm text-foreground tabular-nums">{summary}</span>
    </Button>
  )
}

/**
 * Ontology area: every ontology the user may open (their own, those shared with them, or all of them with
 * CAN_MANAGE_ONTOLOGY), with search, sharing and editing. The tenant is the only boundary.
 */
export function OntologyPage() {
  const { t, locale } = useLocale()
  const router = useRouter()
  const session = useAuthSession()
  const canCreate = hasPermission(session, PermissionCode.OntologyCreate)
  const packsQuery = useListOntologyPacksQuery()
  const [creating, setCreating] = useState(false)
  const [fromDatabase, setFromDatabase] = useState(false)
  const [sharing, setSharing] = useState<OntologyPack | null>(null)
  const [editing, setEditing] = useState<OntologyPack | null>(null)
  const [search, setSearch] = useState("")
  // Archived ontologies stay out of the way unless asked for.
  const [showArchived, setShowArchived] = useState(false)
  const archivedCount = (packsQuery.data ?? []).filter(
    (pack) => pack.archivedAt
  ).length
  const query = search.trim().toLowerCase()
  const packs = (packsQuery.data ?? [])
    .filter((pack) => showArchived || !pack.archivedAt)
    .filter(
      (pack) =>
        !query ||
        pack.displayName.toLowerCase().includes(query) ||
        pack.apiName.toLowerCase().includes(query) ||
        pack.groups.some((group) => group.toLowerCase().includes(query))
    )
  const packPages = useClientPagination(packs)
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium" })

  return (
    <div className="w-full space-y-4">
      <PageHeading
        description={t("ontology.description.page")}
        title={t("ontology.title")}
      />

      <Card className="gap-0 py-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
          <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
            {t("ontology.list.title")}
            <Badge variant="secondary">
              {(packsQuery.data?.length ?? 0) -
                (showArchived ? 0 : archivedCount)}
            </Badge>
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {archivedCount > 0 ? (
              <label
                className="flex items-center gap-2 text-xs text-muted-foreground"
                htmlFor="ontology-show-archived"
              >
                <Checkbox
                  checked={showArchived}
                  id="ontology-show-archived"
                  onCheckedChange={(checked) =>
                    setShowArchived(checked === true)
                  }
                />
                {fillMessage(t("ontology.list.showArchived"), {
                  count: archivedCount,
                })}
              </label>
            ) : null}
            <div className="relative w-56 max-w-full">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                aria-label={t("ontology.list.search")}
                className="pl-8"
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t("ontology.list.search")}
                value={search}
              />
            </div>
            {canCreate ? (
              // Phase 12: an ontology is created by name, then its model and mapping files are uploaded in Settings.
              <>
                {/* Phase 23: a draft built from a database configured for this organization. */}
                <Button
                  onClick={() => setFromDatabase(true)}
                  type="button"
                  variant="outline"
                >
                  <Database aria-hidden="true" />
                  {t("ontology.database.button")}
                </Button>
                <Button onClick={() => setCreating(true)} type="button">
                  <Plus aria-hidden="true" />
                  {t("ontology.newPack")}
                </Button>
              </>
            ) : null}
          </div>
        </div>

        <CardContent className="px-0 py-2">
          {packsQuery.isLoading ? (
            <div
              className="flex items-center gap-2 px-4 py-3 text-xs text-muted-foreground"
              role="status"
            >
              <RefreshCw aria-hidden="true" className="size-3.5 animate-spin" />
              {t("ontology.loading")}
            </div>
          ) : null}
          {packsQuery.isError ? (
            <div
              className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-destructive"
              role="alert"
            >
              <span>
                {getApiErrorMessage(packsQuery.error, t("ontology.loadFailed"))}
              </span>
              <Button
                onClick={() => void packsQuery.refetch()}
                size="sm"
                type="button"
                variant="outline"
              >
                {t("ontology.retry")}
              </Button>
            </div>
          ) : null}
          {packsQuery.isSuccess && packs.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              {t(query ? "ontology.list.noMatch" : "ontology.noPacks")}
            </p>
          ) : null}
          {packs.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-4">
                      {t("ontology.list.name")}
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      {t("ontology.model.group")}
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      {t("ontology.column.published")}
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      {t("ontology.column.sharedWith")}
                    </TableHead>
                    <TableHead className="pr-4 text-right">
                      {t("ontology.column.actions")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {packPages.pageItems.map((pack) => {
                    const published = latestPublished(pack)
                    const archived = Boolean(pack.archivedAt)
                    return (
                      <TableRow key={pack.id}>
                        <TableCell className="min-w-0 pl-4 sm:min-w-56">
                          <Link
                            className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:underline"
                            href={`/ontology/packs/${pack.id}`}
                          >
                            {pack.displayName}
                          </Link>
                          {archived ? (
                            <Badge className="ml-2" variant="outline">
                              {t("ontology.status.archived")}
                            </Badge>
                          ) : null}
                          {pack.systemKey ? (
                            <Badge className="ml-2" variant="secondary">
                              {t("ontology.system.badge")}
                            </Badge>
                          ) : null}
                          <span className="block text-xs text-muted-foreground">
                            {date.format(new Date(pack.updatedAt))}
                          </span>
                          {/* On a phone the group and published version sit under the name instead of in columns that scroll away. */}
                          <span className="mt-1 block text-xs text-muted-foreground sm:hidden">
                            {pack.groups[0] ? `${pack.groups[0]} · ` : ""}
                            {published
                              ? fillMessage(t("ontology.versionLabel"), {
                                  number: published.number,
                                })
                              : t("ontology.notPublished")}
                            {pack.sharing &&
                            (pack.sharing.count > 0 ||
                              (pack.sharing.departments ?? []).length > 0)
                              ? ` · ${sharedCount(t, pack.sharing.count, (pack.sharing.departments ?? []).length)}`
                              : ""}
                          </span>
                        </TableCell>
                        <TableCell className="hidden text-muted-foreground sm:table-cell">
                          {pack.groups[0] ?? "—"}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          {published ? (
                            fillMessage(t("ontology.versionLabel"), {
                              number: published.number,
                            })
                          ) : (
                            <span className="text-muted-foreground">
                              {t("ontology.notPublished")}
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <SharedWith
                            onOpen={() => setSharing(pack)}
                            pack={pack}
                          />
                        </TableCell>
                        <TableCell className="pr-4 text-right">
                          <div className="flex justify-end gap-1">
                            {pack.access.canShare ? (
                              <Button
                                aria-label={`${t("ontology.share.button")}: ${pack.displayName}`}
                                onClick={() => setSharing(pack)}
                                size="icon-sm"
                                type="button"
                                variant="ghost"
                              >
                                <Share2 aria-hidden="true" />
                              </Button>
                            ) : null}
                            {pack.access.canEdit && !archived ? (
                              <Button
                                aria-label={`${t("ontology.edit")}: ${pack.displayName}`}
                                onClick={() => setEditing(pack)}
                                size="icon-sm"
                                type="button"
                                variant="ghost"
                              >
                                <Pencil aria-hidden="true" />
                              </Button>
                            ) : null}
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          ) : null}
          {packs.length > 0 ? (
            <TablePagination
              currentPage={packPages.page}
              onPageChange={packPages.setPage}
              onPageSizeChange={packPages.setPageSize}
              pageSize={packPages.pageSize}
              totalItems={packPages.totalItems}
            />
          ) : null}
        </CardContent>
      </Card>

      <CreatePackFromDatabaseDialog
        key={fromDatabase ? "db-open" : "db-closed"}
        onCreated={(packId) => router.push(`/ontology/packs/${packId}`)}
        onOpenChange={setFromDatabase}
        open={fromDatabase}
      />
      <CreatePackDialog
        key={creating ? "open" : "closed"}
        onCreated={(pack) => router.push(`/ontology/packs/${pack.id}`)}
        onOpenChange={setCreating}
        open={creating}
      />
      {sharing ? (
        <OntologyShareDialog
          key={sharing.id}
          onOpenChange={(open) => {
            if (!open) setSharing(null)
          }}
          open
          ownPermissions={sharing.access.permissions ?? []}
          packId={sharing.id}
        />
      ) : null}
      {editing ? (
        <EditPackDialog
          key={editing.id}
          onOpenChange={(open) => {
            if (!open) setEditing(null)
          }}
          open
          pack={editing}
        />
      ) : null}
    </div>
  )
}
