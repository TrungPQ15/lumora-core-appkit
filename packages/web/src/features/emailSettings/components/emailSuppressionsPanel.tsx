"use client"

import { useEffect, useState } from "react"
import { Plus, Search, Trash2 } from "lucide-react"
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useAddEmailSuppressionMutation,
  useListEmailSuppressionsQuery,
  useRemoveEmailSuppressionMutation,
} from "@trungpq15/lumora-core-web/features/emailSettings/api/emailSettingsApi"
import { EmailSettingsSection } from "@trungpq15/lumora-core-web/features/emailSettings/components/emailSettingsSection"
import {
  emailSettingsLimits,
  EmailSuppressionReason,
  isEmailAddress,
  type EmailSuppression,
} from "@trungpq15/lumora-core-web/features/emailSettings/model/emailSettingsContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { RowActionsMenu } from "@trungpq15/lumora-core-web/shared/components/rowActionsMenu"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** Addresses this workspace never emails: added by hand, or refused for good by the mail server. */
export function EmailSuppressionsPanel({
  canManage,
}: Readonly<{ canManage: boolean }>) {
  const { locale, t } = useLocale()
  const [query, setQuery] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [adding, setAdding] = useState(false)
  const [removing, setRemoving] = useState<EmailSuppression | null>(null)
  const list = useListEmailSuppressionsQuery({
    searchTerm: search,
    page,
    pageSize,
  })
  const [remove, removeState] = useRemoveEmailSuppressionMutation()
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query.trim())
      setPage(1)
    }, 250)
    return () => clearTimeout(timer)
  }, [query])

  async function confirmRemove() {
    if (!removing) return
    try {
      await remove(removing.id).unwrap()
      notify.success(
        fillMessage(t("emailSettings.suppressions.removed"), {
          email: removing.email,
        })
      )
      setRemoving(null)
    } catch (error: unknown) {
      notify.error(
        getApiErrorMessage(error, t("emailSettings.suppressions.removeFailed"))
      )
    }
  }

  return (
    <EmailSettingsSection
      actions={
        canManage ? (
          <Button onClick={() => setAdding(true)} size="sm" type="button">
            <Plus aria-hidden="true" />
            {t("emailSettings.suppressions.add")}
          </Button>
        ) : null
      }
      description={t("emailSettings.suppressions.description")}
      id="email-suppressions"
      title={t("emailSettings.suppressions.title")}
    >
      <div className="relative mb-3 w-full sm:w-80">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label={t("emailSettings.suppressions.search")}
          className="h-9 pl-9"
          maxLength={254}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("emailSettings.suppressions.search")}
          type="search"
          value={query}
        />
      </div>
      {list.isLoading ? (
        <div aria-busy="true" className="space-y-2" role="status">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton className="h-9 w-full" key={index} />
          ))}
        </div>
      ) : list.isError ? (
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(
            list.error,
            t("emailSettings.suppressions.loadFailed")
          )}
        </p>
      ) : !list.data || list.data.totalItems === 0 ? (
        <p className="rounded-md border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
          {t(
            search
              ? "emailSettings.suppressions.noMatches"
              : "emailSettings.suppressions.empty"
          )}
        </p>
      ) : (
        <div className="overflow-hidden rounded-md border border-border">
          <div className="overflow-x-auto">
            <Table
              className={`sm:min-w-[680px] transition-opacity ${list.isFetching ? "opacity-60" : ""}`}
            >
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-3">
                    {t("emailSettings.suppressions.email")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("emailSettings.suppressions.reason")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("emailSettings.suppressions.note")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("emailSettings.suppressions.added")}
                  </TableHead>
                  <TableHead className="w-12 pr-3">
                    <span className="sr-only">{t("common.actions")}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {list.data.data.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="w-full max-w-0 pl-3 font-medium sm:w-auto sm:max-w-none">
                      <span className="block truncate">{item.email}</span>
                      {/* On a phone the secondary facts sit under the name instead of in columns that scroll away. */}
                      <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-normal text-muted-foreground sm:hidden">
                        <Badge
                          variant={
                            item.reason === EmailSuppressionReason.Rejected
                              ? "destructive"
                              : "muted"
                          }
                        >
                          {t(
                            item.reason === EmailSuppressionReason.Rejected
                              ? "emailSettings.suppressions.reasonRejected"
                              : "emailSettings.suppressions.reasonManual"
                          )}
                        </Badge>
                        <span className="tabular-nums">
                          {date(item.createdAt)}
                        </span>
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge
                        variant={
                          item.reason === EmailSuppressionReason.Rejected
                            ? "destructive"
                            : "muted"
                        }
                      >
                        {t(
                          item.reason === EmailSuppressionReason.Rejected
                            ? "emailSettings.suppressions.reasonRejected"
                            : "emailSettings.suppressions.reasonManual"
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden max-w-64 whitespace-normal text-xs text-muted-foreground sm:table-cell">
                      <span
                        className="line-clamp-2"
                        title={item.note ?? undefined}
                      >
                        {item.note ?? "—"}
                      </span>
                    </TableCell>
                    <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                      <span className="block tabular-nums">
                        {date(item.createdAt)}
                      </span>
                      <span className="block">
                        {item.createdBy ??
                          t("emailSettings.suppressions.bySystem")}
                      </span>
                    </TableCell>
                    <TableCell className="pr-3 text-right">
                      {canManage ? (
                        <RowActionsMenu
                          actions={[
                            {
                              id: "remove",
                              label: t("emailSettings.suppressions.remove"),
                              icon: <Trash2 aria-hidden="true" />,
                              destructive: true,
                              onSelect: () => setRemoving(item),
                            },
                          ]}
                          label={`${t("common.moreActions")}: ${item.email}`}
                        />
                      ) : null}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <TablePagination
            currentPage={page}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size)
              setPage(1)
            }}
            pageSize={pageSize}
            totalItems={list.data.totalItems}
          />
        </div>
      )}

      {adding ? (
        <AddSuppressionDialog onClose={() => setAdding(false)} />
      ) : null}
      <AlertDialog
        onOpenChange={(open) => {
          if (!open && !removeState.isLoading) setRemoving(null)
        }}
        open={removing !== null}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("emailSettings.suppressions.removeTitle")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {fillMessage(t("emailSettings.suppressions.removeBody"), {
                email: removing?.email ?? "",
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={removeState.isLoading}>
              {t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={removeState.isLoading}
              onClick={(event) => {
                event.preventDefault()
                void confirmRemove()
              }}
            >
              {t("emailSettings.suppressions.remove")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </EmailSettingsSection>
  )
}

function AddSuppressionDialog({ onClose }: Readonly<{ onClose: () => void }>) {
  const { t } = useLocale()
  const [email, setEmail] = useState("")
  const [note, setNote] = useState("")
  const [error, setError] = useState("")
  const [add, state] = useAddEmailSuppressionMutation()
  const valid = isEmailAddress(email.trim())

  async function submit() {
    if (!valid) {
      setError(t("emailSettings.invalidEmail"))
      return
    }
    try {
      const added = await add({
        email: email.trim(),
        note: note.trim() || null,
      }).unwrap()
      notify.success(
        fillMessage(t("emailSettings.suppressions.addedToast"), {
          email: added.email,
        })
      )
      onClose()
    } catch (problem: unknown) {
      setError(
        getApiErrorMessage(problem, t("emailSettings.suppressions.addFailed"))
      )
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !state.isLoading) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("emailSettings.suppressions.addTitle")}</DialogTitle>
          <DialogDescription>
            {t("emailSettings.suppressions.addDescription")}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-3"
          id="email-suppression-form"
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <div className="space-y-1.5">
            <Label htmlFor="email-suppression-email">
              {t("emailSettings.suppressions.email")}
            </Label>
            <Input
              autoFocus
              id="email-suppression-email"
              maxLength={emailSettingsLimits.address}
              onChange={(event) => {
                setEmail(event.target.value)
                setError("")
              }}
              placeholder="name@example.com"
              type="email"
              value={email}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email-suppression-note">
              {t("emailSettings.suppressions.noteOptional")}
            </Label>
            <Textarea
              className="min-h-16"
              id="email-suppression-note"
              maxLength={emailSettingsLimits.note}
              onChange={(event) => setNote(event.target.value)}
              value={note}
            />
          </div>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
        </form>
        <DialogFooter>
          <Button
            disabled={state.isLoading}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={!email.trim()}
            form="email-suppression-form"
            loading={state.isLoading}
            type="submit"
          >
            {t("emailSettings.suppressions.add")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
