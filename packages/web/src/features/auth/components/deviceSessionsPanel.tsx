"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Monitor } from "lucide-react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useDeviceTrustSettingsQuery,
  useDevicesQuery,
  useRevokeAllDevicesMutation,
  useRevokeDeviceMutation,
  useTrustCurrentDeviceMutation,
} from "@trungpq15/lumora-core-web/features/auth/api/deviceApi"
import { TrustDeviceDialog } from "@trungpq15/lumora-core-web/features/auth/components/trustDeviceDialog"
import { endAuthSession } from "@trungpq15/lumora-core-web/features/auth/model/authSession"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { useAppDispatch } from "@trungpq15/lumora-core-web/shared/store/hooks"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

export function DeviceSessionsPanel({ canManage }: { canManage: boolean }) {
  const { t, locale } = useLocale()
  const router = useRouter()
  const dispatch = useAppDispatch()
  const devices = useDevicesQuery(undefined, {
    refetchOnMountOrArgChange: true,
  })
  const trustSettings = useDeviceTrustSettingsQuery()
  const pagination = useClientPagination(devices.data ?? [])
  const [trust, trustState] = useTrustCurrentDeviceMutation()
  const [revoke, revokeState] = useRevokeDeviceMutation()
  const [revokeAll, revokeAllState] = useRevokeAllDevicesMutation()
  const [trustOpen, setTrustOpen] = useState(false)
  const [revokeTarget, setRevokeTarget] = useState<{
    id?: string
    current: boolean
  } | null>(null)
  const [notice, setNotice] = useState("")
  const busy =
    trustState.isLoading || revokeState.isLoading || revokeAllState.isLoading
  const current = devices.data?.find((device) => device.isCurrent)
  const formatDate = (date: string) => new Date(date).toLocaleString(locale)

  async function confirmTrust() {
    setNotice("")
    try {
      await trust().unwrap()
      setTrustOpen(false)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("devices.actionFailed")))
    }
  }

  async function confirmRevoke() {
    if (!revokeTarget) return
    setNotice("")
    try {
      if (revokeTarget.id) await revoke(revokeTarget.id).unwrap()
      else await revokeAll().unwrap()
      setRevokeTarget(null)
      if (revokeTarget.current) {
        endAuthSession()
        dispatch(baseApi.util.resetApiState())
        router.replace("/login")
      }
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("devices.actionFailed")))
    }
  }

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">{t("devices.title")}</h2>
          {trustSettings.data ? (
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
              {fillMessage(t("devices.description"), {
                days: trustSettings.data.idleDays,
              })}
            </p>
          ) : null}
        </div>
        {canManage && devices.data?.length ? (
          <Button
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            disabled={busy}
            onClick={() => {
              setNotice("")
              setRevokeTarget({ current: true })
            }}
            size="sm"
            variant="outline"
          >
            {t("devices.revokeAll")}
          </Button>
        ) : null}
      </header>
      {devices.isLoading ? (
        <p
          className="px-4 py-4 text-sm text-muted-foreground sm:px-5"
          role="status"
        >
          {t("common.loading")}
        </p>
      ) : devices.isError ? (
        <div
          className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-5"
          role="alert"
        >
          <p className="text-sm text-destructive">
            {getApiErrorMessage(devices.error, t("devices.loadFailed"))}
          </p>
          <Button
            onClick={() => void devices.refetch()}
            size="sm"
            variant="outline"
          >
            {t("devices.retry")}
          </Button>
        </div>
      ) : !devices.data?.length ? (
        <p className="px-4 py-8 text-center text-sm text-muted-foreground sm:px-5">
          {t("devices.empty")}
        </p>
      ) : (
        <>
          <ul className="divide-y divide-border/70">
            {pagination.pageItems.map((device) => (
              <li
                className="flex items-center gap-3 px-4 py-3 sm:px-5"
                key={device.id}
              >
                <Monitor
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                    <span className="break-words">{device.deviceName}</span>
                    {device.isCurrent ? (
                      <Badge variant="info">{t("devices.current")}</Badge>
                    ) : null}
                    <Badge variant="outline">
                      {t(
                        device.isTrusted
                          ? "devices.trusted"
                          : "devices.sessionOnly"
                      )}
                    </Badge>
                  </p>
                  <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                    {t("devices.lastSeen")}: {formatDate(device.lastSeenAt)} ·{" "}
                    {t("devices.expires")}: {formatDate(device.expiresAt)}
                  </p>
                </div>
                {canManage ? (
                  <Button
                    className="shrink-0"
                    disabled={busy}
                    onClick={() => {
                      setNotice("")
                      setRevokeTarget({
                        id: device.id,
                        current: device.isCurrent,
                      })
                    }}
                    size="sm"
                    variant="ghost"
                  >
                    {t("devices.revoke")}
                  </Button>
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
        </>
      )}
      {(notice && !trustOpen && !revokeTarget) ||
      (canManage && current && !current.isTrusted) ? (
        <div className="space-y-2 border-t border-border/70 px-4 py-3 sm:px-5">
          {notice && !trustOpen && !revokeTarget ? (
            <p className="text-sm text-destructive" role="alert">
              {notice}
            </p>
          ) : null}
          {canManage && current && !current.isTrusted ? (
            current.canTrust ? (
              <Button
                disabled={busy}
                onClick={() => {
                  setNotice("")
                  setTrustOpen(true)
                }}
                size="sm"
                variant="outline"
              >
                {t("devices.trust")}
              </Button>
            ) : (
              <p className="text-xs text-muted-foreground">
                {t("devices.reauthRequired")}{" "}
                <Link
                  className="font-medium text-primary underline"
                  href="/login?reauth=true&next=%2Fsettings"
                >
                  {t("devices.signInAgain")}
                </Link>
              </p>
            )
          ) : null}
        </div>
      ) : null}
      <TrustDeviceDialog
        open={trustOpen}
        busy={busy}
        error={notice}
        onTrust={() => void confirmTrust()}
        onSkip={() => setTrustOpen(false)}
      />
      <Dialog
        open={Boolean(revokeTarget)}
        onOpenChange={(open) => {
          if (!open && !busy) setRevokeTarget(null)
        }}
      >
        <DialogContent className="sm:max-w-md" showCloseButton={!busy}>
          <DialogHeader>
            <DialogTitle>
              {t(revokeTarget?.id ? "devices.revoke" : "devices.revokeAll")}
            </DialogTitle>
            <DialogDescription>
              {t("devices.revokeDescription")}
            </DialogDescription>
          </DialogHeader>
          {notice ? (
            <p className="text-sm text-destructive" role="alert">
              {notice}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={busy}
              onClick={() => setRevokeTarget(null)}
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={busy}
              onClick={() => void confirmRevoke()}
              variant="destructive"
            >
              {t("devices.confirmRevoke")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
