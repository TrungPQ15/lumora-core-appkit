"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Copy, Link2Off, MessageCircle, ShieldCheck } from "lucide-react"
import {
  Button,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useDescribeMessengerConnectQuery,
  useStartMessengerConnectMutation,
} from "@trungpq15/lumora-core-web/features/channels/api/channelsApi"
import { connectTokenStorageKey } from "@trungpq15/lumora-core-web/features/channels/model/channelContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  fillMessage,
  formatDateTime,
} from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** The card every public connect page is drawn in: narrow, centred, readable on a phone. */
export function ConnectCard({
  icon,
  children,
}: Readonly<{ icon: ReactNode; children: ReactNode }>) {
  return (
    <div className="grid min-h-svh place-items-center bg-muted/30 px-4 py-10 text-foreground">
      <main className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <span className="mb-5 grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </span>
        {children}
      </main>
    </div>
  )
}

/**
 * The page behind a Messenger connect link (2026-12-10), opened by the Page's owner without a Lumora account. Opening
 * it changes nothing: it shows who asks and what Lumora gets, then sends the person to Facebook. The link's token
 * waits in this tab's session storage for the way back.
 */
export function MessengerConnectPage() {
  const { t, locale } = useLocale()
  const token = useSearchParams().get("token") ?? ""
  const described = useDescribeMessengerConnectQuery(token, { skip: !token })
  const [start, startState] = useStartMessengerConnectMutation()

  async function continueWithFacebook() {
    try {
      sessionStorage.setItem(connectTokenStorageKey, token)
    } catch {
      // Private mode without storage: the callback page then asks to open the link again.
    }
    try {
      window.location.assign(await start(token).unwrap())
    } catch {
      // Shown from startState.error below.
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      notify.success(t("connectMessenger.linkCopied"))
    } catch {
      notify.error(t("channels.link.copyFailed"))
    }
  }

  if (!token || described.isError) {
    return (
      <ConnectCard icon={<Link2Off aria-hidden="true" className="size-5" />}>
        <h1 className="text-xl font-semibold tracking-tight">
          {t("connectMessenger.invalidTitle")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {token
            ? getApiErrorMessage(described.error, t("connectMessenger.invalid"))
            : t("connectMessenger.invalid")}
        </p>
        {token ? (
          <Button
            className="mt-6"
            onClick={() => void described.refetch()}
            type="button"
            variant="outline"
          >
            {t("connectMessenger.retry")}
          </Button>
        ) : null}
      </ConnectCard>
    )
  }

  const info = described.data
  return (
    <ConnectCard icon={<MessageCircle aria-hidden="true" className="size-5" />}>
      {!info ? (
        <div aria-busy="true" className="space-y-3" role="status">
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-10 w-48" />
        </div>
      ) : (
        <>
          <h1 className="text-xl font-semibold tracking-tight text-balance">
            {t("connectMessenger.title")}
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {info.reconnectPageName
              ? fillMessage(t("connectMessenger.reconnectIntro"), {
                  workspace: info.workspaceName,
                  agent: info.agentName,
                  page: info.reconnectPageName,
                })
              : fillMessage(t("connectMessenger.intro"), {
                  workspace: info.workspaceName,
                  agent: info.agentName,
                })}
          </p>

          <section
            aria-labelledby="connect-privacy-title"
            className="mt-5 rounded-lg border border-border/70 bg-muted/30 p-4"
          >
            <h2
              className="flex items-center gap-2 text-sm font-medium text-foreground"
              id="connect-privacy-title"
            >
              <ShieldCheck aria-hidden="true" className="size-4 text-primary" />
              {t("connectMessenger.privacyTitle")}
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
              <li>{t("connectMessenger.privacy1")}</li>
              <li>{t("connectMessenger.privacy2")}</li>
              <li>{t("connectMessenger.privacy3")}</li>
            </ul>
            <Link
              className="mt-2 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
              href="/privacy"
              target="_blank"
            >
              {t("connectMessenger.privacyLink")}
            </Link>
          </section>

          {startState.isError ? (
            <p className="mt-4 text-sm text-destructive" role="alert">
              {getApiErrorMessage(
                startState.error,
                t("connectMessenger.failed")
              )}
            </p>
          ) : null}

          <Button
            className="mt-6 w-full sm:w-auto"
            disabled={startState.isLoading || startState.isSuccess}
            loading={startState.isLoading || startState.isSuccess}
            onClick={() => void continueWithFacebook()}
            size="lg"
            type="button"
          >
            {startState.isLoading || startState.isSuccess
              ? t("connectMessenger.starting")
              : t("connectMessenger.continue")}
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            {fillMessage(t("connectMessenger.expires"), {
              time: formatDateTime(info.expiresAt, locale),
            })}
          </p>

          {/* Some in-app browsers block Facebook's sign-in; the person can carry the link to a full browser. */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/70 pt-4">
            <p className="min-w-0 flex-1 text-xs leading-5 text-muted-foreground">
              {t("connectMessenger.inAppHint")}
            </p>
            <Button
              onClick={() => void copyLink()}
              size="sm"
              type="button"
              variant="outline"
            >
              <Copy aria-hidden="true" />
              {t("connectMessenger.copyLink")}
            </Button>
          </div>
        </>
      )}
    </ConnectCard>
  )
}
