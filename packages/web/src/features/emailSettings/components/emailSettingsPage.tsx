"use client"

import Link from "next/link"
import { ScrollText } from "lucide-react"
import {
  Button,
  Skeleton,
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
import { useGetEmailSettingsQuery } from "@trungpq15/lumora-core-web/features/emailSettings/api/emailSettingsApi"
import {
  EmailBrandingPanel,
  EmailRulesPanel,
} from "@trungpq15/lumora-core-web/features/emailSettings/components/emailBrandingRulesPanels"
import { EmailLayoutPanel } from "@trungpq15/lumora-core-web/features/emailSettings/components/emailLayoutPanel"
import { EmailSenderPanel } from "@trungpq15/lumora-core-web/features/emailSettings/components/emailSenderPanel"
import { EmailSuppressionsPanel } from "@trungpq15/lumora-core-web/features/emailSettings/components/emailSuppressionsPanel"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** How this workspace's emails are sent: sender, branding, rules, the suppression list and (platform) the layout. */
export function EmailSettingsPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  const canEditLayout = hasPermission(
    session,
    PermissionCode.EmailTemplateManageDefaults
  )
  const settings = useGetEmailSettingsQuery()
  // Each section starts from the saved values and starts again after a save.
  const version = settings.data?.updatedAt ?? "new"

  return (
    <div className="w-full">
      <PageHeading title={t("nav.emailSettings")} />
      {settings.isLoading ? (
        <div aria-busy="true" className="space-y-3" role="status">
          <Skeleton className="h-9 w-96 max-w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      ) : settings.isError || !settings.data ? (
        <div
          className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-4 text-sm text-destructive"
          role="alert"
        >
          {getApiErrorMessage(settings.error, t("emailSettings.loadFailed"))}
          <Button
            onClick={() => void settings.refetch()}
            size="sm"
            type="button"
            variant="outline"
          >
            {t("dashboard.retry")}
          </Button>
        </div>
      ) : (
        <Tabs className="min-w-0 gap-0" defaultValue="sender">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <TabsList className="max-w-full justify-start overflow-x-auto">
              <TabsTrigger value="sender">
                {t("emailSettings.tab.sender")}
              </TabsTrigger>
              <TabsTrigger value="branding">
                {t("emailSettings.tab.branding")}
              </TabsTrigger>
              <TabsTrigger value="rules">
                {t("emailSettings.tab.rules")}
              </TabsTrigger>
              <TabsTrigger value="suppressions">
                {t("emailSettings.tab.suppressions")}
              </TabsTrigger>
              {canEditLayout ? (
                <TabsTrigger value="layout">
                  {t("emailSettings.tab.layout")}
                </TabsTrigger>
              ) : null}
            </TabsList>
            <Button
              nativeButton={false}
              render={<Link href="/admin/email-deliveries" />}
              size="sm"
              variant="outline"
            >
              <ScrollText aria-hidden="true" />
              {t("nav.emailDeliveries")}
            </Button>
          </div>
          <TabsContent value="sender">
            <EmailSenderPanel key={version} settings={settings.data} />
          </TabsContent>
          <TabsContent value="branding">
            <EmailBrandingPanel key={version} settings={settings.data} />
          </TabsContent>
          <TabsContent value="rules">
            <EmailRulesPanel key={version} settings={settings.data} />
          </TabsContent>
          <TabsContent value="suppressions">
            <EmailSuppressionsPanel canManage={settings.data.canManage} />
          </TabsContent>
          {canEditLayout ? (
            <TabsContent value="layout">
              <EmailLayoutPanel />
            </TabsContent>
          ) : null}
        </Tabs>
      )}
    </div>
  )
}
