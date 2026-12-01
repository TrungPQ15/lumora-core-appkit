"use client"

import { LumoraMark } from "@trungpq15/lumora-core-web/shared/components/lumoraMark"
import { apiAssetUrl } from "@trungpq15/lumora-core-web/shared/api/apiAssetUrl"
import { ChevronRight } from "lucide-react"
import {
  Badge,
  Button,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  TenantAccessMode,
  type TenantListItemResponse,
} from "@trungpq15/lumora-core-web/features/tenantManagement/model/tenantContracts"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function tenantTitle(
  tenant: Readonly<{ displayName: string | null; name: string }>
): string {
  return tenant.displayName?.trim() || tenant.name
}

/** The tenant's logo; a tenant without one carries the Lumora mark in the theme colour. */
export function TenantMark({
  logoUrl,
  className = "size-8",
}: Readonly<{ name: string; logoUrl?: string | null; className?: string }>) {
  const src = apiAssetUrl(logoUrl)
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- served by the API with its own cache headers
      <img
        alt=""
        className={`shrink-0 rounded-md border border-border bg-background object-contain ${className}`}
        src={src}
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-md bg-primary text-primary-foreground ${className}`}
    >
      <LumoraMark />
    </span>
  )
}

/** Every host name a tenant answers on, primary first; long lists show the first two and a count. */
export function TenantHosts({
  hosts,
  limit = 2,
}: Readonly<{ hosts: readonly string[]; limit?: number }>) {
  if (hosts.length === 0)
    return <span className="text-xs text-muted-foreground">—</span>
  const shown = hosts.slice(0, limit)
  return (
    <span
      className="flex flex-wrap items-center gap-1"
      title={hosts.join(", ")}
    >
      {shown.map((host) => (
        <span
          className="max-w-full truncate rounded border border-border bg-muted/40 px-1.5 py-0.5 font-mono text-[11px] text-foreground"
          key={host}
        >
          {host}
        </span>
      ))}
      {hosts.length > shown.length ? (
        <span className="text-xs tabular-nums text-muted-foreground">
          +{hosts.length - shown.length}
        </span>
      ) : null}
    </span>
  )
}

/** Pure list of tenants; a row opens that tenant's details. */
export function TenantTable({
  tenants,
  loading,
  dimmed,
  onOpen,
}: Readonly<{
  tenants: readonly TenantListItemResponse[]
  loading: boolean
  dimmed: boolean
  onOpen: (tenantId: string) => void
}>) {
  const { t } = useLocale()

  if (loading) {
    return (
      <div
        aria-busy="true"
        className="divide-y divide-border/70 px-4 sm:px-5"
        role="status"
      >
        <span className="sr-only">{t("common.loading")}</span>
        {Array.from({ length: 3 }, (_, index) => (
          <div
            aria-hidden="true"
            className="flex items-center gap-3 py-3"
            key={index}
          >
            <Skeleton className="size-8" />
            <div className="space-y-1.5">
              <Skeleton className="h-3.5 w-36" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="ml-auto h-5 w-20 rounded-full" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <Table
      aria-busy={dimmed}
      className={`sm:min-w-[720px] transition-opacity duration-150 ${dimmed ? "opacity-60" : ""}`}
    >
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="pl-4 sm:pl-5">
            {t("tenants.listTitle")}
          </TableHead>
          <TableHead className="hidden sm:table-cell">
            {t("tenants.domains")}
          </TableHead>
          <TableHead className="hidden sm:table-cell">
            {t("tenants.accessMode")}
          </TableHead>
          <TableHead className="hidden text-right sm:table-cell">
            {t("tenants.members")}
          </TableHead>
          <TableHead className="hidden sm:table-cell">
            {t("common.status")}
          </TableHead>
          <TableHead className="w-10 pr-4 sm:pr-5">
            <span className="sr-only">{t("common.actions")}</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tenants.map((tenant) => {
          const title = tenantTitle(tenant)
          return (
            <TableRow
              className="group cursor-pointer"
              key={tenant.id}
              onClick={() => onOpen(tenant.id)}
            >
              <TableCell className="py-3 pl-4 sm:pl-5">
                <div className="flex items-center gap-3">
                  <TenantMark logoUrl={tenant.logoUrl} name={title} />
                  <span className="min-w-0">
                    {/* The name is the row's keyboard target; the whole row is also clickable. */}
                    <Button
                      className="block h-auto max-w-[260px] truncate p-0 text-left text-sm font-medium text-foreground"
                      onClick={(event) => {
                        event.stopPropagation()
                        onOpen(tenant.id)
                      }}
                      type="button"
                      variant="link"
                    >
                      {title}
                    </Button>
                    <span className="block truncate font-mono text-xs text-muted-foreground">
                      {tenant.slug}
                    </span>
                    {/* On a phone the status and member count sit under the name instead of in columns that scroll away. */}
                    <span className="mt-1.5 flex items-center gap-2 sm:hidden">
                      <Badge variant={tenant.isActive ? "success" : "muted"}>
                        {tenant.isActive
                          ? t("common.active")
                          : t("common.disabled")}
                      </Badge>
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {t("tenants.members")}: {tenant.activeMemberCount}
                      </span>
                    </span>
                  </span>
                </div>
              </TableCell>
              <TableCell className="hidden max-w-[280px] sm:table-cell">
                <TenantHosts
                  hosts={
                    tenant.hostNames ??
                    (tenant.primaryDomain ? [tenant.primaryDomain] : [])
                  }
                />
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge variant="outline">
                  {tenant.accessMode === TenantAccessMode.Public
                    ? t("common.public")
                    : t("common.private")}
                </Badge>
              </TableCell>
              <TableCell className="hidden text-right text-sm tabular-nums sm:table-cell">
                {tenant.activeMemberCount}
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge variant={tenant.isActive ? "success" : "muted"}>
                  {tenant.isActive ? t("common.active") : t("common.disabled")}
                </Badge>
              </TableCell>
              <TableCell className="pr-4 text-right sm:pr-5">
                <ChevronRight
                  aria-hidden="true"
                  className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                />
              </TableCell>
            </TableRow>
          )
        })}
        {tenants.length === 0 ? (
          <TableRow className="hover:bg-transparent">
            <TableCell
              className="py-12 text-center text-sm text-muted-foreground"
              colSpan={6}
            >
              {t("tenants.listEmpty")}
            </TableCell>
          </TableRow>
        ) : null}
      </TableBody>
    </Table>
  )
}
