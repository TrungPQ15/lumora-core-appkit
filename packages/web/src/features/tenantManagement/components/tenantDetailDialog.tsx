"use client"

import { MoveToTrashDialog } from "@trungpq15/lumora-core-web/features/dataLifecycle"
import { useEffect, useState, type ReactNode } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  AlertCircle,
  Pencil,
  Power,
  PowerOff,
  RefreshCw,
  Trash2,
} from "lucide-react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  useActivateTenantMutation,
  useDeactivateTenantMutation,
  useGetTenantQuery,
} from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"
import { TenantAgentSettingsPanel } from "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantAgentSettingsPanel"
import { TenantDomainsPanel } from "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantDomainsPanel"
import { TenantMembersPanel } from "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantMembersPanel"
import {
  TenantHosts,
  TenantMark,
  tenantTitle,
} from "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantTable"
import {
  useRemoveTenantLogoMutation,
  useUploadTenantLogoMutation,
} from "@trungpq15/lumora-core-web/shared/api/brandingApi"
import { BrandingImageField } from "@trungpq15/lumora-core-web/shared/components/brandingImageField"
import {
  TenantAccessMode,
  type TenantManagementResponse,
} from "@trungpq15/lumora-core-web/features/tenantManagement/model/tenantContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

function DetailRow({
  label,
  children,
}: Readonly<{ label: string; children: ReactNode }>) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-sm text-foreground">{children}</dd>
    </div>
  )
}

/** One tenant's identity, status actions, domains and members, in a centred dialog over the list. */
export function TenantDetailDialog({
  tenantId,
  revision,
  onClose,
  onEdit,
  onChanged,
}: Readonly<{
  tenantId: string | null
  /** Bumped by the page after it edits the tenant elsewhere, so the dialog reloads it. */
  revision: number
  onClose: () => void
  onEdit: (tenant: TenantManagementResponse) => void
  onChanged: () => void
}>) {
  const { t } = useLocale()
  const session = useAuthSession()
  const canUpdate = hasPermission(session, PermissionCode.TenantUpdate)
  const canActivate = hasPermission(session, PermissionCode.TenantActivate)
  const canDeactivate = hasPermission(session, PermissionCode.TenantDeactivate)
  const canDelete = hasPermission(session, PermissionCode.TenantDelete)
  const [deleting, setDeleting] = useState(false)
  const canManageDomains = hasPermission(
    session,
    PermissionCode.TenantManageDomains
  )
  const canManageMembers = hasPermission(
    session,
    PermissionCode.TenantManageMembers
  )
  const tenantQuery = useGetTenantQuery(tenantId ?? skipToken)
  const tenant = tenantQuery.currentData
  const { refetch } = tenantQuery
  useEffect(() => {
    if (revision > 0 && tenantId) void refetch()
  }, [refetch, revision, tenantId])
  const [statusAction, setStatusAction] = useState<
    "activate" | "deactivate" | null
  >(null)
  const [error, setError] = useState("")
  const [activateTenant, activateState] = useActivateTenantMutation()
  const [deactivateTenant, deactivateState] = useDeactivateTenantMutation()
  const busy = activateState.isLoading || deactivateState.isLoading
  const [uploadLogo] = useUploadTenantLogoMutation()
  const [removeLogo] = useRemoveTenantLogoMutation()

  async function refresh() {
    await tenantQuery.refetch()
    onChanged()
  }

  async function confirmStatus() {
    if (!tenant || !statusAction) return
    setError("")
    try {
      await (
        statusAction === "activate"
          ? activateTenant(tenant.id)
          : deactivateTenant(tenant.id)
      ).unwrap()
      setStatusAction(null)
      await refresh()
    } catch (reason: unknown) {
      setError(getApiErrorMessage(reason, t("tenants.saveFailed")))
    }
  }

  const title = tenant ? tenantTitle(tenant) : ""
  const primaryDomain = tenant?.domains.find(
    (domain) => domain.isPrimary
  )?.hostName

  return (
    <>
      <Dialog
        onOpenChange={(open) => {
          if (!open) onClose()
        }}
        open={tenantId !== null}
      >
        <DialogContent className="flex h-[min(46rem,calc(100dvh-3rem))] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl">
          {tenantQuery.isError ? (
            <div
              className="grid min-h-60 place-items-center p-6 text-center"
              role="alert"
            >
              <DialogHeader className="sr-only">
                <DialogTitle>{t("tenants.title")}</DialogTitle>
                <DialogDescription>{t("tenants.loadFailed")}</DialogDescription>
              </DialogHeader>
              <div className="max-w-sm">
                <AlertCircle
                  aria-hidden="true"
                  className="mx-auto size-5 text-destructive"
                />
                <p className="mt-3 text-sm">
                  {getApiErrorMessage(
                    tenantQuery.error,
                    t("tenants.loadFailed")
                  )}
                </p>
                <Button
                  className="mt-4"
                  disabled={tenantQuery.isFetching}
                  onClick={() => {
                    void tenantQuery.refetch()
                  }}
                  variant="outline"
                >
                  <RefreshCw
                    aria-hidden="true"
                    className={
                      tenantQuery.isFetching ? "animate-spin" : undefined
                    }
                  />
                  {t("tenants.retry")}
                </Button>
              </div>
            </div>
          ) : !tenant ? (
            <div aria-busy="true" className="space-y-4 p-6" role="status">
              <DialogHeader className="sr-only">
                <DialogTitle>{t("tenants.title")}</DialogTitle>
                <DialogDescription>{t("common.loading")}</DialogDescription>
              </DialogHeader>
              <div className="flex items-center gap-3">
                <Skeleton className="size-11" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-44" />
                  <Skeleton className="h-3 w-28" />
                </div>
              </div>
              <Skeleton className="h-9 w-64" />
              <Skeleton className="h-40 w-full" />
            </div>
          ) : (
            <>
              <DialogHeader className="shrink-0 gap-4 border-b border-border/70 p-5 pr-14 sm:p-6 sm:pr-14">
                <div className="flex items-start gap-3">
                  <TenantMark
                    className="size-11"
                    logoUrl={tenant.logoUrl}
                    name={title}
                  />
                  <div className="min-w-0">
                    <DialogTitle className="break-words text-lg font-semibold leading-6">
                      {title}
                    </DialogTitle>
                    <DialogDescription className="mt-0.5 font-mono text-xs">
                      {tenant.slug}
                    </DialogDescription>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <Badge variant={tenant.isActive ? "success" : "muted"}>
                        {tenant.isActive
                          ? t("common.active")
                          : t("common.disabled")}
                      </Badge>
                      <Badge variant="outline">
                        {tenant.accessMode === TenantAccessMode.Public
                          ? t("common.public")
                          : t("common.private")}
                      </Badge>
                    </div>
                  </div>
                </div>
                {canUpdate || canActivate || canDeactivate || canDelete ? (
                  <div className="flex flex-wrap gap-2">
                    {canUpdate ? (
                      <Button
                        onClick={() => onEdit(tenant)}
                        size="sm"
                        type="button"
                        variant="outline"
                      >
                        <Pencil aria-hidden="true" />
                        {t("tenants.edit")}
                      </Button>
                    ) : null}
                    {tenant.isActive && canDeactivate ? (
                      <Button
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => {
                          setError("")
                          setStatusAction("deactivate")
                        }}
                        size="sm"
                        type="button"
                        variant="outline"
                      >
                        <PowerOff aria-hidden="true" />
                        {t("tenants.deactivate")}
                      </Button>
                    ) : null}
                    {canDelete && tenant.id !== session?.tenantId ? (
                      <Button
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => setDeleting(true)}
                        size="sm"
                        type="button"
                        variant="outline"
                      >
                        <Trash2 aria-hidden="true" />
                        {t("common.delete")}
                      </Button>
                    ) : null}
                    {!tenant.isActive && canActivate ? (
                      <Button
                        onClick={() => {
                          setError("")
                          setStatusAction("activate")
                        }}
                        size="sm"
                        type="button"
                        variant="outline"
                      >
                        <Power aria-hidden="true" />
                        {t("lifecycle.activate")}
                      </Button>
                    ) : null}
                  </div>
                ) : null}
              </DialogHeader>

              <Tabs
                className="min-h-0 flex-1 gap-0"
                defaultValue="overview"
                key={tenant.id}
              >
                <TabsList
                  aria-label={title}
                  className="w-full shrink-0 justify-start gap-1 overflow-x-auto border-b border-border px-5 sm:px-6"
                  variant="line"
                >
                  <TabsTrigger className="flex-none px-2" value="overview">
                    {t("tenants.overview")}
                  </TabsTrigger>
                  <TabsTrigger
                    className="flex-none gap-1.5 px-2"
                    value="domains"
                  >
                    {t("tenants.domains")}
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {tenant.domains.length}
                    </span>
                  </TabsTrigger>
                  {canManageMembers ? (
                    <TabsTrigger className="flex-none px-2" value="members">
                      {t("tenants.members")}
                    </TabsTrigger>
                  ) : null}
                  <TabsTrigger className="flex-none px-2" value="agents">
                    {t("tenants.agentTab")}
                  </TabsTrigger>
                </TabsList>
                <TabsContent
                  className="min-h-0 flex-1 overflow-y-auto px-5 py-2 sm:px-6"
                  value="overview"
                >
                  <dl className="divide-y divide-border/70">
                    {tenant.displayName?.trim() &&
                    tenant.displayName.trim() !== tenant.name ? (
                      <DetailRow label={t("tenants.name")}>
                        {tenant.name}
                      </DetailRow>
                    ) : null}
                    <DetailRow label={t("tenants.logo")}>
                      {canUpdate ? (
                        <BrandingImageField
                          hasImage={Boolean(tenant.logoUrl)}
                          kind="logo"
                          label={t("tenants.logo")}
                          onRemove={async () => {
                            await removeLogo(tenant.id).unwrap()
                            await refresh()
                          }}
                          onUpload={async (image) => {
                            await uploadLogo({
                              tenantId: tenant.id,
                              image,
                            }).unwrap()
                            await refresh()
                          }}
                          preview={
                            <TenantMark
                              className="size-14"
                              logoUrl={tenant.logoUrl}
                              name={title}
                            />
                          }
                        />
                      ) : (
                        <TenantMark
                          className="size-14"
                          logoUrl={tenant.logoUrl}
                          name={title}
                        />
                      )}
                    </DetailRow>
                    <DetailRow label={t("tenants.hostNames")}>
                      {tenant.domains.some((domain) => domain.isActive) ? (
                        <TenantHosts
                          hosts={tenant.domains
                            .filter((domain) => domain.isActive)
                            .map((domain) => domain.hostName)}
                          limit={50}
                        />
                      ) : (
                        <span className="text-muted-foreground">
                          {t("tenants.notConfigured")}
                        </span>
                      )}
                      {primaryDomain ? (
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {t("tenants.primaryIs").replace(
                            "{host}",
                            primaryDomain
                          )}
                        </span>
                      ) : null}
                    </DetailRow>
                    <DetailRow label={t("tenants.emailLanguage")}>
                      {t(
                        `tenants.language.${(tenant.preferredLanguage ?? "en") as "en"}`
                      )}
                    </DetailRow>
                    <DetailRow label={t("tenants.accessMode")}>
                      <span className="block">
                        {tenant.accessMode === TenantAccessMode.Public
                          ? t("common.public")
                          : t("common.private")}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {t(
                          tenant.accessMode === TenantAccessMode.Public
                            ? "tenants.accessPublicHelp"
                            : "tenants.accessPrivateHelp"
                        )}
                      </span>
                    </DetailRow>
                    <DetailRow label={t("tenants.primaryColor")}>
                      {tenant.primaryColor ? (
                        <span className="inline-flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="size-4 rounded border border-border"
                            style={{ backgroundColor: tenant.primaryColor }}
                          />
                          <span className="font-mono text-xs">
                            {tenant.primaryColor}
                          </span>
                        </span>
                      ) : (
                        <span className="text-muted-foreground">
                          {t("tenants.notConfigured")}
                        </span>
                      )}
                    </DetailRow>
                    <DetailRow label={t("tenants.description")}>
                      {tenant.description ? (
                        <span className="whitespace-pre-wrap leading-6">
                          {tenant.description}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">
                          {t("tenants.notConfigured")}
                        </span>
                      )}
                    </DetailRow>
                  </dl>
                </TabsContent>
                <TabsContent
                  className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6"
                  value="domains"
                >
                  <TenantDomainsPanel
                    canManage={canManageDomains}
                    domains={tenant.domains}
                    onChanged={() => {
                      void refresh()
                    }}
                    tenantId={tenant.id}
                    tenantIsActive={tenant.isActive}
                  />
                </TabsContent>
                {canManageMembers ? (
                  <TabsContent
                    className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6"
                    value="members"
                  >
                    <TenantMembersPanel
                      canManage
                      onChanged={() => {
                        void refresh()
                      }}
                      tenantId={tenant.id}
                    />
                  </TabsContent>
                ) : null}
                <TabsContent
                  className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6"
                  value="agents"
                >
                  <TenantAgentSettingsPanel
                    canManage={canUpdate}
                    tenantId={tenant.id}
                  />
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        onOpenChange={(open) => {
          if (!open && !busy) setStatusAction(null)
        }}
        open={statusAction !== null}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {statusAction === "deactivate"
                ? t("tenants.confirmDeactivateTitle")
                : `${t("lifecycle.activate")}: ${title}`}
            </DialogTitle>
            <DialogDescription>
              {t(
                statusAction === "deactivate"
                  ? "tenants.confirmDeactivateDescription"
                  : "lifecycle.tenantStatusHelp"
              )}
            </DialogDescription>
          </DialogHeader>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={busy}
              onClick={() => setStatusAction(null)}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={busy}
              onClick={() => {
                void confirmStatus()
              }}
              type="button"
              variant={
                statusAction === "deactivate" ? "destructive" : "default"
              }
            >
              {busy ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {statusAction === "deactivate"
                ? t("tenants.confirmDeactivate")
                : t("lifecycle.activate")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Deleting moves the tenant to the trash (deletion and retention): inactive at once, restorable until its retention ends. */}
      {deleting && tenant ? (
        <MoveToTrashDialog
          onClose={() => setDeleting(false)}
          onDone={() => {
            onChanged()
            onClose()
          }}
          target={{
            kind: "tenants",
            id: tenant.id,
            name: tenant.displayName?.trim() || tenant.name,
          }}
        />
      ) : null}
    </>
  )
}
