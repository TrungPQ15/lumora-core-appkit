"use client"

import { useEffect, useEffectEvent, useState } from "react"
import { useRouter } from "next/navigation"
import {
  useExchangeExternalTicketMutation,
  useExternalProvidersQuery,
} from "@trungpq15/lumora-core-web/features/auth/api/externalAuthApi"
import type {
  ExternalProvider,
  ProfileResponse,
} from "@trungpq15/lumora-core-web/features/auth/model/authContracts"
import {
  startExternalSignIn,
  takeExternalCallback,
} from "@trungpq15/lumora-core-web/features/auth/model/externalSignIn"
import {
  externalApiErrorKey,
  externalCallbackErrorKey,
} from "@trungpq15/lumora-core-web/features/auth/model/externalSignInMessages"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type UseExternalSignInOptions = Readonly<{
  invitationToken?: string
  onSignedIn: (session: ProfileResponse) => void
  onTwoFactor: (twoFactorToken: string) => void
  onNotice: (message: string) => void
}>

/** True on the first client render when the API has just redirected back with a ticket or an error. */
export function hasExternalCallback(): boolean {
  return (
    typeof window !== "undefined" &&
    /(^#|&)(ticket|externalError)=/.test(window.location.hash)
  )
}

/**
 * Google, Facebook and Microsoft sign-in for a sign-in page: lists the enabled providers,
 * starts the flow and, when the API redirects back to this page, exchanges the ticket.
 */
export function useExternalSignIn({
  invitationToken,
  onSignedIn,
  onTwoFactor,
  onNotice,
}: UseExternalSignInOptions) {
  const router = useRouter()
  const { t } = useLocale()
  const providers = useExternalProvidersQuery()
  const [exchange, exchangeState] = useExchangeExternalTicketMutation()
  const [isRedirecting, setIsRedirecting] = useState(false)

  const handleCallback = useEffectEvent(async () => {
    const callback = takeExternalCallback("signin")
    if (!callback) return
    if (callback.kind === "error") {
      onNotice(t(externalCallbackErrorKey(callback.error)))
      return
    }

    try {
      const response = await exchange({
        ticket: callback.ticket,
        codeVerifier: callback.pending.codeVerifier,
        invitationToken,
      }).unwrap()
      if ("requiresTwoFactor" in response) onTwoFactor(response.twoFactorToken)
      else if ("requiresEmailVerification" in response)
        router.push(
          `/verify-email?email=${encodeURIComponent(response.email)}&sentAt=${Date.now()}`
        )
      else onSignedIn(response)
    } catch (error: unknown) {
      const key = externalApiErrorKey(error)
      onNotice(
        key ? t(key) : getApiErrorMessage(error, t("auth.external.failed"))
      )
    }
  })

  // Runs once per page load; the fragment is cleared, so a re-run finds nothing to do.
  useEffect(() => {
    void handleCallback()
  }, [])

  async function chooseProvider(
    provider: ExternalProvider,
    returnPath?: string
  ) {
    setIsRedirecting(true)
    try {
      await startExternalSignIn(
        provider,
        "signin",
        returnPath ?? `${window.location.pathname}${window.location.search}`
      )
    } catch {
      setIsRedirecting(false)
      onNotice(t("auth.external.failed"))
    }
  }

  return {
    providers: providers.data ?? [],
    isBusy: isRedirecting || exchangeState.isLoading,
    isExchanging: exchangeState.isLoading,
    chooseProvider,
  }
}
