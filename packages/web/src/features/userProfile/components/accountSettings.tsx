"use client"

import Link from "next/link"
import { useState, type SubmitEvent } from "react"
import { ArrowUpRight, LogOut } from "lucide-react"
import {
  Badge,
  Button,
  Input,
  Label,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import {
  startAuthSession,
  useAuthSession,
  useSignOut,
} from "@trungpq15/lumora-core-web/features/auth"
import { UsageWindowMeter } from "@trungpq15/lumora-core-web/features/billing/components/usagePanel"
import { useUsageStatus } from "@trungpq15/lumora-core-web/features/billing/hooks/useUsageStatus"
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
import {
  FormSection,
  SectionCard,
} from "@trungpq15/lumora-core-web/shared/components/formSection"
import { UserAvatar } from "@trungpq15/lumora-core-web/shared/components/userAvatar"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** The chat allowance already used, for people who may see their billing. */
function UsageSection() {
  const { t } = useLocale()
  const usage = useUsageStatus()
  return (
    <FormSection
      description={t("billing.usage.hint")}
      id="account-usage"
      title={t("billing.usage.title")}
    >
      {usage.isLoading ? (
        <div className="space-y-3" role="status">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      ) : null}
      {usage.isError ? (
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(usage.error, t("billing.loadFailed"))}
        </p>
      ) : null}
      {usage.data ? (
        <>
          <UsageWindowMeter
            label={t("billing.usage.session")}
            window={usage.data.session}
          />
          <UsageWindowMeter
            label={t("billing.usage.week")}
            window={usage.data.weekly}
          />
        </>
      ) : null}
      <Button
        nativeButton={false}
        render={<Link href="/billing" />}
        size="sm"
        variant="outline"
      >
        {t("settings.account.viewPlan")}
        <ArrowUpRight aria-hidden="true" />
      </Button>
    </FormSection>
  )
}

/**
 * Settings → Account (2026-11-30): the profile is edited here, with the password, the usage of the plan and signing out.
 * It replaced a card of shortcuts that repeated the settings menu, and the separate profile page.
 */
export function AccountSettings() {
  const { t } = useLocale()
  const session = useAuthSession()
  const canUpdateProfile = hasPermission(session, PermissionCode.SettingsUpdate)
  const canViewBilling = hasPermission(session, PermissionCode.BillingView)
  const { signOut, isSigningOut } = useSignOut()
  const [updateProfile, { isLoading: isUpdatingProfile }] =
    useUpdateProfileMutation()
  const [changePassword, { isLoading: isChangingPassword }] =
    useChangePasswordMutation()
  const [uploadAvatar] = useUploadMyAvatarMutation()
  const [removeAvatar] = useRemoveMyAvatarMutation()
  // Null until typed in, so the fields show the session's names as soon as it is known.
  const [firstNameDraft, setFirstName] = useState<string | null>(null)
  const [lastNameDraft, setLastName] = useState<string | null>(null)
  const firstName = firstNameDraft ?? session?.firstName ?? ""
  const lastName = lastNameDraft ?? session?.lastName ?? ""
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const displayName =
    [session?.firstName, session?.lastName].filter(Boolean).join(" ") ||
    session?.email ||
    t("profile.unknownUser")
  const nameChanged =
    firstName.trim() !== (session?.firstName ?? "") ||
    lastName.trim() !== (session?.lastName ?? "")

  async function saveProfile(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const updatedUser = await updateProfile({
        firstName: firstName.trim() || null,
        lastName: lastName.trim() || null,
      }).unwrap()
      if (session)
        startAuthSession({
          ...session,
          firstName: updatedUser.firstName,
          lastName: updatedUser.lastName,
        })
      setFirstName(null)
      setLastName(null)
      notify.success(t("profile.saved"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("profile.saveFailed")))
    }
  }

  async function savePassword(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (newPassword.length < 8) {
      notify.error(t("profile.passwordLength"))
      return
    }
    try {
      await changePassword({ currentPassword, newPassword }).unwrap()
      setCurrentPassword("")
      setNewPassword("")
      notify.success(t("profile.passwordSaved"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("profile.passwordFailed")))
    }
  }

  return (
    <>
      <section
        aria-labelledby="account-name"
        className="overflow-hidden rounded-xl border border-border bg-card"
      >
        <div aria-hidden="true" className="h-16 bg-primary/10" />
        <div className="flex flex-col gap-3 px-5 pb-5 sm:flex-row sm:items-end sm:gap-4 sm:px-6">
          <span className="-mt-8 w-fit rounded-full bg-card p-1">
            <UserAvatar
              avatarUrl={session?.avatarUrl}
              className="size-16 text-lg"
              name={displayName}
            />
          </span>
          <div className="min-w-0 flex-1">
            <h3
              className="truncate text-lg font-semibold text-foreground"
              id="account-name"
            >
              {displayName}
            </h3>
            <p className="truncate text-sm text-muted-foreground">
              {session?.email ?? t("profile.unknownUser")}
            </p>
          </div>
          <ul aria-label={t("common.role")} className="flex flex-wrap gap-1.5">
            {(session?.roles.length
              ? session.roles
              : [t("shell.roleUnavailable")]
            ).map((role) => (
              <li key={role}>
                <Badge variant="muted">{role}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SectionCard>
        <FormSection
          description={t("settings.account.detailsHint")}
          id="account-details"
          title={t("settings.account.details")}
        >
          <BrandingImageField
            disabled={!canUpdateProfile}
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
          <form className="space-y-4" onSubmit={saveProfile}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="profile-first-name">
                  {t("auth.firstName")}
                </Label>
                <Input
                  disabled={!canUpdateProfile}
                  id="profile-first-name"
                  onChange={(event) => setFirstName(event.target.value)}
                  value={firstName}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="profile-last-name">{t("auth.lastName")}</Label>
                <Input
                  disabled={!canUpdateProfile}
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
            {canUpdateProfile ? (
              <Button
                disabled={!nameChanged || isUpdatingProfile}
                type="submit"
              >
                {t("common.save")}
              </Button>
            ) : null}
          </form>
        </FormSection>

        {canUpdateProfile ? (
          <FormSection
            description={t("profile.passwordDescription")}
            id="account-password"
            title={t("profile.passwordTitle")}
          >
            <form className="space-y-4" onSubmit={savePassword}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="profile-current-password">
                    {t("profile.currentPassword")}
                  </Label>
                  <Input
                    autoComplete="current-password"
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
              </div>
              <Button
                disabled={
                  !currentPassword || !newPassword || isChangingPassword
                }
                type="submit"
                variant="outline"
              >
                {t("profile.changePassword")}
              </Button>
            </form>
          </FormSection>
        ) : null}

        {canViewBilling ? <UsageSection /> : null}

        <FormSection
          description={t("profile.signOutDescription")}
          id="account-sign-out"
          title={t("profile.signOutTitle")}
        >
          <Button
            className="text-destructive"
            disabled={isSigningOut}
            onClick={() => {
              void signOut()
            }}
            type="button"
            variant="outline"
          >
            <LogOut aria-hidden="true" />
            {t("shell.signOut")}
          </Button>
        </FormSection>
      </SectionCard>
    </>
  )
}
