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
import { HelpArticlesPanel } from "@trungpq15/lumora-core-web/features/helpCenter/components/admin/helpArticlesPanel"
import { SupportQueuePanel } from "@trungpq15/lumora-core-web/features/helpCenter/components/admin/supportQueuePanel"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function HelpAdminPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  if (!hasPermission(session, PermissionCode.HelpCenterManage)) return null

  return (
    <div className="w-full">
      <PageHeading title={t("nav.helpAdmin")} />
      <Tabs defaultValue="requests">
        <TabsList className="mb-4">
          <TabsTrigger value="requests">
            {t("helpAdmin.tabRequests")}
          </TabsTrigger>
          <TabsTrigger value="articles">
            {t("helpAdmin.tabArticles")}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="requests">
          <SupportQueuePanel />
        </TabsContent>
        <TabsContent value="articles">
          <HelpArticlesPanel />
        </TabsContent>
      </Tabs>
    </div>
  )
}
