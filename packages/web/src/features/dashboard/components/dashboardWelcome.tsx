"use client"

import type { ReactNode } from "react"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Card,
  CardContent,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  fillMessage,
  roleLabelKey,
} from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"
import { apiAssetUrl } from "@trungpq15/lumora-core-web/shared/api/apiAssetUrl"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type DashboardWelcomeProps = Readonly<{
  name: string
  initials: string
  /** The person's uploaded picture; the initials show until it loads, or when there is none. */
  avatarUrl?: string | null
  roles: readonly string[]
  subtitle: string
  actions?: ReactNode
}>

export function DashboardWelcome({
  name,
  initials,
  avatarUrl,
  roles,
  subtitle,
  actions,
}: DashboardWelcomeProps) {
  const avatar = apiAssetUrl(avatarUrl)
  const { locale, t } = useLocale()
  const today = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date())

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar className="size-12">
            {avatar ? (
              <AvatarImage alt="" className="object-cover" src={avatar} />
            ) : null}
            <AvatarFallback className="bg-primary text-sm font-semibold text-primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 space-y-1">
            <p className="text-xs font-medium text-muted-foreground">{today}</p>
            <h2 className="line-clamp-2 text-xl font-semibold tracking-tight break-words sm:text-2xl">
              {fillMessage(t("dashboard.welcome"), { name })}
            </h2>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
            {roles.length > 0 ? (
              <ul
                aria-label={t("dashboard.roles")}
                className="flex flex-wrap gap-1.5 pt-1"
              >
                {roles.map((role) => {
                  const labelKey = roleLabelKey(role)
                  return (
                    <li key={role}>
                      <Badge variant="outline">
                        {labelKey ? t(labelKey) : role}
                      </Badge>
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>
        </div>
        {actions}
      </CardContent>
    </Card>
  )
}
