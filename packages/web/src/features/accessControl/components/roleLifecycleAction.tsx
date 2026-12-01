"use client"

import { useState } from "react"
import { Power, PowerOff } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  useActivateRoleMutation,
  useDeactivateRoleMutation,
} from "../api/accessControlApi"
import type { RoleResponse } from "../model/accessControlContracts"
import { hasPermission } from "../model/permissionHelpers"
import { PermissionCode } from "../model/permissionCodes"

export function RoleLifecycleAction({
  role,
}: Readonly<{ role: RoleResponse }>) {
  const { t } = useLocale()
  const session = useAuthSession()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState("")
  const [activate, activateState] = useActivateRoleMutation()
  const [deactivate, deactivateState] = useDeactivateRoleMutation()
  const busy = activateState.isLoading || deactivateState.isLoading
  const label = t(role.isActive ? "lifecycle.deactivate" : "lifecycle.activate")
  if (
    !hasPermission(
      session,
      role.isActive
        ? PermissionCode.RoleDeactivate
        : PermissionCode.RoleActivate
    )
  )
    return null

  async function confirm() {
    setError("")
    try {
      await (role.isActive ? deactivate(role.id) : activate(role.id)).unwrap()
      setOpen(false)
    } catch (reason: unknown) {
      setError(getApiErrorMessage(reason, t("lifecycle.failed")))
    }
  }

  return (
    <>
      <Button
        aria-label={`${label}: ${role.name}`}
        disabled={busy}
        onClick={() => {
          setError("")
          setOpen(true)
        }}
        size="sm"
        type="button"
        variant="outline"
      >
        {role.isActive ? (
          <PowerOff aria-hidden="true" />
        ) : (
          <Power aria-hidden="true" />
        )}
        {label}
      </Button>
      <Dialog
        onOpenChange={(value) => {
          if (!busy) setOpen(value)
        }}
        open={open}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {label}: {role.name}
            </DialogTitle>
            <DialogDescription>
              {t("lifecycle.roleStatusHelp")}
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
              onClick={() => setOpen(false)}
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={busy}
              onClick={() => {
                void confirm()
              }}
              variant={role.isActive ? "destructive" : "default"}
            >
              {label}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
