"use client"

import { useSyncExternalStore } from "react"
import {
  useListTenantMembershipsQuery,
  useResolveTenantQuery,
} from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"

type TenantNames = Readonly<{ displayName?: string | null; name: string }>

const nameOf = (tenant: TenantNames | undefined) =>
  tenant?.displayName?.trim() || tenant?.name.trim() || undefined

/**
 * The signed-in person's current tenant as people see it: its display name, else its name; undefined while the
 * memberships load, when `skip` is set (no session yet) or when the tenant is not among them. Shares the tenant
 * switcher's request.
 */
export function useCurrentTenantDisplayName(
  tenantId: string | null,
  { skip = false }: Readonly<{ skip?: boolean }> = {}
): string | undefined {
  const memberships = useListTenantMembershipsQuery(undefined, { skip })
  const list = memberships.currentData ?? memberships.data ?? []
  return nameOf(
    list.find((membership) => membership.tenantId === tenantId) ??
      (tenantId === null
        ? list.find((membership) => membership.isDefault)
        : undefined)
  )
}

const noSubscription = () => () => {}

/**
 * Before sign-in: the tenant this host is mapped to, by its display name, else its name; undefined while it
 * loads or when the host belongs to no active tenant.
 */
export function useHostTenantDisplayName(): string | undefined {
  const host = useSyncExternalStore(
    noSubscription,
    () => window.location.hostname,
    () => ""
  )
  const resolved = useResolveTenantQuery({ host }, { skip: !host })
  return resolved.isSuccess && resolved.data.isActive
    ? nameOf(resolved.data)
    : undefined
}
