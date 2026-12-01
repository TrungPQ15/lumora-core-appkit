"use client"

import { useEffect, useEffectEvent, useState } from "react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useExternalProvidersQuery,
  useLinkExternalLoginMutation,
  useLinkedLoginsQuery,
  useUnlinkExternalLoginMutation,
} from "@trungpq15/lumora-core-web/features/auth/api/externalAuthApi"
import {
  ExternalProviderMark,
  externalProviderLabelKeys,
} from "@trungpq15/lumora-core-web/features/auth/components/externalProviderMark"
import {
  externalProviderSchema,
  type ExternalProvider,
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
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

const returnPath = "/settings?section=security"

/** Settings → Security: the Google, Facebook and Microsoft accounts that can sign in to this user. */
export function LinkedAccountsPanel({
  canManage,
}: Readonly<{ canManage: boolean }>) {
  const { t, locale } = useLocale()
  const providers = useExternalProvidersQuery()
  const linked = useLinkedLoginsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  })
  const [link, linkState] = useLinkExternalLoginMutation()
  const [unlink, unlinkState] = useUnlinkExternalLoginMutation()
  const [isRedirecting, setIsRedirecting] = useState(false)
  const [unlinkTarget, setUnlinkTarget] = useState<ExternalProvider | null>(
    null
  )
  const [notice, setNotice] = useState("")
  const busy = isRedirecting || linkState.isLoading || unlinkState.isLoading

  function errorMessage(error: unknown, fallback: string) {
    const key = externalApiErrorKey(error)
    return key ? t(key) : getApiErrorMessage(error, fallback)
  }

  const handleCallback = useEffectEvent(async () => {
    const callback = takeExternalCallback("link")
    if (!callback) return
    // The outcome of a link started earlier is a flash message, not panel state.
    if (callback.kind === "error") {
      notify.error(t(externalCallbackErrorKey(callback.error)))
      return
    }
    try {
      await link({
        ticket: callback.ticket,
        codeVerifier: callback.pending.codeVerifier,
      }).unwrap()
      notify.success(
        t("linkedAccounts.linked").replace(
          "{provider}",
          t(externalProviderLabelKeys[callback.pending.provider])
        )
      )
    } catch (error: unknown) {
      notify.error(errorMessage(error, t("linkedAccounts.actionFailed")))
    }
  })

  // The API sends the person back here with a ticket after they approve the link.
  useEffect(() => {
    void handleCallback()
  }, [])

  async function startLink(provider: ExternalProvider) {
    setNotice("")
    setIsRedirecting(true)
    try {
      await startExternalSignIn(provider, "link", returnPath)
    } catch {
      setIsRedirecting(false)
      setNotice(t("linkedAccounts.actionFailed"))
    }
  }

  async function confirmUnlink() {
    if (!unlinkTarget) return
    setNotice("")
    try {
      await unlink(unlinkTarget).unwrap()
      notify.success(
        t("linkedAccounts.unlinked").replace(
          "{provider}",
          t(externalProviderLabelKeys[unlinkTarget])
        )
      )
      setUnlinkTarget(null)
    } catch (error: unknown) {
      setNotice(errorMessage(error, t("linkedAccounts.actionFailed")))
    }
  }

  const logins = linked.data?.logins ?? []
  const linkedProviders = logins
    .map((login) => externalProviderSchema.safeParse(login.provider))
    .flatMap((parsed) => (parsed.success ? [parsed.data] : []))
  // Enabled providers first, then any linked one that has since been turned off (it can still be removed).
  const rows = [...new Set([...(providers.data ?? []), ...linkedProviders])]
  if (!rows.length && !linked.isLoading && !linked.isError) return null

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <header className="border-b border-border/70 px-4 py-3 sm:px-5">
        <h2 className="text-sm font-semibold">{t("linkedAccounts.title")}</h2>
        <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
          {t("linkedAccounts.description")}
        </p>
      </header>
      {linked.isLoading ? (
        <p
          className="px-4 py-4 text-sm text-muted-foreground sm:px-5"
          role="status"
        >
          {t("common.loading")}
        </p>
      ) : linked.isError ? (
        <div
          className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-5"
          role="alert"
        >
          <p className="text-sm text-destructive">
            {getApiErrorMessage(linked.error, t("linkedAccounts.loadFailed"))}
          </p>
          <Button
            onClick={() => void linked.refetch()}
            size="sm"
            variant="outline"
          >
            {t("devices.retry")}
          </Button>
        </div>
      ) : (
        <ul className="divide-y divide-border/70">
          {rows.map((provider) => {
            const login = logins.find((item) => item.provider === provider)
            const name = t(externalProviderLabelKeys[provider])
            return (
              <li
                className="flex items-center gap-3 px-4 py-3 sm:px-5"
                key={provider}
              >
                <ExternalProviderMark provider={provider} />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                    <span>{name}</span>
                    {login ? (
                      <Badge variant="info">
                        {t("linkedAccounts.connected")}
                      </Badge>
                    ) : null}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {login
                      ? `${login.email ?? t("linkedAccounts.noEmail")} · ${t("linkedAccounts.linkedOn")} ${new Date(login.linkedAt).toLocaleDateString(locale)}`
                      : t("linkedAccounts.notConnected")}
                  </p>
                </div>
                {canManage ? (
                  login ? (
                    <Button
                      aria-label={`${t("linkedAccounts.unlink")} ${name}`}
                      className="shrink-0"
                      disabled={busy}
                      onClick={() => {
                        setNotice("")
                        setUnlinkTarget(provider)
                      }}
                      size="sm"
                      variant="ghost"
                    >
                      {t("linkedAccounts.unlink")}
                    </Button>
                  ) : providers.data?.includes(provider) ? (
                    <Button
                      aria-label={`${t("linkedAccounts.link")} ${name}`}
                      className="shrink-0"
                      disabled={busy}
                      onClick={() => void startLink(provider)}
                      size="sm"
                      variant="outline"
                    >
                      {t("linkedAccounts.link")}
                    </Button>
                  ) : null
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
      {linked.data && !linked.data.hasPassword ? (
        <p className="border-t border-border/70 px-4 py-3 text-xs leading-5 text-muted-foreground sm:px-5">
          {t("linkedAccounts.noPassword")}
        </p>
      ) : null}
      {notice && !unlinkTarget ? (
        <p
          className="border-t border-border/70 px-4 py-3 text-sm text-destructive sm:px-5"
          role="alert"
        >
          {notice}
        </p>
      ) : null}
      <Dialog
        open={Boolean(unlinkTarget)}
        onOpenChange={(open) => {
          if (!open && !busy) setUnlinkTarget(null)
        }}
      >
        <DialogContent className="sm:max-w-md" showCloseButton={!busy}>
          <DialogHeader>
            <DialogTitle>
              {t("linkedAccounts.unlinkTitle").replace(
                "{provider}",
                unlinkTarget ? t(externalProviderLabelKeys[unlinkTarget]) : ""
              )}
            </DialogTitle>
            <DialogDescription>
              {t("linkedAccounts.unlinkDescription")}
            </DialogDescription>
          </DialogHeader>
          {notice ? (
            <p className="text-sm text-destructive" role="alert">
              {notice}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={busy}
              onClick={() => setUnlinkTarget(null)}
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={busy}
              onClick={() => void confirmUnlink()}
              variant="destructive"
            >
              {t("linkedAccounts.unlink")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
