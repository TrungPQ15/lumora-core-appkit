"use client"

import { useState } from "react"
import { MoreHorizontal, Send, Trash2 } from "lucide-react"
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
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import {
  useResendInvitationMutation,
  useRevokeInvitationMutation,
} from "../api/userManagementApi"
import type { UserInvitationListItem } from "../model/userManagementContracts"

/**
 * The row menu of an invitation. An open one can be resent or revoked; one whose email already joined the
 * workspace on its own can only be removed from the list. Accepted invitations have no actions.
 */
export function InvitationRowActions({
  invitation,
}: Readonly<{ invitation: UserInvitationListItem }>) {
  const { t } = useLocale()
  const [confirmRevoke, setConfirmRevoke] = useState(false)
  const [error, setError] = useState("")
  const [resend, resendState] = useResendInvitationMutation()
  const [revoke, revokeState] = useRevokeInvitationMutation()
  const busy = resendState.isLoading || revokeState.isLoading

  if (invitation.status === "Accepted") return null
  const joined = invitation.status === "Joined"
  const removeLabel = t(joined ? "invitations.remove" : "invitations.revoke")

  async function resendLink() {
    try {
      await resend(invitation.id).unwrap()
      notify.success(
        t("invitations.resent").replace("{email}", invitation.email)
      )
    } catch (reason: unknown) {
      notify.error(getApiErrorMessage(reason, t("invitations.actionFailed")))
    }
  }

  async function revokeInvitation() {
    setError("")
    try {
      await revoke(invitation.id).unwrap()
      setConfirmRevoke(false)
      notify.success(
        t(joined ? "invitations.removed" : "invitations.revoked").replace(
          "{email}",
          invitation.email
        )
      )
    } catch (reason: unknown) {
      setError(getApiErrorMessage(reason, t("invitations.actionFailed")))
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              aria-label={`${t("common.moreActions")}: ${invitation.email}`}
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
        <DropdownMenuContent align="end" className="w-56 p-1">
          {joined ? null : (
            <>
              <DropdownMenuItem
                className="gap-2 px-2 py-1.5"
                onClick={() => {
                  void resendLink()
                }}
              >
                <Send aria-hidden="true" />
                {t("invitations.resend")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}
          <DropdownMenuItem
            className="gap-2 px-2 py-1.5"
            onClick={() => {
              setError("")
              setConfirmRevoke(true)
            }}
            variant="destructive"
          >
            <Trash2 aria-hidden="true" />
            {removeLabel}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Dialog
        onOpenChange={(value) => {
          if (!value && !busy) setConfirmRevoke(false)
        }}
        open={confirmRevoke}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {removeLabel}: {invitation.email}
            </DialogTitle>
            <DialogDescription>
              {t(joined ? "invitations.removeHelp" : "invitations.revokeHelp")}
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
              onClick={() => setConfirmRevoke(false)}
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={busy}
              onClick={() => {
                void revokeInvitation()
              }}
              variant="destructive"
            >
              {removeLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
