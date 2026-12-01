"use client"

import { useState } from "react"
import { Check, RefreshCw } from "lucide-react"
import { LumoraMark } from "@trungpq15/lumora-core-web/shared/components/lumoraMark"
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useAppDispatch } from "@trungpq15/lumora-core-web/shared/store/hooks"
import { startAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  useListTenantMembershipsQuery,
  useSelectTenantContextMutation,
} from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { TenantMark } from "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantTable"

type TenantSwitcherProps = Readonly<{
  currentTenantId: string | null
  canViewMemberships: boolean
  canSwitchTenant: boolean
  collapsed?: boolean
  onSwitched?: () => void
}>

/**
 * One mark per tenant, the same in the sidebar and in the picker: its uploaded logo, else the Lumora mark in the theme
 * colour (the sidebar's own primary colour for the current tenant).
 */
function TenantSwitcherMark({
  name,
  logoUrl,
  current = false,
}: Readonly<{
  name: string
  logoUrl?: string | null
  current?: boolean
}>) {
  const size = current ? "size-8" : "size-6"
  if (logoUrl)
    return (
      <TenantMark className={`${size} p-0.5`} logoUrl={logoUrl} name={name} />
    )
  const tone = current
    ? "bg-sidebar-primary text-sidebar-primary-foreground"
    : "bg-primary text-primary-foreground"
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-md ${size} ${tone}`}
    >
      <LumoraMark />
    </span>
  )
}

export function TenantSwitcher({
  currentTenantId,
  canViewMemberships,
  canSwitchTenant,
  collapsed = false,
  onSwitched,
}: TenantSwitcherProps) {
  const { t } = useLocale()
  const dispatch = useAppDispatch()
  const [menuOpen, setMenuOpen] = useState(false)
  const [switchError, setSwitchError] = useState("")
  const membershipsQuery = useListTenantMembershipsQuery(undefined, {
    skip: !canViewMemberships,
  })
  const [selectTenantContext, selectTenantState] =
    useSelectTenantContextMutation()
  const memberships =
    membershipsQuery.currentData ?? membershipsQuery.data ?? []
  const currentMembership =
    memberships.find((membership) => membership.tenantId === currentTenantId) ??
    (currentTenantId === null
      ? memberships.find((membership) => membership.isDefault)
      : undefined)
  const tenantName =
    currentMembership?.displayName?.trim() ||
    currentMembership?.name ||
    (membershipsQuery.isLoading
      ? t("shell.tenantLoading")
      : t("shell.tenantUnavailable"))
  const canChooseTenant = canSwitchTenant && memberships.length > 1
  const identityClassName = `flex min-w-0 items-center rounded-md text-sidebar-foreground ${collapsed ? "size-10 justify-center" : "w-full justify-start gap-2 px-2 py-2 text-left"}`

  async function switchTenant(tenantId: string) {
    if (
      !canSwitchTenant ||
      tenantId === currentTenantId ||
      selectTenantState.isLoading
    )
      return
    setSwitchError("")
    try {
      const profile = await selectTenantContext({ tenantId }).unwrap()
      startAuthSession(profile)
      dispatch(baseApi.util.resetApiState())
      setMenuOpen(false)
      onSwitched?.()
    } catch (error: unknown) {
      setSwitchError(getApiErrorMessage(error, t("tenants.loadFailed")))
      setMenuOpen(true)
    }
  }

  if (membershipsQuery.isError && memberships.length === 0) {
    const errorMessage = getApiErrorMessage(
      membershipsQuery.error,
      t("tenants.loadFailed")
    )
    return (
      <div
        className={`flex min-w-0 items-center ${collapsed ? "shrink-0 justify-center" : "flex-1 gap-2"}`}
        role="alert"
      >
        <span
          className={`grid shrink-0 place-items-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground ${collapsed ? "size-10" : "size-8"}`}
        >
          <LumoraMark />
        </span>
        {!collapsed ? (
          <span className="min-w-0 flex-1 truncate text-xs">
            {t("shell.tenantUnavailable")}
          </span>
        ) : null}
        <Button
          aria-label={`${t("tenants.retry")}: ${errorMessage}`}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
          disabled={membershipsQuery.isFetching}
          onClick={() => {
            void membershipsQuery.refetch()
          }}
          size="icon-sm"
          title={errorMessage}
          type="button"
          variant="ghost"
        >
          <RefreshCw
            aria-hidden="true"
            className={membershipsQuery.isFetching ? "animate-spin" : undefined}
          />
        </Button>
      </div>
    )
  }

  const identity = (
    <>
      <TenantSwitcherMark
        current
        logoUrl={currentMembership?.logoUrl}
        name={tenantName}
      />
      {!collapsed ? (
        <span className="min-w-0 flex-1 truncate text-left text-xs font-semibold">
          {tenantName}
        </span>
      ) : null}
    </>
  )

  if (!canChooseTenant) {
    return (
      <div className={collapsed ? "shrink-0" : "min-w-0 flex-1"}>
        <div
          aria-label={collapsed ? tenantName : undefined}
          className={identityClassName}
          role={collapsed ? "img" : undefined}
          title={collapsed ? tenantName : undefined}
        >
          {identity}
        </div>
      </div>
    )
  }

  return (
    <div className={collapsed ? "shrink-0" : "min-w-0 flex-1"}>
      <DropdownMenu
        onOpenChange={(open) => {
          setMenuOpen(open)
          if (open) setSwitchError("")
        }}
        open={menuOpen}
      >
        <DropdownMenuTrigger
          aria-label={`${t("shell.switchTenant")}: ${tenantName}`}
          className={`${identityClassName} transition-colors hover:bg-sidebar-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
          title={
            collapsed ? `${t("shell.switchTenant")}: ${tenantName}` : undefined
          }
        >
          {identity}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-60 p-1">
          {/* Base UI menu labels must sit inside a group; outside one, opening the menu throws. */}
          <DropdownMenuGroup>
            <DropdownMenuLabel className="px-2 py-1.5 text-xs">
              {t("shell.switchTenant")}
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          {switchError ? (
            <p className="m-2 text-xs text-destructive" role="alert">
              {switchError}
            </p>
          ) : null}
          {memberships.map((membership) => {
            const isCurrent = membership.tenantId === currentTenantId
            const membershipName =
              membership.displayName?.trim() || membership.name
            return (
              <DropdownMenuItem
                className="flex min-w-0 items-center gap-2 px-2 py-2"
                disabled={isCurrent || selectTenantState.isLoading}
                key={membership.tenantId}
                onClick={() => {
                  void switchTenant(membership.tenantId)
                }}
              >
                <TenantSwitcherMark
                  logoUrl={membership.logoUrl}
                  name={membershipName}
                />
                <span className="min-w-0 flex-1 truncate">
                  {membershipName}
                </span>
                {isCurrent ? (
                  <Check
                    aria-hidden="true"
                    className="size-4 shrink-0 text-primary"
                  />
                ) : null}
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
