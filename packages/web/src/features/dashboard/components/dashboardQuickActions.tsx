"use client"

import { useId } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import type { DashboardQuickAction } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardActions"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function DashboardQuickActions({
  actions,
}: Readonly<{ actions: readonly DashboardQuickAction[] }>) {
  const { t } = useLocale()
  const titleId = useId()
  if (actions.length === 0) return null

  return (
    <Card aria-labelledby={titleId} role="region">
      <CardHeader>
        <CardTitle>
          <h2 className="text-sm font-semibold" id={titleId}>
            {t("dashboard.quick.heading")}
          </h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {actions.map((action) => {
            const Icon = action.icon
            return (
              <li key={action.id}>
                <Link
                  className="group flex min-h-12 items-center gap-3 rounded-xl border border-border bg-background px-3 text-sm font-medium outline-none transition-colors hover:border-primary/30 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                  href={action.href}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1 truncate">
                    {t(action.labelKey)}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
