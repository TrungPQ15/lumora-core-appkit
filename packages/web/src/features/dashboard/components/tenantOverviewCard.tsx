"use client"

import { Building2, UsersRound } from "lucide-react"
import {
  Badge,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import { DashboardWidgetCard } from "@trungpq15/lumora-core-web/features/dashboard/components/dashboardWidgetCard"
import {
  fillMessage,
  formatCount,
  nameInitials,
} from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"
import type { TenantDirectorySummary } from "@trungpq15/lumora-core-web/features/dashboard/model/workspaceSummary"
import type { WidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import { TenantAccessMode } from "@trungpq15/lumora-core-web/features/tenantManagement"
import { apiAssetUrl } from "@trungpq15/lumora-core-web/shared/api/apiAssetUrl"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function TenantOverviewCard({
  state,
  className,
}: Readonly<{
  state: WidgetState<TenantDirectorySummary>
  className?: string
}>) {
  const { locale, t } = useLocale()

  return (
    <DashboardWidgetCard
      className={className}
      description={t("dashboard.tenants.description")}
      empty={{ title: t("dashboard.tenants.empty") }}
      icon={Building2}
      id="dashboard-tenants"
      isEmpty={(summary) => summary.items.length === 0}
      link={{ href: "/tenants", label: t("common.viewAll") }}
      state={state}
      title={t("nav.tenants")}
    >
      {(summary) => (
        <>
          <ItemGroup className="gap-1">
            {summary.items.map((tenant) => {
              const name = tenant.displayName ?? tenant.name
              const access = t(
                tenant.accessMode === TenantAccessMode.Public
                  ? "common.public"
                  : "common.private"
              )

              return (
                <Item
                  className="px-2 hover:bg-muted/50"
                  key={tenant.id}
                  role="listitem"
                  size="sm"
                >
                  <ItemMedia className="size-9 overflow-hidden rounded-xl bg-primary/10 text-xs font-semibold text-primary">
                    {apiAssetUrl(tenant.logoUrl) ? (
                      // eslint-disable-next-line @next/next/no-img-element -- served by the API with its own cache headers
                      <img
                        alt=""
                        className="size-full object-contain"
                        src={apiAssetUrl(tenant.logoUrl) ?? undefined}
                      />
                    ) : (
                      nameInitials(name)
                    )}
                  </ItemMedia>
                  <ItemContent className="min-w-0">
                    <ItemTitle className="max-w-full">
                      <span className="truncate">{name}</span>
                    </ItemTitle>
                    <ItemDescription className="line-clamp-1 text-xs">{`${tenant.primaryDomain ?? tenant.slug} · ${access}`}</ItemDescription>
                  </ItemContent>
                  <ItemActions className="shrink-0">
                    <span
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground tabular-nums"
                      title={t("tenants.members")}
                    >
                      <UsersRound aria-hidden="true" className="size-3.5" />
                      {formatCount(tenant.activeMemberCount, locale)}
                      <span className="sr-only">{t("tenants.members")}</span>
                    </span>
                    <Badge variant={tenant.isActive ? "success" : "muted"}>
                      {t(tenant.isActive ? "common.active" : "common.disabled")}
                    </Badge>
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
