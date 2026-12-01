"use client"

import { useEffect, useState, type ReactNode } from "react"
import { Check, ChevronRight, Copy, Search } from "lucide-react"
import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import { useBankTransferReceiptsQuery } from "@trungpq15/lumora-core-web/features/billing/api/billingAdminApi"
import {
  BankTransferReceiptOutcome,
  BankTransferReceiptView,
  type BankTransferReceipt,
} from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"
import {
  PaymentStatus,
  SubscriptionPlan,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { receiptShortfall } from "@trungpq15/lumora-core-web/features/billing/model/billingPresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { FilterTabs } from "@trungpq15/lumora-core-web/shared/components/filterTabs"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type BadgeVariant = "success" | "warning" | "destructive" | "muted"

const outcomeViews: Record<
  BankTransferReceiptOutcome,
  { variant: BadgeVariant; label: MessageKey; guide: MessageKey }
> = {
  [BankTransferReceiptOutcome.Matched]: {
    variant: "success",
    label: "billingAdmin.receiptOutcome.Matched",
    guide: "billingAdmin.receiptGuide.Matched",
  },
  [BankTransferReceiptOutcome.AlreadyPaid]: {
    variant: "warning",
    label: "billingAdmin.receiptOutcome.AlreadyPaid",
    guide: "billingAdmin.receiptGuide.AlreadyPaid",
  },
  [BankTransferReceiptOutcome.Underpaid]: {
    variant: "warning",
    label: "billingAdmin.receiptOutcome.Underpaid",
    guide: "billingAdmin.receiptGuide.Underpaid",
  },
  [BankTransferReceiptOutcome.Unmatched]: {
    variant: "destructive",
    label: "billingAdmin.receiptOutcome.Unmatched",
    guide: "billingAdmin.receiptGuide.Unmatched",
  },
  [BankTransferReceiptOutcome.PaymentClosed]: {
    variant: "warning",
    label: "billingAdmin.receiptOutcome.PaymentClosed",
    guide: "billingAdmin.receiptGuide.PaymentClosed",
  },
  [BankTransferReceiptOutcome.Ignored]: {
    variant: "muted",
    label: "billingAdmin.receiptOutcome.Ignored",
    guide: "billingAdmin.receiptGuide.Ignored",
  },
}

const planLabels: Record<SubscriptionPlan, MessageKey> = {
  [SubscriptionPlan.OneMonth]: "billingAdmin.planShort1",
  [SubscriptionPlan.SixMonths]: "billingAdmin.planShort6",
  [SubscriptionPlan.OneYear]: "billingAdmin.planShort12",
}

const paymentStatusLabels: Record<PaymentStatus, MessageKey> = {
  [PaymentStatus.Pending]: "audit.paymentStatus.pending",
  [PaymentStatus.Succeeded]: "audit.paymentStatus.succeeded",
  [PaymentStatus.Failed]: "audit.paymentStatus.failed",
}

/**
 * Transfers the bank account reported, for reconciliation: which ones activated a plan, and which money
 * (underpaid, unknown code, paid twice, cancelled payment) someone has to refund or settle by hand.
 */
export function BankTransferReceiptsPanel() {
  const { locale, t } = useLocale()
  const [view, setView] = useState(BankTransferReceiptView.All)
  const [query, setQuery] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [selected, setSelected] = useState<BankTransferReceipt | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setSearch(query.trim()), 300)
    return () => clearTimeout(timer)
  }, [query])

  const searchPending = search !== query.trim()
  const receipts = useBankTransferReceiptsQuery(
    { view, searchTerm: search || undefined, page, pageSize },
    { skip: searchPending, refetchOnMountOrArgChange: true }
  )
  const latest =
    !searchPending && !receipts.isError ? receipts.currentData : undefined
  // Keep the last page on screen (dimmed) while the next view, search or page loads.
  const [lastShown, setLastShown] = useState(latest)
  if (latest && latest !== lastShown) setLastShown(latest)
  const stale =
    !latest && !receipts.isError && (receipts.isFetching || searchPending)
  const data = latest ?? (stale ? lastShown : undefined)
  const refreshing = stale && Boolean(data)
  const rows = data?.data ?? []

  const vnd = (amount: number) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(amount)
  const time = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))

  const counts = data?.counts
  const tabs = [
    {
      value: BankTransferReceiptView.All,
      label: t("billingAdmin.receiptsViewAll"),
      count: counts?.all ?? 0,
    },
    {
      value: BankTransferReceiptView.NeedsReview,
      label: t("billingAdmin.receiptsViewNeedsReview"),
      count: counts?.needsReview ?? 0,
      attention: true,
    },
    {
      value: BankTransferReceiptView.Matched,
      label: t("billingAdmin.receiptsViewMatched"),
      count: counts?.matched ?? 0,
    },
    {
      value: BankTransferReceiptView.Ignored,
      label: t("billingAdmin.receiptsViewIgnored"),
      count: counts?.ignored ?? 0,
    },
  ]

  const emptyMessage: MessageKey = search
    ? "billingAdmin.receiptsNoMatches"
    : view === BankTransferReceiptView.All
      ? "billingAdmin.receiptsEmpty"
      : "billingAdmin.receiptsEmptyView"

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="border-b border-border/70 px-4 py-3 sm:px-5">
        <p className="text-sm font-medium text-foreground">
          {t("billingAdmin.receiptsTitle")}
        </p>
        <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
          {t("billingAdmin.receiptsHint")}
        </p>
      </div>
      <div className="flex flex-col gap-2 border-b border-border/70 px-4 py-2.5 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs
          label={t("billingAdmin.receiptsFilter")}
          onChange={(next) => {
            setView(next)
            setPage(1)
          }}
          tabs={tabs}
          value={view}
        />
        <div className="relative w-full lg:w-[360px]">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={t("billingAdmin.receiptsSearch")}
            className="h-9 pl-9 text-sm"
            maxLength={100}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder={t("billingAdmin.receiptsSearch")}
            type="search"
            value={query}
          />
        </div>
      </div>

      {!data && !receipts.isError ? (
        <div
          aria-busy="true"
          className="divide-y divide-border/70 px-4 sm:px-5"
          role="status"
        >
          {Array.from({ length: 4 }, (_, index) => (
            <div
              aria-hidden="true"
              className="flex items-center gap-6 py-3.5"
              key={index}
            >
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-3.5 w-40" />
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="ml-auto h-5 w-24 rounded-full" />
            </div>
          ))}
        </div>
      ) : null}
      {receipts.isError ? (
        <div className="p-4">
          <Alert role="alert" variant="destructive">
            <AlertDescription className="flex flex-wrap items-center gap-3">
              {getApiErrorMessage(
                receipts.error,
                t("billingAdmin.receiptsLoadFailed")
              )}
              <Button
                onClick={() => void receipts.refetch()}
                size="sm"
                variant="outline"
              >
                {t("billingAdmin.retry")}
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      ) : null}
      {data && rows.length === 0 ? (
        <p className="px-6 py-14 text-center text-sm text-muted-foreground">
          {t(emptyMessage)}
        </p>
      ) : null}
      {data && rows.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <Table
              aria-busy={refreshing}
              className={`sm:min-w-[860px] transition-opacity duration-150 ${refreshing ? "opacity-60" : ""}`}
            >
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="hidden pl-4 sm:table-cell sm:pl-5">
                    {t("billingAdmin.receiptsReceived")}
                  </TableHead>
                  <TableHead className="pl-4 sm:pl-2">
                    {t("billingAdmin.receiptsPayer")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("billingAdmin.receiptsCode")}
                  </TableHead>
                  <TableHead className="hidden text-right sm:table-cell">
                    {t("billingAdmin.receiptsAmount")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("billingAdmin.receiptsResult")}
                  </TableHead>
                  <TableHead className="w-14 pr-4 sm:pr-5">
                    <span className="sr-only">{t("common.actions")}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((receipt) => {
                  const outcome = outcomeViews[receipt.outcome]
                  const shortfall =
                    receipt.outcome === BankTransferReceiptOutcome.Underpaid
                      ? receiptShortfall(receipt)
                      : 0
                  return (
                    <TableRow
                      className="cursor-pointer"
                      key={receipt.id}
                      onClick={() => setSelected(receipt)}
                    >
                      <TableCell className="hidden py-3 pl-4 text-xs tabular-nums text-muted-foreground sm:table-cell sm:pl-5">
                        {time(receipt.receivedAt)}
                      </TableCell>
                      <TableCell className="w-full max-w-0 pl-4 sm:w-auto sm:max-w-[240px] sm:pl-2">
                        {receipt.payment ? (
                          <PersonIdentity
                            email={receipt.payment.email}
                            name={receipt.payment.name ?? receipt.payment.email}
                            size="sm"
                            userId={receipt.payment.userId}
                          />
                        ) : receipt.transferType === "out" ? (
                          <span
                            className="block truncate text-sm text-muted-foreground"
                            title={receipt.content}
                          >
                            {receipt.content}
                          </span>
                        ) : (
                          <>
                            <span className="block text-sm text-muted-foreground">
                              {t("billingAdmin.receiptsUnknownPayer")}
                            </span>
                            <span
                              className="block truncate text-xs text-muted-foreground"
                              title={receipt.content}
                            >
                              {receipt.content}
                            </span>
                          </>
                        )}
                        {/* On a phone the secondary facts sit under the name instead of in columns that scroll away. */}
                        <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:hidden">
                          <Badge variant={outcome.variant}>
                            {t(outcome.label)}
                          </Badge>
                          <span className="tabular-nums">
                            {vnd(receipt.amount)}
                          </span>
                          <span className="tabular-nums">
                            {time(receipt.receivedAt)}
                          </span>
                        </span>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {receipt.paymentCode ? (
                          <span className="font-mono text-xs">
                            {receipt.paymentCode}
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            {t("billingAdmin.receiptsNoCode")}
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="hidden text-right sm:table-cell">
                        <span
                          className={`block text-sm tabular-nums ${receipt.transferType === "out" ? "text-muted-foreground" : "font-medium"}`}
                        >
                          {receipt.transferType === "out" ? "−" : ""}
                          {vnd(receipt.amount)}
                        </span>
                        {shortfall > 0 ? (
                          <span className="block text-xs tabular-nums text-warning-foreground">
                            {t("billingAdmin.receiptsShortBy").replace(
                              "{amount}",
                              vnd(shortfall)
                            )}
                          </span>
                        ) : null}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge variant={outcome.variant}>
                          {t(outcome.label)}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-4 text-right sm:pr-5">
                        <Button
                          aria-label={`${t("billingAdmin.receiptsDetails")}: ${receipt.paymentCode ?? receipt.providerTransactionId}`}
                          onClick={(event) => {
                            event.stopPropagation()
                            setSelected(receipt)
                          }}
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                        >
                          <ChevronRight aria-hidden="true" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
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
            totalItems={data.totalItems}
          />
        </>
      ) : null}

      <ReceiptDetailDialog
        onClose={() => setSelected(null)}
        receipt={selected}
        time={time}
        vnd={vnd}
      />
    </section>
  )
}

function ReceiptDetailDialog({
  receipt,
  onClose,
  vnd,
  time,
}: Readonly<{
  receipt: BankTransferReceipt | null
  onClose: () => void
  vnd: (amount: number) => string
  time: (value: string) => string
}>) {
  const { t } = useLocale()
  const outcome = receipt ? outcomeViews[receipt.outcome] : null
  const shortfall =
    receipt?.outcome === BankTransferReceiptOutcome.Underpaid
      ? receiptShortfall(receipt)
      : 0

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open={!!receipt}
    >
      <DialogContent className="sm:max-w-xl">
        {receipt && outcome ? (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2 pr-8">
                <DialogTitle>
                  {t("billingAdmin.receiptsDetailTitle")}
                </DialogTitle>
                <Badge variant={outcome.variant}>{t(outcome.label)}</Badge>
              </div>
              <DialogDescription>{time(receipt.receivedAt)}</DialogDescription>
            </DialogHeader>

            <div
              className={`rounded-lg border px-4 py-3 ${outcome.variant === "destructive" ? "border-destructive/30 bg-destructive/5" : outcome.variant === "warning" ? "border-warning/30 bg-warning/10" : "border-border bg-muted/40"}`}
            >
              <p className="text-xs font-medium text-foreground">
                {t("billingAdmin.receiptsNextStep")}
              </p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {t(outcome.guide)}
              </p>
            </div>

            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              <Field label={t("billingAdmin.receiptsAmount")}>
                <span className="text-base font-semibold tabular-nums">
                  {receipt.transferType === "out" ? "−" : ""}
                  {vnd(receipt.amount)}
                </span>
              </Field>
              {receipt.payment ? (
                <Field label={t("billingAdmin.receiptsDue")}>
                  <span className="tabular-nums">
                    {vnd(receipt.payment.expectedAmount)}
                  </span>
                  {shortfall > 0 ? (
                    <span className="ml-2 text-xs text-warning-foreground">
                      {t("billingAdmin.receiptsShortBy").replace(
                        "{amount}",
                        vnd(shortfall)
                      )}
                    </span>
                  ) : null}
                </Field>
              ) : null}
              <Field label={t("billingAdmin.receiptsCode")}>
                {receipt.paymentCode ? (
                  <span className="font-mono">{receipt.paymentCode}</span>
                ) : (
                  <span className="text-muted-foreground">
                    {t("billingAdmin.receiptsNoCode")}
                  </span>
                )}
              </Field>
              {receipt.payment ? (
                <Field label={t("billingAdmin.receiptsPayment")}>
                  {t(planLabels[receipt.payment.plan])} ·{" "}
                  {t(paymentStatusLabels[receipt.payment.status])}
                </Field>
              ) : null}
              <Field
                className="sm:col-span-2"
                label={t("billingAdmin.receiptsMemo")}
              >
                <span className="break-words">{receipt.content}</span>
              </Field>
            </dl>

            {receipt.payment ? (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-4 py-3">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    {t("billingAdmin.receiptsPayer")}
                  </p>
                  {receipt.payment.name ? (
                    <p className="truncate text-sm font-medium">
                      {receipt.payment.name}
                    </p>
                  ) : null}
                  <p className="truncate text-sm">{receipt.payment.email}</p>
                </div>
                <CopyButton
                  label={t("billingAdmin.receiptsCopyEmail")}
                  value={receipt.payment.email}
                />
              </div>
            ) : null}

            <dl className="grid gap-x-6 gap-y-3 border-t border-border/70 pt-4 text-xs sm:grid-cols-2">
              <Field label={t("billingAdmin.receiptsBank")}>
                {receipt.gateway}
              </Field>
              <Field label={t("billingAdmin.receiptsAccount")}>
                <span className="font-mono">{receipt.accountNumber}</span>
              </Field>
              <Field label={t("billingAdmin.receiptsReference")}>
                <span className="font-mono">
                  {receipt.referenceCode ?? "—"}
                </span>
              </Field>
              <Field label={t("billingAdmin.receiptsBankTime")}>
                {receipt.transactionDate ?? "—"}
              </Field>
              <Field label={t("billingAdmin.receiptsTransactionId")}>
                <span className="font-mono">
                  {receipt.provider} #{receipt.providerTransactionId}
                </span>
              </Field>
            </dl>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

function Field({
  label,
  children,
  className = "",
}: Readonly<{ label: string; children: ReactNode; className?: string }>) {
  return (
    <div className={`min-w-0 ${className}`}>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-sm text-foreground">{children}</dd>
    </div>
  )
}

function CopyButton({
  label,
  value,
}: Readonly<{ label: string; value: string }>) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])
  return (
    <Button
      className="shrink-0"
      onClick={() => {
        void navigator.clipboard?.writeText(value).then(() => setCopied(true))
      }}
      size="sm"
      type="button"
      variant="outline"
    >
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      {copied ? t("billingAdmin.receiptsCopied") : label}
    </Button>
  )
}
