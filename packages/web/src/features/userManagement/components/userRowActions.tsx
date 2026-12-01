"use client"

import { MoveToTrashDialog } from "@trungpq15/lumora-core-web/features/dataLifecycle"
import { useState } from "react"
import {
  LogOut,
  MoreHorizontal,
  Power,
  PowerOff,
  ShieldCheck,
  Trash2,
} from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  useActivateUserMutation,
  useDeactivateUserMutation,
  useRemoveUserFromTenantMutation,
} from "../api/userManagementApi"
import type { ManagedUserResponse } from "../model/userManagementContracts"
import { userLifecycleOptions } from "../model/userLifecycleOptions"

type PendingAction = "activate" | "deactivate" | "leave" | "delete"

/** A disabled menu entry keeps its reason on a second line, so the person knows why. */
function MenuEntryLabel({
  label,
  reason,
}: Readonly<{ label: string; reason?: string }>) {
  return (
    <span className="min-w-0">
      <span className="block">{label}</span>
      {reason ? (
        <span className="mt-0.5 block text-xs leading-4 whitespace-normal text-muted-foreground">
          {reason}
        </span>
      ) : null}
    </span>
  )
}

/** The row menu of a person in this tenant: roles, suspend or resume here, remove from the tenant, delete the account. */
export function UserRowActions({
  user,
  name,
  onManageRoles,
}: Readonly<{
  user: ManagedUserResponse
  name: string
  onManageRoles?: () => void
}>) {
  const { t } = useLocale()
  const session = useAuthSession()
  const [action, setAction] = useState<PendingAction | null>(null)
  const [error, setError] = useState("")
  const [activate, activateState] = useActivateUserMutation()
  const [deactivate, deactivateState] = useDeactivateUserMutation()
  const [leave, leaveState] = useRemoveUserFromTenantMutation()
  const busy =
    activateState.isLoading || deactivateState.isLoading || leaveState.isLoading
  const options = userLifecycleOptions(user, session)
  const label = t(
    action === "delete"
      ? "lifecycle.deleteAccount"
      : action === "leave"
        ? "lifecycle.removeFromTenant"
        : action === "activate"
          ? "lifecycle.activate"
          : "lifecycle.deactivate"
  )

  if (!onManageRoles && !options.status && !options.leave && !options.remove)
    return null

  function open(next: PendingAction) {
    setError("")
    setAction(next)
  }

  async function confirm() {
    setError("")
    try {
      if (action === "activate") await activate(user.id).unwrap()
      else if (action === "deactivate") await deactivate(user.id).unwrap()
      else if (action === "leave") await leave(user.id).unwrap()
      setAction(null)
    } catch (reason: unknown) {
      setError(getApiErrorMessage(reason, t("lifecycle.failed")))
    }
  }

  const status = options.status
  const StatusIcon = status?.action === "deactivate" ? PowerOff : Power

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              aria-label={`${t("common.moreActions")}: ${name}`}
              className="text-muted-foreground hover:text-foreground data-popup-open:bg-muted data-popup-open:text-foreground"
              disabled={busy}
              size="icon-sm"
              type="button"
              variant="ghost"
            />
          }
        >
          <MoreHorizontal aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60 p-1">
          {onManageRoles ? (
            <DropdownMenuItem
              className="gap-2 px-2 py-1.5"
              onClick={onManageRoles}
            >
              <ShieldCheck aria-hidden="true" />
              {t("users.manageRoles")}
            </DropdownMenuItem>
          ) : null}
          {status ? (
            <DropdownMenuItem
              className="items-start gap-2 px-2 py-1.5 [&>svg]:mt-0.5"
              disabled={Boolean(status.disabledReason)}
              onClick={() => open(status.action)}
            >
              <StatusIcon aria-hidden="true" />
              <MenuEntryLabel
                label={t(`lifecycle.${status.action}`)}
                reason={
                  status.disabledReason ? t(status.disabledReason) : undefined
                }
              />
            </DropdownMenuItem>
          ) : null}
          {(options.leave || options.remove) && (onManageRoles || status) ? (
            <DropdownMenuSeparator />
          ) : null}
          {options.leave ? (
            <DropdownMenuItem
              className="items-start gap-2 px-2 py-1.5 [&>svg]:mt-0.5"
              disabled={Boolean(options.leave.disabledReason)}
              onClick={() => open("leave")}
              variant="destructive"
            >
              <LogOut aria-hidden="true" />
              <MenuEntryLabel
                label={t("lifecycle.removeFromTenant")}
                reason={
                  options.leave.disabledReason
                    ? t(options.leave.disabledReason)
                    : undefined
                }
              />
            </DropdownMenuItem>
          ) : null}
          {options.remove ? (
            <DropdownMenuItem
              className="items-start gap-2 px-2 py-1.5 [&>svg]:mt-0.5"
              disabled={Boolean(options.remove.disabledReason)}
              onClick={() => open("delete")}
              variant="destructive"
            >
              <Trash2 aria-hidden="true" />
              <MenuEntryLabel
                label={t("lifecycle.deleteAccount")}
                reason={
                  options.remove.disabledReason
                    ? t(options.remove.disabledReason)
                    : undefined
                }
              />
            </DropdownMenuItem>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
      {/* Deleting moves the account to the trash (deletion and retention): restorable until its retention ends. */}
      {action === "delete" ? (
        <MoveToTrashDialog
          onClose={() => setAction(null)}
          target={{ kind: "users", id: user.id, name: user.email }}
        />
      ) : null}
      <Dialog
        onOpenChange={(value) => {
          if (!value && !busy) setAction(null)
        }}
        open={action !== null && action !== "delete"}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {label}: {user.email}
            </DialogTitle>
            <DialogDescription>
              {t(
                action === "leave"
                  ? "lifecycle.removeFromTenantHelp"
                  : "lifecycle.userStatusHelp"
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
              onClick={() => setAction(null)}
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={busy}
              onClick={() => {
                void confirm()
              }}
              variant={action === "activate" ? "default" : "destructive"}
            >
              {label}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
