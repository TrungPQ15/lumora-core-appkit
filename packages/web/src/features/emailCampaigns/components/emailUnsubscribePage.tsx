"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle2, MailX, RefreshCw } from "lucide-react"
import {
  Button,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useChangeEmailUnsubscribeMutation,
  useDescribeEmailUnsubscribeQuery,
} from "@trungpq15/lumora-core-web/features/emailCampaigns/api/emailCampaignApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/**
 * The public page behind the unsubscribe link of promotions (EC-D1). Opening it changes nothing (mail scanners open
 * links); the person confirms, and can receive promotions again from the same page.
 */
export function EmailUnsubscribePage() {
  const { t } = useLocale()
  const token = useSearchParams().get("token") ?? ""
  const described = useDescribeEmailUnsubscribeQuery(token, { skip: !token })
  const [change, changeState] = useChangeEmailUnsubscribeMutation()
  const state = changeState.data ?? described.data

  return (
    <div className="grid min-h-svh place-items-center bg-muted/30 px-4 py-10 text-foreground">
      <main className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <span className="mb-5 grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
          {state?.unsubscribed ? (
            <CheckCircle2 aria-hidden="true" className="size-5" />
          ) : (
            <MailX aria-hidden="true" className="size-5" />
          )}
        </span>
        {!token || described.isError ? (
          <>
            <h1 className="text-xl font-semibold tracking-tight">
              {t("emailUnsubscribe.invalidTitle")}
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {token
                ? getApiErrorMessage(
                    described.error,
                    t("emailUnsubscribe.invalid")
                  )
                : t("emailUnsubscribe.invalid")}
            </p>
          </>
        ) : !state ? (
          <div aria-busy="true" className="space-y-3" role="status">
            <Skeleton className="h-7 w-3/4" />
            <Skeleton className="h-16 w-full" />
          </div>
        ) : (
          <>
            <h1 className="text-xl font-semibold tracking-tight">
              {t(
                state.unsubscribed
                  ? "emailUnsubscribe.doneTitle"
                  : "emailUnsubscribe.title"
              ).replace("{workspace}", state.workspaceName)}
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {t(
                state.unsubscribed
                  ? "emailUnsubscribe.doneBody"
                  : "emailUnsubscribe.body"
              )
                .replace("{workspace}", state.workspaceName)
                .replace("{email}", state.email)}
            </p>
            {changeState.isError ? (
              <p className="mt-3 text-sm text-destructive" role="alert">
                {getApiErrorMessage(
                  changeState.error,
                  t("emailUnsubscribe.failed")
                )}
              </p>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-2">
              <Button
                disabled={changeState.isLoading}
                onClick={() =>
                  void change({ token, unsubscribe: !state.unsubscribed })
                }
                type="button"
                variant={state.unsubscribed ? "outline" : "default"}
              >
                {changeState.isLoading ? (
                  <RefreshCw aria-hidden="true" className="animate-spin" />
                ) : null}
                {t(
                  state.unsubscribed
                    ? "emailUnsubscribe.resubscribe"
                    : "emailUnsubscribe.confirm"
                )}
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/" />}
                variant="ghost"
              >
                {t("emailUnsubscribe.home")}
              </Button>
            </div>
            <p className="mt-6 border-t border-border/70 pt-4 text-xs leading-5 text-muted-foreground">
              {t("emailUnsubscribe.note")}
            </p>
          </>
        )}
      </main>
    </div>
  )
}
