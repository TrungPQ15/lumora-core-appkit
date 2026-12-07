"use client"

import { Skeleton } from "@trungpq15/lumora-core-web/components/controls"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** The chat route's placeholder while the page loads; products put it in their Suspense fallback. */
export function AgentChatRouteLoading() {
  const { t } = useLocale()
  return (
    <div
      aria-label={t("chat.loadingChat")}
      className="space-y-4 p-6"
      role="status"
    >
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-[520px] w-full" />
    </div>
  )
}
