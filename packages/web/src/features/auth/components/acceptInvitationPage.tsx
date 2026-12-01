"use client"

import { useState, useSyncExternalStore, type SubmitEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Button,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import { useSelectTenantContextMutation } from "@trungpq15/lumora-core-web/features/tenantManagement"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  useAcceptInvitationMutation,
  useCurrentProfileQuery,
  useInspectInvitationQuery,
  useLogoutMutation,
} from "../api/authApi"
import { acceptInvitationRequestSchema } from "../model/authContracts"
import { LegalConsent } from "@trungpq15/lumora-core-web/features/legal/components/legalConsent"
import {
  endAuthSession,
  startAuthSession,
  useAuthSession,
} from "../model/authSession"
import { LoginPage } from "./loginPage"

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback)
  return () => window.removeEventListener("hashchange", callback)
}
function readToken() {
  return new URLSearchParams(window.location.hash.slice(1)).get("token") ?? ""
}

export function AcceptInvitationPage() {
  const token = useSyncExternalStore(subscribeToHash, readToken, () => "")
  const { t } = useLocale()
  const router = useRouter()
  const liveSession = useAuthSession()
  const [forceLogin, setForceLogin] = useState(false)
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [password, setPassword] = useState("")
  const [agreed, setAgreed] = useState(false)
  const [confirmPassword, setConfirmPassword] = useState("")
  const [notice, setNotice] = useState("")
  const [acceptedTenantId, setAcceptedTenantId] = useState<string | null>(null)
  const validToken = /^[A-Fa-f0-9]{64}$/.test(token)
  const invitation = useInspectInvitationQuery(
    { token },
    { skip: !validToken || Boolean(acceptedTenantId) }
  )
  const profile = useCurrentProfileQuery(undefined, {
    skip: !invitation.data || Boolean(liveSession) || forceLogin,
  })
  const session = liveSession ?? (forceLogin ? null : profile.data)
  const [accept, acceptance] = useAcceptInvitationMutation()
  const [logout, logoutState] = useLogoutMutation()
  const [selectTenant, selection] = useSelectTenantContextMutation()

  async function signOut() {
    setNotice("")
    try {
      await logout().unwrap()
      endAuthSession()
      setForceLogin(true)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("invitation.failed")))
    }
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!invitation.data) return
    if (!invitation.data.requiresSignIn && password !== confirmPassword) {
      setNotice(t("auth.passwordMismatch"))
      return
    }
    if (!invitation.data.requiresSignIn && !agreed) {
      setNotice(t("legal.mustAgree"))
      return
    }
    const request = acceptInvitationRequestSchema.safeParse(
      invitation.data.requiresSignIn
        ? { token }
        : {
            token,
            firstName: firstName.trim() || null,
            lastName: lastName.trim() || null,
            password,
            acceptLegal: true,
          }
    )
    if (!request.success) {
      setNotice(t("auth.passwordLength"))
      return
    }
    setNotice("")
    try {
      const result = await accept(request.data).unwrap()
      setPassword("")
      setConfirmPassword("")
      setAcceptedTenantId(result.tenantId)
      window.history.replaceState(null, "", window.location.pathname)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("invitation.failed")))
    }
  }

  async function enterWorkspace() {
    if (!acceptedTenantId) return
    setNotice("")
    try {
      const result = await selectTenant({ tenantId: acceptedTenantId }).unwrap()
      startAuthSession(result)
      router.replace("/dashboard")
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("invitation.failed")))
    }
  }

  if (acceptedTenantId) {
    return (
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">{t("invitation.accepted")}</h1>
        <p className="text-sm text-muted-foreground" role="status">
          {t("invitation.acceptedDescription")}
        </p>
        {notice ? (
          <p className="text-sm text-destructive" role="alert">
            {notice}
          </p>
        ) : null}
        {session ? (
          <Button
            disabled={selection.isLoading}
            onClick={() => void enterWorkspace()}
            type="button"
          >
            {t("invitation.enter")}
          </Button>
        ) : (
          <Link className="font-medium text-primary underline" href="/login">
            {t("auth.signIn")}
          </Link>
        )}
      </section>
    )
  }
  if (!validToken || invitation.isError) {
    return (
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">{t("invitation.title")}</h1>
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(
            invitation.error,
            t(validToken ? "invitation.failed" : "invitation.invalid")
          )}
        </p>
        {validToken ? (
          <Button
            onClick={() => void invitation.refetch()}
            type="button"
            variant="outline"
          >
            {t("users.retry")}
          </Button>
        ) : null}
      </section>
    )
  }
  if (!invitation.data || profile.isLoading)
    return <p role="status">{t("users.loading")}</p>
  if (
    profile.isError &&
    !forceLogin &&
    !liveSession &&
    !("status" in profile.error && profile.error.status === 401)
  ) {
    return (
      <section className="space-y-4">
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(profile.error, t("invitation.failed"))}
        </p>
        <Button
          onClick={() => void profile.refetch()}
          type="button"
          variant="outline"
        >
          {t("users.retry")}
        </Button>
      </section>
    )
  }

  const details = invitation.data
  const wrongAccount =
    session &&
    (!details.requiresSignIn ||
      session.email.toLowerCase() !== details.email.toLowerCase())
  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold">{t("invitation.title")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {details.tenantName} · {details.email}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            details.requiresSignIn
              ? "invitation.existing"
              : "invitation.newAccount"
          )}
        </p>
      </div>
      {notice ? (
        <p className="text-sm text-destructive" role="alert">
          {notice}
        </p>
      ) : null}
      {wrongAccount ? (
        <div className="space-y-3">
          <p className="text-sm" role="alert">
            {t("invitation.wrongAccount")}
          </p>
          <Button
            disabled={logoutState.isLoading}
            onClick={() => void signOut()}
            type="button"
          >
            {t("invitation.switchAccount")}
          </Button>
        </div>
      ) : details.requiresSignIn && !session ? (
        <LoginPage
          invitedEmail={details.email}
          invitationToken={token}
          onSignedIn={() => setNotice("")}
        />
      ) : (
        <form className="space-y-4" onSubmit={submit}>
          {!details.requiresSignIn ? (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="invitation-first-name">
                    {t("auth.firstName")}
                  </Label>
                  <Input
                    autoComplete="given-name"
                    id="invitation-first-name"
                    maxLength={250}
                    onChange={(event) => setFirstName(event.target.value)}
                    value={firstName}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="invitation-last-name">
                    {t("auth.lastName")}
                  </Label>
                  <Input
                    autoComplete="family-name"
                    id="invitation-last-name"
                    maxLength={250}
                    onChange={(event) => setLastName(event.target.value)}
                    value={lastName}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="invitation-password">
                  {t("auth.password")}
                </Label>
                <Input
                  autoComplete="new-password"
                  id="invitation-password"
                  maxLength={256}
                  minLength={8}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  type="password"
                  value={password}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="invitation-confirm">
                  {t("auth.confirmPassword")}
                </Label>
                <Input
                  autoComplete="new-password"
                  id="invitation-confirm"
                  maxLength={256}
                  minLength={8}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                  type="password"
                  value={confirmPassword}
                />
              </div>
              <LegalConsent
                checked={agreed}
                id="invitation-agree"
                onCheckedChange={(value) => {
                  setAgreed(value)
                  setNotice("")
                }}
              />
            </>
          ) : null}
          <Button
            className="w-full"
            disabled={acceptance.isLoading}
            type="submit"
          >
            {t(
              acceptance.isLoading ? "invitation.saving" : "invitation.accept"
            )}
          </Button>
        </form>
      )}
    </section>
  )
}
