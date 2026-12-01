"use client"

import { useMemo } from "react"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { PurgeStatus, type DeletionImpact } from "./dataLifecycleContracts"

/**
 * Names for deletable kinds, impacts and blockers in the reader's language. A product names its own kinds and impacts
 * with the same message keys (`retention.kind.<key>`, `retention.impact.<key>`); otherwise the server's English name or
 * the key shows.
 */
export function useDataLifecycleLabels() {
  const { locale, t } = useLocale()
  return useMemo(() => {
    const optional = (key: string): string | undefined =>
      (t as (value: string) => string | undefined)(key)
    const dateTime = new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    })
    const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium" })
    return {
      kind: (key: string, fallback?: string) =>
        optional(`retention.kind.${key}`) ?? fallback ?? key,
      impact: (impact: DeletionImpact) => {
        const text = optional(`retention.impact.${impact.key}`)
        return text
          ? fillMessage(text, { count: impact.count })
          : `${impact.key}: ${impact.count}`
      },
      blocker: (key: string) =>
        optional(`retention.blocker.${key}`) ?? t("retention.blocker.unknown"),
      days: (days: number) =>
        days === 0
          ? t("retention.keepUntilDeleted")
          : fillMessage(t("retention.days"), { days }),
      status: (status: PurgeStatus) =>
        t(`retention.purge.status.${status}` as MessageKey),
      dateTime: (value: string) => dateTime.format(new Date(value)),
      date: (value: string) => date.format(new Date(value)),
    }
  }, [locale, t])
}
