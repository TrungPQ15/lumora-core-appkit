"use client"

import { useState, useSyncExternalStore, type SubmitEvent } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  MailCheck,
} from "lucide-react"
import {
  Button,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useRequestPasswordResetMutation,
  useResetPasswordMutation,
} from "@trungpq15/lumora-core-web/features/auth/api/authApi"
import {
  requestEmailVerificationSchema,
  resetPasswordRequestSchema,
} from "@trungpq15/lumora-core-web/features/auth/model/authContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const minPasswordLength = 8

let clockValue = 0
function subscribeToClock(onChange: () => void) {
  const interval = window.setInterval(() => {
    clockValue = Date.now()
    onChange()
  }, 1000)
  return () => window.clearInterval(interval)
}
const getClientClock = () =>
  clockValue === 0 ? (clockValue = Date.now()) : clockValue
const getServerClock = () => 0
// The API answers a wrong or expired code, and a request inside the cooldown, with 400 (429 when rate limited).
const statusOf = (error: unknown) =>
  typeof error === "object" && error !== null && "status" in error
    ? (error as { status: unknown }).status
    : null

/**
 * Forgot password: the person asks for a 6-digit code by email (the password-reset email), then sets a new password
 * with it. The page says the same thing whether or not an account has that email.
 */
export function ForgotPasswordPage() {
  const router = useRouter()
  const { t } = useLocale()
  const initialEmail = useSearchParams().get("email") ?? ""
  const now = useSyncExternalStore(
    subscribeToClock,
    getClientClock,
    getServerClock
  )
  const [typedEmail, setTypedEmail] = useState<string | null>(null)
  const email = typedEmail ?? initialEmail
  const [sentTo, setSentTo] = useState("")
  const [cooldownUntil, setCooldownUntil] = useState(0)
  const [code, setCode] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState("")
  const [requestCode, requestState] = useRequestPasswordResetMutation()
  const [resetPassword, resetState] = useResetPasswordMutation()
  const cooldownSeconds = Math.max(0, Math.ceil((cooldownUntil - now) / 1000))

  async function sendCode(target: string) {
    setNotice("")
    const request = requestEmailVerificationSchema.safeParse({
      email: target.trim(),
    })
    if (!request.success) {
      setNotice(t("auth.reset.invalidEmail"))
      return
    }
    try {
      const response = await requestCode(request.data).unwrap()
      setSentTo(request.data.email)
      setCooldownUntil(Date.now() + response.resendAfterSeconds * 1000)
      if (sentTo) setNotice(t("auth.codeSent"))
    } catch (error: unknown) {
      const status = statusOf(error)
      setNotice(
        status === 400 || status === 429
          ? t("auth.reset.wait")
          : getApiErrorMessage(error, t("auth.reset.sendFailed"))
      )
    }
  }

  async function submitReset(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice("")
    if (password.length < minPasswordLength)
      return setNotice(
        fillMessage(t("auth.reset.passwordTooShort"), {
          count: minPasswordLength,
        })
      )
    if (password !== confirm) return setNotice(t("auth.reset.passwordMismatch"))
    const request = resetPasswordRequestSchema.safeParse({
      email: sentTo,
      code,
      newPassword: password,
    })
    if (!request.success) return setNotice(t("auth.verifyFailed"))
    try {
      await resetPassword(request.data).unwrap()
      router.replace(`/login?reset=done&email=${encodeURIComponent(sentTo)}`)
    } catch (error: unknown) {
      setNotice(
        statusOf(error) === 400
          ? t("auth.reset.codeInvalid")
          : getApiErrorMessage(error, t("auth.reset.failed"))
      )
    }
  }

  const back = (
    <Link
      className="mb-7 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
      href="/login"
    >
      <ArrowLeft aria-hidden="true" className="size-3.5" />
      {t("auth.signIn")}
    </Link>
  )
  const noticeLine = notice ? (
    <p
      className="border-l-2 border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-5 text-warning-foreground"
      role="status"
    >
      {notice}
    </p>
  ) : null

  if (!sentTo) {
    return (
      <div>
        {back}
        <div className="mb-7">
          <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
            <KeyRound aria-hidden="true" className="size-5" />
          </span>
          <h1 className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-foreground">
            {t("auth.reset.title")}
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {t("auth.reset.description")}
          </p>
        </div>
        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault()
            void sendCode(email)
          }}
        >
          <div className="space-y-1.5">
            <Label htmlFor="reset-email">{t("auth.email")}</Label>
            <Input
              autoComplete="email"
              autoFocus
              className="h-11"
              id="reset-email"
              inputMode="email"
              maxLength={150}
              onChange={(event) => setTypedEmail(event.target.value)}
              placeholder={t("auth.emailPlaceholder")}
              required
              type="email"
              value={email}
            />
          </div>
          {noticeLine}
          <Button
            className="h-11 w-full justify-between px-4"
            disabled={requestState.isLoading || !email.trim()}
            type="submit"
          >
            {requestState.isLoading
              ? t("auth.resending")
              : t("auth.reset.sendCode")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </form>
      </div>
    )
  }

  return (
    <div>
      {back}
      <div className="mb-7">
        <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
          <MailCheck aria-hidden="true" className="size-5" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-foreground">
          {t("auth.reset.newPasswordTitle")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t("auth.reset.codeSentTo")}{" "}
          <span className="font-medium text-foreground">{sentTo}</span>
        </p>
      </div>
      <form className="space-y-5" onSubmit={submitReset}>
        <div className="space-y-1.5">
          <Label htmlFor="reset-code">{t("auth.codeLabel")}</Label>
          <Input
            autoComplete="one-time-code"
            autoFocus
            className="h-11 tracking-[0.3em]"
            id="reset-code"
            inputMode="numeric"
            maxLength={6}
            minLength={6}
            onChange={(event) =>
              setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
            }
            required
            value={code}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reset-password">{t("auth.reset.newPassword")}</Label>
          <div className="relative">
            <Input
              autoComplete="new-password"
              className="h-11 pr-11"
              id="reset-password"
              minLength={minPasswordLength}
              onChange={(event) => setPassword(event.target.value)}
              required
              type={showPassword ? "text" : "password"}
              value={password}
            />
            <Button
              aria-label={t(
                showPassword ? "auth.hidePassword" : "auth.showPassword"
              )}
              className="absolute top-1/2 right-1.5 -translate-y-1/2"
              onClick={() => setShowPassword((current) => !current)}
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
          <p className="text-xs text-muted-foreground">
            {fillMessage(t("auth.reset.passwordHint"), {
              count: minPasswordLength,
            })}
          </p>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reset-confirm">
            {t("auth.reset.confirmPassword")}
          </Label>
          <Input
            autoComplete="new-password"
            className="h-11"
            id="reset-confirm"
            onChange={(event) => setConfirm(event.target.value)}
            required
            type={showPassword ? "text" : "password"}
            value={confirm}
          />
        </div>
        {noticeLine}
        <Button
          className="h-11 w-full justify-between px-4"
          disabled={
            resetState.isLoading || code.length !== 6 || !password || !confirm
          }
          type="submit"
        >
          {resetState.isLoading ? t("auth.reset.saving") : t("auth.reset.save")}
          <KeyRound aria-hidden="true" className="size-4" />
        </Button>
      </form>
      <div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <Button
          className="h-auto p-0 text-xs"
          onClick={() => {
            setSentTo("")
            setCode("")
            setNotice("")
          }}
          type="button"
          variant="link"
        >
          {t("auth.reset.changeEmail")}
        </Button>
        <span className="flex items-center gap-2">
          {cooldownSeconds > 0
            ? fillMessage(t("auth.resendCountdown"), {
                seconds: cooldownSeconds,
              })
            : null}
          <Button
            className="h-auto p-0 text-xs text-primary"
            disabled={cooldownSeconds > 0 || requestState.isLoading}
            onClick={() => {
              void sendCode(sentTo)
            }}
            type="button"
            variant="link"
          >
            {requestState.isLoading ? t("auth.resending") : t("auth.resend")}
          </Button>
        </span>
      </div>
    </div>
  )
}
