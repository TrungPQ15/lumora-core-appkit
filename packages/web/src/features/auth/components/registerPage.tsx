"use client"

import { useState, type SubmitEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, MailCheck } from "lucide-react"
import {
  Button,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import { useSignupMutation } from "@trungpq15/lumora-core-web/features/auth/api/authApi"
import { useExternalProvidersQuery } from "@trungpq15/lumora-core-web/features/auth/api/externalAuthApi"
import { AuthProviders } from "@trungpq15/lumora-core-web/features/auth/components/authProviders"
import type { ExternalProvider } from "@trungpq15/lumora-core-web/features/auth/model/authContracts"
import { startExternalSignIn } from "@trungpq15/lumora-core-web/features/auth/model/externalSignIn"
import { userRequestSchema } from "@trungpq15/lumora-core-web/features/auth/model/authContracts"
import { LegalConsent } from "@trungpq15/lumora-core-web/features/legal/components/legalConsent"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function RegisterPage() {
  const router = useRouter()
  const { t } = useLocale()
  const [signUp, { isLoading }] = useSignupMutation()
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [notice, setNotice] = useState("")
  const [agreed, setAgreed] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)
  const providers = useExternalProvidersQuery()
  const [isRedirecting, setIsRedirecting] = useState(false)

  // The sign-in page finishes the flow: it exchanges the ticket the API sends back.
  async function chooseProvider(provider: ExternalProvider) {
    setNotice("")
    setIsRedirecting(true)
    try {
      await startExternalSignIn(provider, "signin", "/login")
    } catch {
      setIsRedirecting(false)
      setNotice(t("auth.external.failed"))
    }
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (password !== confirmPassword) {
      setNotice(t("auth.passwordMismatch"))
      return
    }
    if (!agreed) {
      setNotice(t("legal.mustAgree"))
      return
    }

    const request = userRequestSchema.safeParse({
      email: email.trim(),
      firstName: firstName.trim() || null,
      lastName: lastName.trim() || null,
      password,
      acceptLegal: true,
    })
    if (!request.success) {
      const hasEmailError = request.error.issues.some(
        (issue) => issue.path[0] === "email"
      )
      const hasPasswordError = request.error.issues.some(
        (issue) => issue.path[0] === "password"
      )
      setNotice(
        hasEmailError
          ? t("auth.invalidEmail")
          : hasPasswordError
            ? t("auth.passwordLength")
            : t("auth.requiredFields")
      )
      return
    }

    setNotice("")
    try {
      await signUp(request.data).unwrap()
      setIsRegistered(true)
      router.push(
        `/verify-email?email=${encodeURIComponent(email.trim())}&sentAt=${Date.now()}`
      )
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("auth.signUpFailed")))
    }
  }

  return (
    <div>
      <Link
        className="mb-7 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
        href="/login"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        {t("auth.backLogin")}
      </Link>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold leading-tight tracking-tight text-foreground">
          {t("auth.register.title")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t("auth.register.description")}
        </p>
      </div>

      {isRegistered ? (
        <section
          className="space-y-4 border border-success/20 bg-success/10 p-4"
          role="status"
        >
          <p className="text-sm font-semibold text-success">
            {t("auth.signupSuccess")}
          </p>
          <p className="text-sm leading-6 text-success">
            {t("auth.signupSuccessDescription")}
          </p>
          <Link
            className="inline-flex text-sm font-semibold text-primary hover:underline"
            href="/login"
          >
            {t("auth.signIn")}
          </Link>
        </section>
      ) : (
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="register-first-name">{t("auth.firstName")}</Label>
              <Input
                autoComplete="given-name"
                className="h-10 bg-card"
                id="register-first-name"
                onChange={(event) => setFirstName(event.target.value)}
                value={firstName}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="register-last-name">{t("auth.lastName")}</Label>
              <Input
                autoComplete="family-name"
                className="h-10 bg-card"
                id="register-last-name"
                onChange={(event) => setLastName(event.target.value)}
                value={lastName}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="register-email">{t("auth.email")}</Label>
            <Input
              autoComplete="email"
              className="h-10 bg-card"
              id="register-email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t("auth.emailPlaceholder")}
              required
              type="email"
              value={email}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="register-password">{t("auth.password")}</Label>
            <Input
              autoComplete="new-password"
              className="h-10 bg-card"
              id="register-password"
              minLength={8}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={t("auth.passwordPlaceholder")}
              required
              type="password"
              value={password}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="register-confirm-password">
              {t("auth.confirmPassword")}
            </Label>
            <Input
              autoComplete="new-password"
              className="h-10 bg-card"
              id="register-confirm-password"
              minLength={8}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              type="password"
              value={confirmPassword}
            />
          </div>
          <LegalConsent
            checked={agreed}
            id="register-agree"
            onCheckedChange={(value) => {
              setAgreed(value)
              setNotice("")
            }}
          />
          {notice ? (
            <p
              className="border-l-2 border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-5 text-warning-foreground"
              role="alert"
            >
              {notice}
            </p>
          ) : null}
          <Button
            className="h-11 w-full justify-between bg-primary px-4 text-primary-foreground hover:bg-primary/90"
            disabled={isLoading}
            type="submit"
          >
            {isLoading ? t("auth.signingUp") : t("auth.createAccount")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </form>
      )}

      {!isRegistered && providers.data?.length ? (
        <>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            {t("auth.or")}
            <span className="h-px flex-1 bg-border" />
          </div>
          <AuthProviders
            disabled={isLoading || isRedirecting}
            onChooseProvider={(provider) => void chooseProvider(provider)}
            providers={providers.data}
          />
        </>
      ) : null}

      <>
        <div className="mt-5 flex items-start gap-2 border-t border-border/70 pt-4 text-xs leading-5 text-muted-foreground">
          <MailCheck
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-primary"
          />
          <span>{t("auth.signupNote")}</span>
        </div>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          {t("auth.hasAccount")}{" "}
          <Link
            className="font-semibold text-primary hover:underline"
            href="/login"
          >
            {t("auth.signIn")}
          </Link>
        </p>
      </>
    </div>
  )
}
