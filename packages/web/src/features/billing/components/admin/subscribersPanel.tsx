"use client"

import { useDeferredValue, useState } from "react"
import { Ban, History, Plus, Search, UserCog } from "lucide-react"
import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Input,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import { useSubscribersQuery } from "@trungpq15/lumora-core-web/features/billing/api/billingAdminApi"
import { GrantSubscriptionDialog } from "@trungpq15/lumora-core-web/features/billing/components/admin/grantSubscriptionDialog"
import { RevokeSubscriptionDialog } from "@trungpq15/lumora-core-web/features/billing/components/admin/revokeSubscriptionDialog"
import {
  accessMethodNames,
  SubscriberHistorySheet,
} from "@trungpq15/lumora-core-web/features/billing/components/admin/subscriberHistorySheet"
import type { Subscriber } from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"
import {
  SubscriptionTier,
  paidTiers,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { periodLabels } from "@trungpq15/lumora-core-web/features/billing/model/tierPresentation"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { FilterTabs } from "@trungpq15/lumora-core-web/shared/components/filterTabs"
import { RowActionsMenu } from "@trungpq15/lumora-core-web/shared/components/rowActionsMenu"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type TierFilter = "all" | SubscriptionTier

const countKeys = {
  [SubscriptionTier.Pro]: "pro",
  [SubscriptionTier.Max]: "max",
  [SubscriptionTier.Ultra]: "ultra",
} as const

/** Accounts with paid access now or before; a platform admin sets a plan by hand from here. */
export function SubscribersPanel() {
  const { locale, t } = useLocale()
  const [query, setQuery] = useState("")
  const search = useDeferredValue(query.trim())
  const [filter, setFilter] = useState<TierFilter>("all")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)
  const [granting, setGranting] = useState<Subscriber | null | undefined>(
    undefined
  )
  const [revoking, setRevoking] = useState<Subscriber | null>(null)
  const [history, setHistory] = useState<Subscriber | null>(null)
  const subscribers = useSubscribersQuery({
    search: search || undefined,
    tier: filter === "all" ? undefined : filter,
    page,
    pageSize,
  })
  const data = subscribers.currentData
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
      new Date(value)
    )
  // The last answer's counts stay while another filter loads.
  const counts = subscribers.data?.counts
  const tabs = [
    {
      value: "all" as const,
      label: t("billingAdmin.subscribersAll"),
      count: counts?.all ?? 0,
    },
    ...paidTiers.map((tier) => ({
      value: tier,
      label: t(tierNames[tier]),
      count: counts?.[countKeys[tier]] ?? 0,
    })),
    {
      value: SubscriptionTier.Free,
      label: t("billingAdmin.subscribersEnded"),
      count: counts?.ended ?? 0,
    },
  ]
  // A running Stripe subscription is changed in Stripe, not by hand.
  const stripeBlock = (subscriber: Subscriber) =>
    subscriber.accessMethod === "Stripe" && subscriber.isActive
      ? t("billingAdmin.grantStripeBlocked")
      : undefined

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div>
          <p className="text-sm font-medium text-foreground">
            {t("billingAdmin.subscribersTitle")}
          </p>
          <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
            {t("billingAdmin.subscribersHint")}
          </p>
        </div>
        <Button onClick={() => setGranting(null)} size="sm">
          <Plus aria-hidden="true" />
          {t("billingAdmin.grantTitle")}
        </Button>
      </div>
      <div className="flex flex-col gap-2 border-b border-border/70 px-4 py-2.5 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs
          label={t("billingAdmin.subscribersFilter")}
          onChange={(next) => {
            setFilter(next)
            setPage(1)
          }}
          tabs={tabs}
          value={filter}
        />
        <div className="relative w-full lg:w-[320px]">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={t("billingAdmin.subscribersSearch")}
            className="h-9 pl-9 text-sm"
            maxLength={100}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder={t("billingAdmin.subscribersSearch")}
            type="search"
            value={query}
          />
        </div>
      </div>

      {!data && !subscribers.isError ? (
        <div className="space-y-2 p-4" role="status">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>
      ) : null}
      {subscribers.isError ? (
        <div className="p-4">
          <Alert role="alert" variant="destructive">
            <AlertDescription className="flex flex-wrap items-center gap-3">
              {getApiErrorMessage(
                subscribers.error,
                t("billingAdmin.loadFailed")
              )}
              <Button
                onClick={() => void subscribers.refetch()}
                size="sm"
                variant="outline"
              >
                {t("billingAdmin.retry")}
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      ) : null}
      {data && data.items.length === 0 ? (
        <p className="px-6 py-14 text-center text-sm text-muted-foreground">
          {t(
            search
              ? "billingAdmin.subscribersNoMatches"
              : "billingAdmin.subscribersEmpty"
          )}
        </p>
      ) : null}
      {data && data.items.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <Table className="sm:min-w-[760px]">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-4 sm:pl-5">
                    {t("billingAdmin.subscribersAccount")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("billingAdmin.grantPlan")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("billingAdmin.subscribersUntil")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("billingAdmin.subscribersMethod")}
                  </TableHead>
                  <TableHead className="w-14 pr-4 sm:pr-5">
                    <span className="sr-only">{t("common.actions")}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.items.map((subscriber) => (
                  <TableRow
                    data-testid="subscriber-row"
                    key={subscriber.userId}
                  >
                    <TableCell className="w-full max-w-0 py-3 pl-4 sm:w-auto sm:max-w-[260px] sm:pl-5">
                      <PersonIdentity
                        email={subscriber.email}
                        name={subscriber.fullName ?? subscriber.email}
                        userId={subscriber.userId}
                      />
                      {/* On a phone the secondary facts sit under the name instead of in columns that scroll away. */}
                      <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:hidden">
                        <Badge
                          variant={subscriber.isActive ? "success" : "muted"}
                        >
                          {t(tierNames[subscriber.tier])}
                        </Badge>
                        <span>{t(periodLabels[subscriber.plan])}</span>
                        <span className="tabular-nums">
                          {date(subscriber.expiresAt)}
                        </span>
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <span className="flex flex-wrap items-center gap-1.5">
                        <Badge
                          variant={subscriber.isActive ? "success" : "muted"}
                        >
                          {t(tierNames[subscriber.tier])}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {t(periodLabels[subscriber.plan])}
                        </span>
                      </span>
                      {subscriber.scheduledTier &&
                      subscriber.scheduledTierAt ? (
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          {t("billing.scheduledChange")
                            .replace(
                              "{plan}",
                              t(tierNames[subscriber.scheduledTier])
                            )
                            .replace(
                              "{date}",
                              date(subscriber.scheduledTierAt)
                            )}
                        </span>
                      ) : null}
                    </TableCell>
                    <TableCell className="hidden text-sm tabular-nums sm:table-cell">
                      {subscriber.isActive ? (
                        date(subscriber.expiresAt)
                      ) : (
                        <span className="text-muted-foreground">
                          {t("billingAdmin.subscribersEndedOn").replace(
                            "{date}",
                            date(subscriber.expiresAt)
                          )}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="hidden text-sm sm:table-cell">
                      {t(
                        accessMethodNames[subscriber.accessMethod] ??
                          "billingAdmin.method.Simulated"
                      )}
                    </TableCell>
                    <TableCell className="pr-4 text-right sm:pr-5">
                      <RowActionsMenu
                        actions={[
                          {
                            id: "grant",
                            label: t(
                              subscriber.isActive
                                ? "billingAdmin.adjustTitle"
                                : "billingAdmin.grantSetPlan"
                            ),
                            icon: (
                              <UserCog aria-hidden="true" className="size-4" />
                            ),
                            onSelect: () => setGranting(subscriber),
                            disabledReason: stripeBlock(subscriber),
                          },
                          ...(subscriber.isActive
                            ? [
                                {
                                  id: "revoke",
                                  label: t("billingAdmin.revokeTitle"),
                                  icon: (
                                    <Ban
                                      aria-hidden="true"
                                      className="size-4"
                                    />
                                  ),
                                  onSelect: () => setRevoking(subscriber),
                                  disabledReason: stripeBlock(subscriber),
                                  destructive: true,
                                },
                              ]
                            : []),
                          {
                            id: "history",
                            label: t("billingAdmin.historyTitle"),
                            icon: (
                              <History aria-hidden="true" className="size-4" />
                            ),
                            onSelect: () => setHistory(subscriber),
                          },
                        ]}
                        label={`${t("common.actions")}: ${subscriber.email}`}
                      />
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
            totalItems={data.total}
          />
        </>
      ) : null}

      <GrantSubscriptionDialog
        onClose={() => setGranting(undefined)}
        subscriber={granting}
      />
      <RevokeSubscriptionDialog
        onClose={() => setRevoking(null)}
        subscriber={revoking}
      />
      <SubscriberHistorySheet
        onClose={() => setHistory(null)}
        subscriber={history}
      />
    </section>
  )
}
