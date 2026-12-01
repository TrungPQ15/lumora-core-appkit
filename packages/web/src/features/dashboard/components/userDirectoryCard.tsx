"use client"

import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { UsersRound } from "lucide-react"
import {
  Badge,
  Item,
  ItemActions,
  ItemContent,
  ItemGroup,
} from "@trungpq15/lumora-core-web/components/controls"
import { DashboardWidgetCard } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardWidgetCard"
import {
  fillMessage,
  formatCount,
  personDisplayName,
} from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"
import type { UserDirectorySummary } from "@trungpq15/lumora-core-web/features/dashboard/model/workspaceSummary"
import type { WidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import type { ManagedUserResponse } from "@trungpq15/lumora-core-web/features/userManagement"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type UserStatus = Readonly<{
  labelKey: MessageKey
  variant: "warning" | "success" | "muted"
}>

/** Same precedence as the Users screen: verification first, then the account status. */
function userStatusOf(
  user: Pick<ManagedUserResponse, "isVerified" | "isActive">
): UserStatus {
  if (!user.isVerified)
    return { labelKey: "lifecycle.unverified", variant: "warning" }
  return user.isActive
    ? { labelKey: "common.active", variant: "success" }
    : { labelKey: "common.disabled", variant: "muted" }
}

export function UserDirectoryCard({
  state,
  className,
}: Readonly<{ state: WidgetState<UserDirectorySummary>; className?: string }>) {
  const { locale, t } = useLocale()

  return (
    <DashboardWidgetCard
      className={className}
      description={t("dashboard.users.description")}
      empty={{ title: t("dashboard.users.empty") }}
      icon={UsersRound}
      id="dashboard-users"
      isEmpty={(summary) => summary.items.length === 0}
      link={{ href: "/users", label: t("common.viewAll") }}
      state={state}
      title={t("nav.users")}
    >
      {(summary) => (
        <>
          <ItemGroup className="gap-1">
            {summary.items.map((user) => {
              const name = personDisplayName(user)
              const status = userStatusOf(user)

              return (
                <Item
                  className="px-2 hover:bg-muted/50"
                  key={user.id}
                  role="listitem"
                  size="sm"
                >
                  <ItemContent className="min-w-0">
                    <PersonIdentity
                      avatarUrl={user.avatarUrl}
                      email={user.email}
                      name={name}
                      userId={user.id}
                    />
                  </ItemContent>
                  <ItemActions className="shrink-0">
                    <Badge variant={status.variant}>{t(status.labelKey)}</Badge>
                  </ItemActions>
                </Item>
              )
            })}
          </ItemGroup>
          {summary.total > summary.items.length ? (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {fillMessage(t("dashboard.more"), {
                count: formatCount(
                  summary.total - summary.items.length,
                  locale
                ),
              })}
            </p>
          ) : null}
        </>
      )}
    </DashboardWidgetCard>
  )
}
