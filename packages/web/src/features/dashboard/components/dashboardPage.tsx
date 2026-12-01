"use client"

import { useState, type ReactNode } from "react"
import {
  Tabs,
  TabsContent,
} from "@trungpq15/lumora-core-web/components/controls"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { productDashboardViews } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardBlocks"
import { productQuickActions } from "@trungpq15/lumora-core-web/features/dashboard/model/productQuickActions"
import { useLumoraProduct } from "@trungpq15/lumora-core-web/features/product/lumoraProductContext"
import { AdminDashboardView } from "@trungpq15/lumora-core-web/features/dashboard/components/adminDashboardView"
import { DashboardQuickActions } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardQuickActions"
import { DashboardViewTabs } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardViewTabs"
import { DashboardWelcome } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardWelcome"
import { MemberDashboardView } from "@trungpq15/lumora-core-web/features/dashboard/components/memberDashboardView"
import {
  resolveDashboardAccess,
  resolveDashboardViews,
  type DashboardViewId,
} from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardAccess"
import { resolveQuickActions } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardActions"
import {
  nameInitials,
  personDisplayName,
} from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/**
 * Permission-driven overview. Administration and the personal workspace are separate views;
 * users entitled to both (for example Super Admin) can switch between them.
 */
export function DashboardPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  const [selectedView, setSelectedView] = useState<DashboardViewId | null>(null)
  const access = resolveDashboardAccess(session)
  const product = useLumoraProduct()
  const views = resolveDashboardViews(
    access,
    productDashboardViews(session, product.dashboard)
  )
  const activeView =
    selectedView && views.includes(selectedView)
      ? selectedView
      : (views[0] ?? null)

  if (!session) return <PageHeading title={t("nav.dashboard")} />

  const name = personDisplayName(session)
  const subtitle =
    activeView === "admin"
      ? t("dashboard.admin.subtitle")
      : activeView === "member"
        ? t("dashboard.user.subtitle")
        : t("dashboard.noDataAccess")
  const welcome = (switcher?: ReactNode) => (
    <DashboardWelcome
      actions={switcher}
      initials={nameInitials(name)}
      name={name}
      roles={session.roles}
      subtitle={subtitle}
    />
  )

  return (
    <div className="w-full space-y-4">
      <PageHeading title={t("nav.dashboard")} />
      {views.length > 1 && activeView ? (
        <Tabs
          className="gap-5"
          onValueChange={(value) => {
            if (value === "admin" || value === "member") setSelectedView(value)
          }}
          value={activeView}
        >
          {welcome(<DashboardViewTabs views={views} />)}
          <TabsContent value="admin">
            <AdminDashboardView access={access} />
          </TabsContent>
          <TabsContent value="member">
            <MemberDashboardView access={access} tenantId={session.tenantId} />
          </TabsContent>
        </Tabs>
      ) : (
        <>
          {welcome()}
          {activeView === "admin" ? (
            <AdminDashboardView access={access} />
          ) : null}
          {activeView === "member" ? (
            <MemberDashboardView access={access} tenantId={session.tenantId} />
          ) : null}
          {activeView === null ? (
            <DashboardQuickActions
              actions={resolveQuickActions(
                access,
                undefined,
                productQuickActions(product, session)
              )}
            />
          ) : null}
        </>
      )}
    </div>
  )
}
