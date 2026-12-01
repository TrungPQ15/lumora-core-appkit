"use client"

import { useState, type SubmitEvent } from "react"
import { MailPlus } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { useInviteUserMutation } from "../api/userManagementApi"
import { inviteUserRequestSchema } from "../model/userManagementContracts"

export function InviteUserDialog() {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [notice, setNotice] = useState("")
  const [queued, setQueued] = useState(false)
  const [invite, { isLoading }] = useInviteUserMutation()

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const request = inviteUserRequestSchema.safeParse({
      email,
      portalOrigin: window.location.origin,
    })
    if (!request.success) {
      setNotice(t("auth.invalidEmail"))
      return
    }
    setNotice("")
    setQueued(false)
    try {
      await invite(request.data).unwrap()
      setQueued(true)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("invitation.failed")))
    }
  }

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true)
          setNotice("")
          setQueued(false)
          setEmail("")
        }}
        type="button"
      >
        <MailPlus aria-hidden="true" />
        {t("invitation.invite")}
      </Button>
      <Dialog
        onOpenChange={(value) => {
          if (!isLoading) setOpen(value)
        }}
        open={open}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("invitation.invite")}</DialogTitle>
            <DialogDescription>{t("invitation.description")}</DialogDescription>
          </DialogHeader>
          {queued ? (
            <div className="space-y-4">
              <p className="text-sm text-success" role="status">
                {t("invitation.queued")}
              </p>
              <DialogFooter>
                <Button onClick={() => setOpen(false)} type="button">
                  {t("common.close")}
                </Button>
              </DialogFooter>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={submit}>
              <div className="space-y-2">
                <Label htmlFor="invite-email">{t("auth.email")}</Label>
                <Input
                  autoComplete="email"
                  disabled={isLoading}
                  id="invite-email"
                  maxLength={150}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  type="email"
                  value={email}
                />
              </div>
              {notice ? (
                <p className="text-sm text-destructive" role="alert">
                  {notice}
                </p>
              ) : null}
              <DialogFooter>
                <Button
                  disabled={isLoading}
                  onClick={() => setOpen(false)}
                  type="button"
                  variant="outline"
                >
                  {t("common.cancel")}
                </Button>
                <Button disabled={isLoading} type="submit">
                  {t(isLoading ? "invitation.saving" : "invitation.invite")}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
