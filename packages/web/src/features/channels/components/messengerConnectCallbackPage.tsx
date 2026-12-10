"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import {
  CheckCircle2,
  CircleSlash,
  Link2Off,
  MessageCircle,
  Search,
} from "lucide-react"
import {
  Button,
  Input,
  RadioGroup,
  RadioGroupItem,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useCompleteMessengerConnectMutation,
  useSelectMessengerPageMutation,
} from "@trungpq15/lumora-core-web/features/channels/api/channelsApi"
import { ConnectCard } from "@trungpq15/lumora-core-web/features/channels/components/messengerConnectPage"
import {
  connectTokenStorageKey,
  type ConnectPages,
  type ConnectResult,
} from "@trungpq15/lumora-core-web/features/channels/model/channelContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

type Phase =
  | Readonly<{ kind: "loading" }>
  | Readonly<{ kind: "cancelled"; token: string | null }>
  | Readonly<{ kind: "missingLink" }>
  | Readonly<{ kind: "failed"; message: string; token: string | null }>
  | Readonly<{ kind: "choose"; token: string; pages: ConnectPages }>
  | Readonly<{ kind: "done"; result: ConnectResult }>

function readToken(): string | null {
  try {
    return sessionStorage.getItem(connectTokenStorageKey)
  } catch {
    return null
  }
}

function forgetToken() {
  try {
    sessionStorage.removeItem(connectTokenStorageKey)
  } catch {
    // Nothing kept.
  }
}

/**
 * Where Facebook sends the person back (2026-12-10). The code and state are read once and removed from the address,
 * the sign-in is finished once (also under React's doubled effects), then the person picks one Page and confirms.
 */
export function MessengerConnectCallbackPage() {
  const { t } = useLocale()
  const [complete] = useCompleteMessengerConnectMutation()
  const [phase, setPhase] = useState<Phase>({ kind: "loading" })
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true
    const params = new URLSearchParams(window.location.search)
    const code = params.get("code")
    const state = params.get("state")
    const error = params.get("error")
    // The code is single-use and must not stay in the history or be shared by a copied address.
    window.history.replaceState(null, "", window.location.pathname)
    const token = readToken()

    async function finish(): Promise<Phase> {
      if (
        error === "access_denied" ||
        params.get("error_reason") === "user_denied"
      )
        return { kind: "cancelled", token }
      if (!token) return { kind: "missingLink" }
      if (error || !code || !state)
        return {
          kind: "failed",
          message: t("errors.code.CHANNEL_FACEBOOK_FAILED"),
          token,
        }
      try {
        const pages = await complete({ token, code, state }).unwrap()
        return { kind: "choose", token, pages }
      } catch (failure: unknown) {
        return {
          kind: "failed",
          message: getApiErrorMessage(failure, t("connectMessenger.failed")),
          token,
        }
      }
    }
    void finish().then(setPhase)
  }, [complete, t])

  switch (phase.kind) {
    case "loading":
      return (
        <ConnectCard
          icon={<MessageCircle aria-hidden="true" className="size-5" />}
        >
          <div aria-busy="true" className="space-y-3" role="status">
            <p className="text-sm text-muted-foreground">
              {t("connectMessenger.loadingPages")}
            </p>
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </ConnectCard>
      )
    case "cancelled":
      return (
        <ConnectCard
          icon={<CircleSlash aria-hidden="true" className="size-5" />}
        >
          <h1 className="text-xl font-semibold tracking-tight">
            {t("connectMessenger.cancelledTitle")}
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {t("connectMessenger.cancelled")}
          </p>
          <StartAgain label={t("connectMessenger.retry")} token={phase.token} />
        </ConnectCard>
      )
    case "missingLink":
      return (
        <ConnectCard icon={<Link2Off aria-hidden="true" className="size-5" />}>
          <h1 className="text-xl font-semibold tracking-tight">
            {t("connectMessenger.missingLinkTitle")}
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {t("connectMessenger.missingLink")}
          </p>
        </ConnectCard>
      )
    case "failed":
      return (
        <ConnectCard icon={<Link2Off aria-hidden="true" className="size-5" />}>
          <h1 className="text-xl font-semibold tracking-tight">
            {t("connectMessenger.invalidTitle")}
          </h1>
          <p
            className="mt-2 text-sm leading-6 text-muted-foreground"
            role="alert"
          >
            {phase.message}
          </p>
          <StartAgain
            label={t("connectMessenger.startAgain")}
            token={phase.token}
          />
        </ConnectCard>
      )
    case "done":
      return (
        <ConnectCard
          icon={<CheckCircle2 aria-hidden="true" className="size-5" />}
        >
          <h1 className="text-xl font-semibold tracking-tight">
            {t("connectMessenger.doneTitle")}
          </h1>
          <p
            className="mt-2 text-sm leading-6 text-muted-foreground"
            role="status"
          >
            {fillMessage(
              t(
                phase.result.reconnected
                  ? "connectMessenger.reconnectedDone"
                  : "connectMessenger.done"
              ),
              { page: phase.result.pageName, agent: phase.result.agentName }
            )}
          </p>
        </ConnectCard>
      )
    case "choose":
      return (
        <PagePicker
          onDone={(result) => {
            forgetToken()
            setPhase({ kind: "done", result })
          }}
          pages={phase.pages}
          token={phase.token}
        />
      )
  }
}

/** Back to the link's first page, which starts the Facebook sign-in again. */
function StartAgain({
  token,
  label,
}: Readonly<{ token: string | null; label: string }>) {
  if (!token) return null
  return (
    <Button
      className="mt-6"
      nativeButton={false}
      render={
        <Link href={`/connect/messenger?token=${encodeURIComponent(token)}`} />
      }
      variant="outline"
    >
      {label}
    </Button>
  )
}

function PagePicker({
  token,
  pages,
  onDone,
}: Readonly<{
  token: string
  pages: ConnectPages
  onDone: (result: ConnectResult) => void
}>) {
  const { t, locale } = useLocale()
  const [select, selectState] = useSelectMessengerPageMutation()
  const [search, setSearch] = useState("")
  const [chosen, setChosen] = useState<string | null>(
    () => pages.pages.filter((page) => page.available).at(0)?.id ?? null
  )
  const shown = useMemo(() => {
    const term = search.trim().toLocaleLowerCase(locale)
    return term
      ? pages.pages.filter((page) =>
          page.name.toLocaleLowerCase(locale).includes(term)
        )
      : pages.pages
  }, [locale, pages.pages, search])

  async function connect() {
    if (!chosen) return
    try {
      onDone(
        await select({
          token,
          selection: pages.selection,
          pageId: chosen,
        }).unwrap()
      )
    } catch {
      // Shown from selectState.error below.
    }
  }

  return (
    <ConnectCard icon={<MessageCircle aria-hidden="true" className="size-5" />}>
      <h1 className="text-xl font-semibold tracking-tight">
        {t("connectMessenger.chooseTitle")}
      </h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {t("connectMessenger.chooseIntro")}
      </p>
      <form
        className="mt-5 space-y-3"
        onSubmit={(event) => {
          event.preventDefault()
          void connect()
        }}
      >
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={t("connectMessenger.search")}
            className="pl-9"
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("connectMessenger.search")}
            type="search"
            value={search}
          />
        </div>
        {pages.truncated ? (
          <p className="text-xs text-muted-foreground">
            {fillMessage(t("connectMessenger.truncated"), {
              count: String(pages.pages.length),
            })}
          </p>
        ) : null}
        {shown.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            {t("connectMessenger.noMatch")}
          </p>
        ) : (
          <RadioGroup
            aria-label={t("connectMessenger.pagesLabel")}
            className="max-h-[min(24rem,55svh)] gap-0 divide-y divide-border/70 overflow-y-auto rounded-lg border border-border/70"
            onValueChange={(value) => setChosen(String(value))}
            value={chosen ?? ""}
          >
            {shown.map((page) => (
              <label
                className={
                  page.available
                    ? "flex cursor-pointer items-start gap-3 px-3.5 py-3 transition-colors hover:bg-muted/50 has-data-checked:bg-primary/5"
                    : "flex cursor-not-allowed items-start gap-3 px-3.5 py-3 opacity-60"
                }
                key={page.id}
              >
                <RadioGroupItem
                  className="mt-0.5"
                  disabled={!page.available}
                  value={page.id}
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium break-words text-foreground">
                    {page.name}
                  </span>
                  {!page.available ? (
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {page.reasonCode
                        ? t(`connectMessenger.reason.${page.reasonCode}`)
                        : t("errors.code.CHANNEL_PAGE_NOT_ALLOWED")}
                    </span>
                  ) : null}
                </span>
              </label>
            ))}
          </RadioGroup>
        )}
        {selectState.isError ? (
          <p className="text-sm text-destructive" role="alert">
            {getApiErrorMessage(
              selectState.error,
              t("connectMessenger.failed")
            )}
          </p>
        ) : null}
        <Button
          className="w-full sm:w-auto"
          disabled={!chosen || selectState.isLoading}
          loading={selectState.isLoading}
          size="lg"
          type="submit"
        >
          {t("connectMessenger.connect")}
        </Button>
      </form>
    </ConnectCard>
  )
}
