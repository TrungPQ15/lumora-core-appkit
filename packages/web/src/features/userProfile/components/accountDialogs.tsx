"use client"

import { useState, type SubmitEvent } from "react"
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
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import {
  startAuthSession,
  useAuthSession,
} from "@trungpq15/lumora-core-web/features/auth"
import {
  useChangePasswordMutation,
  useUpdateProfileMutation,
} from "@trungpq15/lumora-core-web/features/userProfile/api/userProfileApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import {
  useRemoveMyAvatarMutation,
  useUploadMyAvatarMutation,
} from "@trungpq15/lumora-core-web/shared/api/brandingApi"
import { BrandingImageField } from "@trungpq15/lumora-core-web/shared/components/brandingImageField"
import { UserAvatar } from "@trungpq15/lumora-core-web/shared/components/userAvatar"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type DialogProps = Readonly<{ open: boolean; onClose: () => void }>

/**
 * The person's photo and name (2026-12-06), opened from the account menu at the top right. It replaced
 * Settings → Account, whose other parts (usage, signing out) already live on the Billing page and in that menu.
 */
export function ProfileDialog({ open, onClose }: DialogProps) {
  const { t } = useLocale()
  const session = useAuthSession()
  const canUpdate = hasPermission(session, PermissionCode.SettingsUpdate)
  const [updateProfile, { isLoading }] = useUpdateProfileMutation()
  const [uploadAvatar] = useUploadMyAvatarMutation()
  const [removeAvatar] = useRemoveMyAvatarMutation()
  // Null until typed in, so the fields show the session's names.
  const [firstNameDraft, setFirstName] = useState<string | null>(null)
  const [lastNameDraft, setLastName] = useState<string | null>(null)
  const firstName = firstNameDraft ?? session?.firstName ?? ""
  const lastName = lastNameDraft ?? session?.lastName ?? ""
  const displayName =
    [session?.firstName, session?.lastName].filter(Boolean).join(" ") ||
    session?.email ||
    t("profile.unknownUser")
  const changed =
    firstName.trim() !== (session?.firstName ?? "") ||
    lastName.trim() !== (session?.lastName ?? "")

  function close() {
    setFirstName(null)
    setLastName(null)
    onClose()
  }

  async function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const updated = await updateProfile({
        firstName: firstName.trim() || null,
        lastName: lastName.trim() || null,
      }).unwrap()
      if (session)
        startAuthSession({
          ...session,
          firstName: updated.firstName,
          lastName: updated.lastName,
        })
      notify.success(t("profile.saved"))
      close()
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("profile.saveFailed")))
    }
  }

  return (
    <Dialog onOpenChange={(next) => (next ? undefined : close())} open={open}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("settings.account.details")}</DialogTitle>
          <DialogDescription>
            {t("settings.account.detailsHint")}
          </DialogDescription>
        </DialogHeader>
        <BrandingImageField
          disabled={!canUpdate}
          hasImage={Boolean(session?.avatarUrl)}
          kind="avatar"
          label={t("profile.avatar")}
          onRemove={async () => {
            await removeAvatar().unwrap()
            if (session) startAuthSession({ ...session, avatarUrl: null })
          }}
          onUpload={async (image) => {
            const avatarUrl = await uploadAvatar(image).unwrap()
            if (session) startAuthSession({ ...session, avatarUrl })
          }}
          preview={
            <UserAvatar
              avatarUrl={session?.avatarUrl}
              className="size-14 text-base"
              name={displayName}
            />
          }
        />
        <form className="space-y-4" id="profile-form" onSubmit={save}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="profile-first-name">{t("auth.firstName")}</Label>
              <Input
                disabled={!canUpdate}
                id="profile-first-name"
                onChange={(event) => setFirstName(event.target.value)}
                value={firstName}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-last-name">{t("auth.lastName")}</Label>
              <Input
                disabled={!canUpdate}
                id="profile-last-name"
                onChange={(event) => setLastName(event.target.value)}
                value={lastName}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="profile-email">{t("common.email")}</Label>
            <Input
              disabled
              id="profile-email"
              value={session?.email ?? t("profile.unknownUser")}
            />
          </div>
        </form>
        <DialogFooter>
          <Button onClick={close} type="button" variant="outline">
            {canUpdate ? t("common.cancel") : t("common.close")}
          </Button>
          {canUpdate ? (
            <Button
              disabled={!changed || isLoading}
              form="profile-form"
              type="submit"
            >
              {t("common.save")}
            </Button>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** Changing the password (2026-12-06), opened from the account menu. */
export function PasswordDialog({ open, onClose }: DialogProps) {
  const { t } = useLocale()
  const [changePassword, { isLoading }] = useChangePasswordMutation()
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")

  function close() {
    setCurrentPassword("")
    setNewPassword("")
    onClose()
  }

  async function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (newPassword.length < 8) {
      notify.error(t("profile.passwordLength"))
      return
    }
    try {
      await changePassword({ currentPassword, newPassword }).unwrap()
      notify.success(t("profile.passwordSaved"))
      close()
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("profile.passwordFailed")))
    }
  }

  return (
    <Dialog onOpenChange={(next) => (next ? undefined : close())} open={open}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("profile.passwordTitle")}</DialogTitle>
          <DialogDescription>
            {t("profile.passwordDescription")}
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" id="password-form" onSubmit={save}>
          <div className="space-y-1.5">
            <Label htmlFor="profile-current-password">
              {t("profile.currentPassword")}
            </Label>
            <Input
              autoComplete="current-password"
              autoFocus
              id="profile-current-password"
              onChange={(event) => setCurrentPassword(event.target.value)}
              required
              type="password"
              value={currentPassword}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="profile-new-password">
              {t("profile.newPassword")}
            </Label>
            <Input
              autoComplete="new-password"
              id="profile-new-password"
              onChange={(event) => setNewPassword(event.target.value)}
              required
              type="password"
              value={newPassword}
            />
          </div>
        </form>
        <DialogFooter>
          <Button onClick={close} type="button" variant="outline">
            {t("common.cancel")}
          </Button>
          <Button
            disabled={!currentPassword || !newPassword || isLoading}
            form="password-form"
            type="submit"
          >
            {t("profile.changePassword")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
