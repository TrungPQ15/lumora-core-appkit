"use client"

import { useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"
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
  useBillingPromotionsQuery,
  useDeleteBillingPromotionMutation,
} from "@trungpq15/lumora-core-web/features/billing/api/billingAdminApi"
import {
  BillingPromotionState,
  type BillingPromotion,
} from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"
import {
  BillingPromotionKind,
  SubscriptionPlan,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { PromotionEditorDialog } from "@trungpq15/lumora-core-web/features/billing/components/admin/promotionEditorDialog"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { RowActionsMenu } from "@trungpq15/lumora-core-web/shared/components/rowActionsMenu"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

const stateViews: Record<
  BillingPromotionState,
  {
    label: MessageKey
    variant: "success" | "warning" | "secondary" | "outline"
  }
> = {
  [BillingPromotionState.Live]: {
    label: "billingAdmin.stateLive",
    variant: "success",
  },
  [BillingPromotionState.Scheduled]: {
    label: "billingAdmin.stateScheduled",
    variant: "warning",
  },
  [BillingPromotionState.Ended]: {
    label: "billingAdmin.stateEnded",
    variant: "secondary",
  },
  [BillingPromotionState.Inactive]: {
    label: "billingAdmin.stateInactive",
    variant: "outline",
  },
  [BillingPromotionState.LimitReached]: {
    label: "billingAdmin.stateLimitReached",
    variant: "secondary",
  },
}

const shortPlanLabels: Record<SubscriptionPlan, MessageKey> = {
  [SubscriptionPlan.OneMonth]: "billingAdmin.planShort1",
  [SubscriptionPlan.SixMonths]: "billingAdmin.planShort6",
  [SubscriptionPlan.OneYear]: "billingAdmin.planShort12",
}

type EditorState = { promotion: BillingPromotion | null } | null

/** Campaigns or coupons with their window, use count and state. */
export function PromotionsPanel({
  kind,
}: Readonly<{ kind: BillingPromotionKind }>) {
  const { locale, t } = useLocale()
  const promotions = useBillingPromotionsQuery()
  const [editor, setEditor] = useState<EditorState>(null)
  const [deleting, setDeleting] = useState<BillingPromotion | null>(null)
  const [deleteError, setDeleteError] = useState("")
  const [remove, removeState] = useDeleteBillingPromotionMutation()
  const isCoupon = kind === BillingPromotionKind.Coupon
  const items =
    promotions.currentData?.filter((promotion) => promotion.kind === kind) ?? []
  const pagination = useClientPagination(items)
  const date = (value: string | null) =>
    value
      ? new Intl.DateTimeFormat(locale, {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(new Date(value))
      : t("billingAdmin.noEnd")

  async function confirmDelete() {
    if (!deleting) return
    setDeleteError("")
    try {
      await remove({ id: deleting.id, version: deleting.version }).unwrap()
      setDeleting(null)
    } catch (error: unknown) {
      setDeleteError(getApiErrorMessage(error, t("billingAdmin.deleteFailed")))
    }
  }

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground">
            {t(
              isCoupon ? "billingAdmin.tabCoupons" : "billingAdmin.tabCampaigns"
            )}{" "}
            <span className="ml-1 font-normal tabular-nums text-muted-foreground">
              {promotions.currentData ? items.length : "—"}
            </span>
          </p>
          <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
            {t(
              isCoupon ? "billingAdmin.couponHint" : "billingAdmin.campaignHint"
            )}
          </p>
        </div>
        <Button
          className="shrink-0"
          onClick={() => setEditor({ promotion: null })}
          type="button"
        >
          <Plus aria-hidden="true" />
          {t(isCoupon ? "billingAdmin.newCoupon" : "billingAdmin.newCampaign")}
        </Button>
      </div>

      {promotions.isLoading ? (
        <div
          aria-busy="true"
          className="divide-y divide-border/70 px-4 sm:px-5"
          role="status"
        >
          {Array.from({ length: 3 }, (_, index) => (
            <div
              aria-hidden="true"
              className="flex items-center gap-6 py-3.5"
              key={index}
            >
              <Skeleton className="h-3.5 w-40" />
              <Skeleton className="h-3.5 w-16" />
              <Skeleton className="ml-auto h-5 w-20 rounded-full" />
            </div>
          ))}
        </div>
      ) : null}
      {promotions.isError ? (
        <div className="p-4">
          <Alert role="alert" variant="destructive">
            <AlertDescription className="flex flex-wrap items-center gap-3">
              {getApiErrorMessage(
                promotions.error,
                t("billingAdmin.loadFailed")
              )}
              <Button
                onClick={() => void promotions.refetch()}
                size="sm"
                variant="outline"
              >
                {t("billingAdmin.retry")}
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      ) : null}
      {promotions.currentData && items.length === 0 ? (
        <p className="px-6 py-14 text-center text-sm text-muted-foreground">
          {t(isCoupon ? "billingAdmin.noCoupons" : "billingAdmin.noCampaigns")}
        </p>
      ) : null}
      {items.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <Table className="sm:min-w-[820px]">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-4 sm:pl-5">
                    {t(isCoupon ? "billingAdmin.code" : "billingAdmin.name")}
                  </TableHead>
                  <TableHead className="hidden text-right sm:table-cell">
                    {t("billingAdmin.percent")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("billingAdmin.plans")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("billingAdmin.window")}
                  </TableHead>
                  <TableHead className="hidden text-right sm:table-cell">
                    {t("billingAdmin.uses")}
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
                {pagination.pageItems.map((promotion) => {
                  const state = stateViews[promotion.state]
                  return (
                    <TableRow key={promotion.id}>
                      <TableCell className="py-3 pl-4 sm:pl-5">
                        <span
                          className={`block text-sm font-medium ${isCoupon ? "font-mono" : ""}`}
                        >
                          {isCoupon ? promotion.code : promotion.name}
                        </span>
                        {isCoupon ? (
                          <span className="block text-xs text-muted-foreground">
                            {promotion.name}
                          </span>
                        ) : null}
                        {/* On a phone the secondary facts sit under the name instead of in columns that scroll away. */}
                        <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:hidden">
                          <Badge variant={state.variant}>
                            {t(state.label)}
                          </Badge>
                          <span className="tabular-nums">
                            -{promotion.discountPercent}%
                          </span>
                          <span className="tabular-nums">
                            {date(promotion.startsAt)} →{" "}
                            {date(promotion.endsAt)}
                          </span>
                        </span>
                      </TableCell>
                      <TableCell className="hidden text-right text-sm tabular-nums sm:table-cell">
                        -{promotion.discountPercent}%
                      </TableCell>
                      <TableCell className="hidden text-xs sm:table-cell">
                        {promotion.plans
                          .map((plan) => t(shortPlanLabels[plan]))
                          .join(", ")}
                      </TableCell>
                      <TableCell className="hidden text-xs tabular-nums text-muted-foreground sm:table-cell">
                        {date(promotion.startsAt)} → {date(promotion.endsAt)}
                      </TableCell>
                      <TableCell className="hidden text-right text-sm tabular-nums sm:table-cell">
                        {promotion.redemptionCount}
                        {promotion.maxRedemptions ? (
                          <span className="text-muted-foreground">
                            {" "}
                            / {promotion.maxRedemptions}
                          </span>
                        ) : null}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge variant={state.variant}>{t(state.label)}</Badge>
                      </TableCell>
                      <TableCell className="pr-4 text-right sm:pr-5">
                        <RowActionsMenu
                          actions={[
                            {
                              id: "edit",
                              label: t("common.edit"),
                              icon: <Pencil aria-hidden="true" />,
                              onSelect: () => setEditor({ promotion }),
                            },
                            {
                              id: "delete",
                              label: t("common.delete"),
                              icon: <Trash2 aria-hidden="true" />,
                              destructive: true,
                              separatorBefore: true,
                              disabledReason:
                                promotion.redemptionCount > 0
                                  ? t("billingAdmin.deleteUsedHint")
                                  : undefined,
                              onSelect: () => {
                                setDeleteError("")
                                setDeleting(promotion)
                              },
                            },
                          ]}
                          label={`${t("common.moreActions")}: ${promotion.name}`}
                        />
                      </TableCell>
                    </TableRow>
                  )
                })}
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

      {editor ? (
        <PromotionEditorDialog
          key={editor.promotion?.id ?? "new"}
          kind={kind}
          onOpenChange={(open) => {
            if (!open) setEditor(null)
          }}
          open
          promotion={editor.promotion}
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
              {t("common.delete")}: {deleting?.name}
            </DialogTitle>
            <DialogDescription>
              {t("billingAdmin.deleteHint")}
            </DialogDescription>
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
