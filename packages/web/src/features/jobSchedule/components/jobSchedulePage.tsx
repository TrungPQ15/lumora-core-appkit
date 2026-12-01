"use client"

import { useState } from "react"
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
import { JobHistoryPanel } from "@trungpq15/lumora-core-web/features/jobSchedule/components/jobHistoryPanel"
import { JobsPanel } from "@trungpq15/lumora-core-web/features/jobSchedule/components/jobsPanel"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** Background jobs (platform-wide): when they run, run now, assign or un-assign, and what ran. */
export function JobSchedulePage() {
  const { t } = useLocale()
  const session = useAuthSession()
  const [tab, setTab] = useState<"jobs" | "history">("jobs")
  // "View history" on a job opens History filtered to it; a fresh key remounts the panel with that filter.
  const [historyFor, setHistoryFor] = useState<{
    jobKey: string | null
    key: number
  }>({ jobKey: null, key: 0 })
  if (!hasPermission(session, PermissionCode.JobsManage)) return null

  return (
    <div className="w-full">
      <PageHeading title={t("nav.jobSchedule")} />
      <Tabs
        onValueChange={(value) => setTab(value as "jobs" | "history")}
        value={tab}
      >
        <TabsList className="mb-4 max-w-full justify-start overflow-x-auto">
          <TabsTrigger value="jobs">{t("jobs.tabJobs")}</TabsTrigger>
          <TabsTrigger value="history">{t("jobs.tabHistory")}</TabsTrigger>
        </TabsList>
        <TabsContent value="jobs">
          <JobsPanel
            onViewHistory={(jobKey) => {
              setHistoryFor((current) => ({ jobKey, key: current.key + 1 }))
              setTab("history")
            }}
          />
        </TabsContent>
        <TabsContent value="history">
          <JobHistoryPanel
            initialJobKey={historyFor.jobKey}
            key={historyFor.key}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
