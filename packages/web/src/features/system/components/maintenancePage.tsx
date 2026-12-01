"use client"

import { useEffect } from "react"
import { RefreshCw } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@trungpq15/lumora-core-web/components/controls"
import { useGetSystemStatusQuery } from "@trungpq15/lumora-core-web/features/system/api/systemApi"
import { safeReturnPath } from "@trungpq15/lumora-core-web/shared/api/maintenance"
import { StatusPage } from "@trungpq15/lumora-core-web/shared/components/statusPage"
import { StatusPageKind } from "@trungpq15/lumora-core-web/shared/components/statusPageKind"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/**
 * Shown when the API answers MAINTENANCE. It asks for the status only when it opens, when the tab comes back into view
 * and when the person presses Retry (no timer), and goes back to the page they were on once maintenance has ended.
 */
export function MaintenancePage() {
  const { locale, t } = useLocale()
  const router = useRouter()
  const statusQuery = useGetSystemStatusQuery(undefined, {
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
  })
  const maintenance = statusQuery.data?.maintenance
  const ended = statusQuery.data !== undefined && !maintenance?.enabled

  useEffect(() => {
    if (!ended) return
    // Read here rather than with useSearchParams, which would need a Suspense boundary in every app.
    router.replace(
      safeReturnPath(
        new URLSearchParams(window.location.search).get("returnTo")
      ) ?? "/dashboard"
    )
  }, [ended, router])

  const description = statusQuery.isError
    ? t("errors.maintenanceStatusUnavailable")
    : maintenance?.message?.trim() || undefined

  function formatDate(value: string | null | undefined): string | null {
    if (!value) return null
    return new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))
  }

  const startedAt = formatDate(maintenance?.startedAt)
  const estimatedEndAt = formatDate(maintenance?.estimatedEndAt)

  return (
    <StatusPage description={description} kind={StatusPageKind.Maintenance}>
      <div className="flex flex-col items-center gap-4">
        {statusQuery.isLoading ? (
          <p
            className="flex items-center gap-2 text-xs text-muted-foreground"
            role="status"
          >
            <RefreshCw aria-hidden="true" className="size-3.5 animate-spin" />
            {t("common.loading")}
          </p>
        ) : null}
        {startedAt || estimatedEndAt ? (
          <dl className="grid w-full max-w-sm gap-2 rounded-md border border-border bg-muted/40 p-3 text-left sm:grid-cols-2">
            {startedAt ? (
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">
                  {t("errors.startedAt")}
                </dt>
                <dd className="mt-1 text-xs text-foreground">{startedAt}</dd>
              </div>
            ) : null}
            {estimatedEndAt ? (
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">
                  {t("errors.estimatedEndAt")}
                </dt>
                <dd className="mt-1 text-xs text-foreground">
                  {estimatedEndAt}
                </dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            disabled={statusQuery.isFetching}
            onClick={() => {
              void statusQuery.refetch()
            }}
            type="button"
            variant="outline"
          >
            <RefreshCw
              aria-hidden="true"
              className={statusQuery.isFetching ? "animate-spin" : undefined}
            />
            {t("errors.retry")}
          </Button>
        </div>
      </div>
    </StatusPage>
  )
}
