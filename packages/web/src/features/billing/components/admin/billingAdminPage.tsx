"use client"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { BankTransferReceiptsPanel } from "@trungpq15/lumora-core-web/features/billing/components/admin/bankTransferReceiptsPanel"
import { BillingPlansPanel } from "@trungpq15/lumora-core-web/features/billing/components/admin/billingPlansPanel"
import { SubscribersPanel } from "@trungpq15/lumora-core-web/features/billing/components/admin/subscribersPanel"
import { PromotionsPanel } from "@trungpq15/lumora-core-web/features/billing/components/admin/promotionsPanel"
import { BillingPromotionKind } from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** Prices, limits, trial, campaigns and coupons, the bank transfers received, and (for platform admins) paid accounts. */
export function BillingAdminPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  if (!hasPermission(session, PermissionCode.BillingManage)) return null
  const canGrant = hasPermission(
    session,
    PermissionCode.BillingGrantSubscription
  )

  return (
    <div className="w-full">
      <PageHeading title={t("nav.billingAdmin")} />
      <Tabs defaultValue="plans">
        <TabsList className="mb-4 max-w-full justify-start overflow-x-auto">
          <TabsTrigger value="plans">{t("billingAdmin.tabPlans")}</TabsTrigger>
          <TabsTrigger value="campaigns">
            {t("billingAdmin.tabCampaigns")}
          </TabsTrigger>
          <TabsTrigger value="coupons">
            {t("billingAdmin.tabCoupons")}
          </TabsTrigger>
          <TabsTrigger value="transfers">
            {t("billingAdmin.tabTransfers")}
          </TabsTrigger>
          {canGrant ? (
            <TabsTrigger value="subscribers">
              {t("billingAdmin.tabSubscribers")}
            </TabsTrigger>
          ) : null}
        </TabsList>
        <TabsContent value="plans">
          <BillingPlansPanel />
        </TabsContent>
        <TabsContent value="campaigns">
          <PromotionsPanel kind={BillingPromotionKind.Campaign} />
        </TabsContent>
        <TabsContent value="coupons">
          <PromotionsPanel kind={BillingPromotionKind.Coupon} />
        </TabsContent>
        <TabsContent value="transfers">
          <BankTransferReceiptsPanel />
        </TabsContent>
        {canGrant ? (
          <TabsContent value="subscribers">
            <SubscribersPanel />
          </TabsContent>
        ) : null}
      </Tabs>
    </div>
  )
}
