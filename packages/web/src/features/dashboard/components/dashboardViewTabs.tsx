"use client"

import { ShieldCheck, UserRound } from "lucide-react"
import {
  TabsList,
  TabsTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import type { DashboardViewId } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardAccess"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const viewMeta = {
  admin: { icon: ShieldCheck, labelKey: "dashboard.view.admin" },
  member: { icon: UserRound, labelKey: "dashboard.view.member" },
} as const

/** Must render inside a Tabs root; only offered when the user is entitled to more than one view. */
export function DashboardViewTabs({
  views,
}: Readonly<{ views: readonly DashboardViewId[] }>) {
  const { t } = useLocale()

  return (
    <TabsList
      aria-label={t("dashboard.view.label")}
      className="h-10 w-full shrink-0 sm:w-fit"
    >
      {views.map((view) => {
        const { icon: Icon, labelKey } = viewMeta[view]
        return (
          <TabsTrigger className="gap-2 px-4 text-sm" key={view} value={view}>
            <Icon aria-hidden="true" />
            {t(labelKey)}
          </TabsTrigger>
        )
      })}
    </TabsList>
  )
}
