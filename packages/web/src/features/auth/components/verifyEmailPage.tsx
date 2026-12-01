"use client"

import { useState, useSyncExternalStore, type SubmitEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, MailCheck } from "lucide-react"
import {
  Button,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  startAuthSession,
  useConfirmEmailMutation,
  useRequestEmailVerificationMutation,
} from "@trungpq15/lumora-core-web/features/auth"
import {
  confirmEmailRequestSchema,
  requestEmailVerificationSchema,
} from "@trungpq15/lumora-core-web/features/auth/model/authContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

let clockValue = 0

function subscribeToClock(onChange: () => void) {
  const interval = window.setInterval(() => {
    clockValue = Date.now()
    onChange()
  }, 1000)
  return () => window.clearInterval(interval)
}

function getClientClock(): number {
  if (clockValue === 0) clockValue = Date.now()
  return clockValue
}

function getServerClock(): number {
  return 0
}

function subscribeToLocation() {
  return () => {}
}

function getClientEmail(): string {
  return new URLSearchParams(window.location.search).get("email") ?? ""
}

function getServerEmail(): string {
  return ""
}

function getClientSentAt(): number {
  const value = Number(
    new URLSearchParams(window.location.search).get("sentAt")
  )
  return Number.isFinite(value) ? value : 0
}

function getServerSentAt(): number {
  return 0
}

export function VerifyEmailPage() {
  const router = useRouter()
  const { t } = useLocale()
  const email = useSyncExternalStore(
    subscribeToLocation,
    getClientEmail,
    getServerEmail
  )
  const sentAt = useSyncExternalStore(
    subscribeToLocation,
    getClientSentAt,
    getServerSentAt
  )
  const now = useSyncExternalStore(
    subscribeToClock,
    getClientClock,
    getServerClock
  )
  const [code, setCode] = useState("")
  const [cooldownUntil, setCooldownUntil] = useState(0)
  const [notice, setNotice] = useState("")
  const [confirmEmail, confirmState] = useConfirmEmailMutation()
  const [requestVerification, requestState] =
    useRequestEmailVerificationMutation()
  const cooldownSeconds = Math.max(
    0,
    Math.ceil((Math.max(cooldownUntil, sentAt + 60_000) - now) / 1000)
  )

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice("")
    const request = confirmEmailRequestSchema.safeParse({ email, code })
    if (!request.success) {
      setNotice(t("auth.verifyFailed"))
      return
    }
    try {
      const profile = await confirmEmail(request.data).unwrap()
      startAuthSession(profile)
      router.replace("/dashboard")
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("auth.verifyFailed")))
    }
  }

  async function resendCode() {
    if (cooldownSeconds > 0 || requestState.isLoading) return
    setNotice("")
    const request = requestEmailVerificationSchema.safeParse({ email })
    if (!request.success) {
      setNotice(t("auth.resendFailed"))
      return
    }
    try {
      const response = await requestVerification(request.data).unwrap()
      setCooldownUntil(Date.now() + response.resendAfterSeconds * 1000)
      setNotice(t("auth.codeSent"))
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("auth.resendFailed")))
    }
  }

  if (!email) {
    return (
      <div className="py-8 text-center">
        <MailCheck aria-hidden="true" className="mx-auto size-8 text-primary" />
        <h1 className="mt-4 text-2xl font-semibold text-foreground">
          {t("auth.otp.title")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t("auth.verifyUnavailable")}
        </p>
        <Link
          className="mt-6 inline-flex text-sm font-semibold text-primary hover:underline"
          href="/register"
        >
          {t("auth.createAccount")}
        </Link>
      </div>
    )
  }

  return (
    <div>
      <Link
        className="mb-7 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
        href="/login"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        {t("auth.signIn")}
      </Link>
      <div className="mb-7">
        <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
          <MailCheck aria-hidden="true" className="size-5" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-foreground">
          {t("auth.otp.title")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t("auth.verificationDescription")}{" "}
          <span className="font-medium text-foreground">{email}</span>
        </p>
      </div>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <Label htmlFor="verification-code">{t("auth.codeLabel")}</Label>
          <Input
            autoComplete="one-time-code"
            id="verification-code"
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
        {notice ? (
          <p
            className="border-l-2 border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-5 text-warning-foreground"
            role="status"
          >
            {notice}
          </p>
        ) : null}
        <Button
          className="h-11 w-full justify-between bg-primary px-4 text-primary-foreground hover:bg-primary/90"
          disabled={confirmState.isLoading || code.length !== 6}
          type="submit"
        >
          {confirmState.isLoading ? t("auth.verifying") : t("auth.verify")}
          <MailCheck aria-hidden="true" className="size-4" />
        </Button>
      </form>
      <div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <span>
          {cooldownSeconds > 0
            ? t("auth.resendCountdown").replace(
                "{seconds}",
                String(cooldownSeconds)
              )
            : t("auth.resendAvailable")}
        </span>
        <Button
          className="h-auto p-0 text-xs text-primary"
          disabled={cooldownSeconds > 0 || requestState.isLoading}
          onClick={() => {
            void resendCode()
          }}
          type="button"
          variant="link"
        >
          {requestState.isLoading ? t("auth.resending") : t("auth.resend")}
        </Button>
      </div>
    </div>
  )
}
