"use client"

import { useState, type SubmitEvent } from "react"
import {
  Globe,
  MoreHorizontal,
  Plus,
  Power,
  PowerOff,
  RefreshCw,
  Star,
  Trash2,
} from "lucide-react"
import {
  Badge,
  Button,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useAddTenantDomainMutation,
  useRemoveTenantDomainMutation,
  useUpdateTenantDomainMutation,
} from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"
import type { TenantDomainManagementResponse } from "@trungpq15/lumora-core-web/features/tenantManagement/model/tenantContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type TenantDomainsPanelProps = Readonly<{
  tenantId: string
  domains: TenantDomainManagementResponse[]
  canManage: boolean
  tenantIsActive: boolean
  onChanged: () => void
}>

export function TenantDomainsPanel({
  tenantId,
  domains,
  canManage,
  tenantIsActive,
  onChanged,
}: TenantDomainsPanelProps) {
  const { t } = useLocale()
  const [hostName, setHostName] = useState("")
  const [isPrimary, setIsPrimary] = useState(false)
  const [addDomain, addState] = useAddTenantDomainMutation()
  const [updateDomain, updateState] = useUpdateTenantDomainMutation()
  const [removeDomain, removeState] = useRemoveTenantDomainMutation()
  const isBusy =
    addState.isLoading || updateState.isLoading || removeState.isLoading
  const pagination = useClientPagination(domains)

  async function handleAdd(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      await addDomain({
        tenantId,
        body: { hostName: hostName.trim(), isPrimary },
      }).unwrap()
      setHostName("")
      setIsPrimary(false)
      onChanged()
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("tenants.domainSaveFailed")))
    }
  }

  async function changeDomain(
    domain: TenantDomainManagementResponse,
    next: { isPrimary: boolean; isActive: boolean }
  ) {
    try {
      await updateDomain({
        tenantId,
        domainId: domain.id,
        body: {
          hostName: domain.hostName,
          isPrimary: next.isPrimary,
          isActive: next.isActive,
        },
      }).unwrap()
      onChanged()
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("tenants.domainSaveFailed")))
    }
  }

  async function handleRemove(domainId: string) {
    try {
      await removeDomain({ tenantId, domainId }).unwrap()
      onChanged()
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("tenants.domainSaveFailed")))
    }
  }

  return (
    <div className="space-y-4">
      {canManage ? (
        <form className="space-y-2" onSubmit={handleAdd}>
          <Label htmlFor={`tenant-domain-${tenantId}`}>
            {t("tenants.addDomain")}
          </Label>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Input
              aria-describedby={
                !tenantIsActive ? `tenant-domain-help-${tenantId}` : undefined
              }
              autoComplete="url"
              className="h-9 font-mono text-sm sm:flex-1"
              disabled={isBusy || !tenantIsActive}
              id={`tenant-domain-${tenantId}`}
              maxLength={253}
              onChange={(event) => setHostName(event.target.value)}
              placeholder="app.example.com"
              required
              spellCheck={false}
              value={hostName}
            />
            <div className="flex items-center justify-between gap-3 sm:justify-start">
              <label className="flex h-9 items-center gap-2 text-sm text-muted-foreground">
                <Checkbox
                  checked={isPrimary}
                  disabled={isBusy || !tenantIsActive}
                  onCheckedChange={(checked) => setIsPrimary(checked === true)}
                />
                {t("tenants.primary")}
              </label>
              <Button
                disabled={isBusy || !tenantIsActive || !hostName.trim()}
                type="submit"
              >
                {addState.isLoading ? (
                  <RefreshCw aria-hidden="true" className="animate-spin" />
                ) : (
                  <Plus aria-hidden="true" />
                )}
                {t("tenants.addDomain")}
              </Button>
            </div>
          </div>
          {!tenantIsActive ? (
            <p
              className="text-xs text-muted-foreground"
              id={`tenant-domain-help-${tenantId}`}
            >
              {t("tenants.tenantDeactivated")}
            </p>
          ) : null}
        </form>
      ) : null}

      {domains.length === 0 ? (
        <p className="rounded-md border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
          {t("tenants.domainEmpty")}
        </p>
      ) : (
        <div className="overflow-hidden rounded-md border border-border">
          <ul className="divide-y divide-border/70">
            {pagination.pageItems.map((domain) => (
              <li
                className="flex items-center gap-3 px-3 py-2.5"
                key={domain.id}
              >
                <Globe
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <span className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
                  {domain.hostName}
                </span>
                <span className="flex shrink-0 items-center gap-1.5">
                  {domain.isPrimary ? (
                    <Badge variant="outline">{t("tenants.primary")}</Badge>
                  ) : null}
                  <Badge variant={domain.isActive ? "success" : "muted"}>
                    {domain.isActive
                      ? t("common.active")
                      : t("common.disabled")}
                  </Badge>
                </span>
                {canManage ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          aria-label={`${t("common.moreActions")}: ${domain.hostName}`}
                          className="text-muted-foreground hover:text-foreground data-popup-open:bg-muted"
                          disabled={isBusy}
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                        />
                      }
                    >
                      <MoreHorizontal aria-hidden="true" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-52 p-1">
                      {domain.isActive && !domain.isPrimary ? (
                        <DropdownMenuItem
                          className="gap-2 px-2 py-1.5"
                          onClick={() => {
                            void changeDomain(domain, {
                              isActive: true,
                              isPrimary: true,
                            })
                          }}
                        >
                          <Star aria-hidden="true" />
                          {t("tenants.setPrimary")}
                        </DropdownMenuItem>
                      ) : null}
                      <DropdownMenuItem
                        className="gap-2 px-2 py-1.5"
                        onClick={() => {
                          const nextIsActive = !domain.isActive
                          void changeDomain(domain, {
                            isActive: nextIsActive,
                            isPrimary: domain.isPrimary && nextIsActive,
                          })
                        }}
                      >
                        {domain.isActive ? (
                          <PowerOff aria-hidden="true" />
                        ) : (
                          <Power aria-hidden="true" />
                        )}
                        {domain.isActive
                          ? t("tenants.deactivate")
                          : t("tenants.activate")}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="gap-2 px-2 py-1.5"
                        onClick={() => {
                          void handleRemove(domain.id)
                        }}
                        variant="destructive"
                      >
                        <Trash2 aria-hidden="true" />
                        {t("tenants.removeDomain")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : null}
              </li>
            ))}
          </ul>
          <TablePagination
            currentPage={pagination.page}
            onPageChange={pagination.setPage}
            onPageSizeChange={pagination.setPageSize}
            pageSize={pagination.pageSize}
            totalItems={pagination.totalItems}
          />
        </div>
      )}
    </div>
  )
}
