"use client"

import { useEffect, useState, type SubmitEvent } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react"
import { TwoFactorVerificationForm } from "@trungpq15/lumora-identity-ui"
import {
  Button,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useRequestEmailVerificationMutation,
  useSigninMutation,
  useVerifyTwoFactorSigninMutation,
  useCurrentProfileQuery,
} from "@trungpq15/lumora-core-web/features/auth/api/authApi"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useTrustCurrentDeviceMutation } from "@trungpq15/lumora-core-web/features/auth/api/deviceApi"
import { TrustDeviceDialog } from "@trungpq15/lumora-core-web/features/auth/components/trustDeviceDialog"
import { SplashScreen } from "@trungpq15/lumora-core-web/shared/components/splashScreen"
import { startAuthSession } from "@trungpq15/lumora-core-web/features/auth/model/authSession"
import {
  userLoginRequestSchema,
  type ProfileResponse,
} from "@trungpq15/lumora-core-web/features/auth/model/authContracts"
import {
  isEmailNotVerified,
  verifyEmailPath,
} from "@trungpq15/lumora-core-web/features/auth/model/unverifiedSignIn"
import { AuthProviders } from "@trungpq15/lumora-core-web/features/auth/components/authProviders"
import {
  hasExternalCallback,
  useExternalSignIn,
} from "@trungpq15/lumora-core-web/features/auth/model/useExternalSignIn"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const isTooManyRequests = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  "status" in error &&
  (error as { status: unknown }).status === 429

type LoginPageProps = Readonly<{
  invitationToken?: string
  invitedEmail?: string
  onSignedIn?: () => void
}>

export function LoginPage({
  invitationToken,
  invitedEmail,
  onSignedIn,
}: LoginPageProps = {}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { t } = useLocale()
  const [signIn, { isLoading: isSigningIn }] = useSigninMutation()
  const [requestVerification, { isLoading: isSendingCode }] =
    useRequestEmailVerificationMutation()
  const isLoading = isSigningIn || isSendingCode
  const [verifyTwoFactor, { isLoading: isVerifyingTwoFactor }] =
    useVerifyTwoFactorSigninMutation()
  // After a password reset the sign-in page opens with the email filled in and a note.
  const [email, setEmail] = useState(
    invitedEmail ?? searchParams.get("email") ?? ""
  )
  const passwordWasReset = searchParams.get("reset") === "done"
  const [password, setPassword] = useState("")
  const [twoFactorToken, setTwoFactorToken] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState("")
  const [pendingSession, setPendingSession] = useState<ProfileResponse | null>(
    null
  )
  const [trustDevice, trustState] = useTrustCurrentDeviceMutation()
  const [trustNotice, setTrustNotice] = useState("")
  // Returning from Google, Facebook or Microsoft: the ticket decides who signs in.
  const [isExternalReturn] = useState(hasExternalCallback)
  const external = useExternalSignIn({
    invitationToken,
    onSignedIn: (session) => {
      setNotice("")
      offerDeviceTrust(session)
    },
    onTwoFactor: (token) => {
      setNotice("")
      setTwoFactorToken(token)
    },
    onNotice: setNotice,
  })
  const skipProfileCheck = Boolean(
    isExternalReturn ||
    invitationToken ||
    pendingSession ||
    twoFactorToken ||
    searchParams.get("reauth") === "true"
  )
  const currentProfile = useCurrentProfileQuery(undefined, {
    skip: skipProfileCheck,
    refetchOnMountOrArgChange: true,
  })
  // Until we know whether someone is already signed in, the splash covers the page: a signed-in person goes on to the
  // workspace without seeing the form flash.
  const checkingSession =
    !skipProfileCheck &&
    !currentProfile.isError &&
    (currentProfile.isLoading || Boolean(currentProfile.data))
  const logoutFailed = searchParams.get("logout") === "failed"
  const next = searchParams.get("next")
  const destination =
    next?.startsWith("/") && !next.startsWith("//") && !next.includes("\\")
      ? next
      : "/dashboard"

  useEffect(() => {
    if (
      currentProfile.data &&
      !invitationToken &&
      !pendingSession &&
      !twoFactorToken &&
      searchParams.get("reauth") !== "true"
    ) {
      startAuthSession(currentProfile.data)
      router.replace(destination)
    }
  }, [
    currentProfile.data,
    destination,
    invitationToken,
    pendingSession,
    router,
    searchParams,
    twoFactorToken,
  ])

  function completeSignIn(session: ProfileResponse) {
    startAuthSession(session)
    setPendingSession(null)
    if (onSignedIn) onSignedIn()
    else router.replace(destination)
  }

  function finishSignIn() {
    if (pendingSession) completeSignIn(pendingSession)
  }

  function offerDeviceTrust(session: ProfileResponse) {
    if (hasPermission(session, PermissionCode.SettingsUpdate))
      setPendingSession(session)
    else completeSignIn(session)
  }

  async function confirmTrust() {
    setTrustNotice("")
    try {
      await trustDevice().unwrap()
      finishSignIn()
    } catch (error: unknown) {
      setTrustNotice(getApiErrorMessage(error, t("devices.actionFailed")))
    }
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const request = userLoginRequestSchema.safeParse({
      email: email.trim(),
      password,
      invitationToken,
    })
    if (!request.success) {
      const hasEmailError = request.error.issues.some(
        (issue) => issue.path[0] === "email"
      )
      setNotice(
        hasEmailError ? t("auth.invalidEmail") : t("auth.requiredFields")
      )
      return
    }

    setNotice("")
    try {
      const session = await signIn(request.data).unwrap()
      if ("requiresTwoFactor" in session) {
        setTwoFactorToken(session.twoFactorToken)
        setPassword("")
        setNotice("")
        return
      }

      setPassword("")
      offerDeviceTrust(session)
    } catch (error: unknown) {
      if (isEmailNotVerified(error)) {
        await continueToEmailVerification(request.data.email)
        return
      }
      // 429: too many tries from this address, or this account is locked for a while after wrong passwords.
      setNotice(
        isTooManyRequests(error)
          ? t("auth.signInTooManyAttempts")
          : getApiErrorMessage(error, t("auth.signInFailed"))
      )
    }
  }

  // The password was right but the email is not verified yet: send a code and open the page that takes it. When the
  // code cannot be sent now (for example one was sent a moment ago), that page still opens and offers to resend.
  async function continueToEmailVerification(address: string) {
    let sentAt: number | undefined
    try {
      await requestVerification({ email: address }).unwrap()
      sentAt = Date.now()
    } catch {
      sentAt = undefined
    }
    setPassword("")
    router.push(verifyEmailPath(address, sentAt))
  }

  async function handleTwoFactorSubmit(token: string) {
    if (!twoFactorToken) return

    setNotice("")
    try {
      const session = await verifyTwoFactor({ twoFactorToken, token }).unwrap()
      setTwoFactorToken(null)
      offerDeviceTrust(session)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("settings.twoFactorInvalidCode")))
    }
  }

  if (checkingSession)
    return <SplashScreen label={t("common.loading")} overlay />

  return (
    <div>
      <TrustDeviceDialog
        open={Boolean(pendingSession)}
        busy={trustState.isLoading}
        error={trustNotice}
        onTrust={() => void confirmTrust()}
        onSkip={finishSignIn}
      />
      <div className="mb-7">
        <h1 className="text-2xl font-semibold leading-tight tracking-tight text-foreground">
          {t("auth.login.title")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t("auth.login.description")}
        </p>
      </div>

      {twoFactorToken ? (
        <div className="space-y-4">
          <TwoFactorVerificationForm
            codeLabel={t("settings.twoFactorCode")}
            description={t("settings.twoFactorLoginDescription")}
            errorMessage={notice}
            isSubmitting={isVerifyingTwoFactor}
            loadingLabel={t("settings.twoFactorVerifying")}
            onSubmit={(token) => void handleTwoFactorSubmit(token)}
            submitLabel={t("settings.twoFactorVerify")}
            title={t("settings.twoFactorLoginTitle")}
          />
          <Button
            className="w-full"
            disabled={isVerifyingTwoFactor}
            onClick={() => {
              setTwoFactorToken(null)
              setNotice("")
            }}
            type="button"
            variant="outline"
          >
            {t("settings.twoFactorBackToLogin")}
          </Button>
        </div>
      ) : (
        <>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <Label htmlFor="login-email">{t("auth.email")}</Label>
              <Input
                autoComplete="email"
                className="h-10 bg-card"
                id="login-email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t("auth.emailPlaceholder")}
                required
                type="email"
                value={email}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="login-password">{t("auth.password")}</Label>
                <Link
                  className="text-xs font-medium text-primary underline-offset-4 hover:underline"
                  href={
                    email.trim()
                      ? `/forgot-password?email=${encodeURIComponent(email.trim())}`
                      : "/forgot-password"
                  }
                >
                  {t("auth.forgot")}
                </Link>
              </div>
              <div className="relative">
                <Input
                  autoComplete="current-password"
                  className="h-10 bg-card pr-11"
                  id="login-password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t("auth.passwordPlaceholder")}
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                />
                <Button
                  aria-label={
                    showPassword
                      ? t("auth.hidePassword")
                      : t("auth.showPassword")
                  }
                  className="absolute top-1 right-1"
                  onClick={() => setShowPassword((visible) => !visible)}
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" />
                  ) : (
                    <Eye aria-hidden="true" />
                  )}
                </Button>
              </div>
            </div>

            {notice ? (
              <p
                className="border-l-2 border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-5 text-warning-foreground"
                role="status"
              >
                {notice}
              </p>
            ) : null}
            {passwordWasReset ? (
              <p
                className="border-l-2 border-success/40 bg-success/10 px-3 py-2 text-xs leading-5 text-foreground"
                role="status"
              >
                {t("auth.reset.done")}
              </p>
            ) : null}
            {logoutFailed ? (
              <p
                className="border-l-2 border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-5 text-warning-foreground"
                role="alert"
              >
                {t("auth.signOutFailed")}
              </p>
            ) : null}

            {external.isExchanging ? (
              <p className="text-xs text-muted-foreground" role="status">
                {t("auth.external.signingIn")}
              </p>
            ) : null}

            <Button
              className="h-11 w-full justify-between bg-primary px-4 text-primary-foreground hover:bg-primary/90"
              disabled={isLoading || external.isBusy}
              type="submit"
            >
              {isLoading ? t("auth.signingIn") : t("auth.submit")}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </form>

          {/* The invitation page keeps its token in the URL fragment, which the provider round trip replaces. */}
          {external.providers.length && !invitationToken ? (
            <>
              <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="h-px flex-1 bg-border" />
                {t("auth.or")}
                <span className="h-px flex-1 bg-border" />
              </div>

              <AuthProviders
                disabled={isLoading || external.isBusy}
                onChooseProvider={(provider) => {
                  setNotice("")
                  void external.chooseProvider(provider)
                }}
                providers={external.providers}
              />
            </>
          ) : null}

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t("auth.noAccount")}{" "}
            <Link
              className="font-semibold text-primary hover:underline"
              href="/register"
            >
              {t("auth.createAccount")}
            </Link>
          </p>

          <span className="sr-only">
            <LockKeyhole aria-hidden="true" />
          </span>
        </>
      )}
    </div>
  )
}
