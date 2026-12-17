"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Check } from "lucide-react"
import { useHostTenantDisplayName } from "@trungpq15/lumora-core-web/features/tenantManagement/hooks/useTenantDisplayName"
import { DocumentTitle } from "@trungpq15/lumora-core-web/shared/components/documentTitle"
import { LumoraMark } from "@trungpq15/lumora-core-web/shared/components/lumoraMark"
import { LocaleSwitcher } from "@trungpq15/lumora-core-web/shared/components/localeSwitcher"
import { ThemeSwitcher } from "@trungpq15/lumora-core-web/shared/components/themeSwitcher"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

// The tab title of each page this frame wraps, by its route.
const pageTitles: Readonly<Record<string, MessageKey>> = {
  "/login": "auth.pageTitle.login",
  "/register": "auth.pageTitle.register",
  "/forgot-password": "auth.pageTitle.forgotPassword",
  "/verify-email": "auth.pageTitle.verifyEmail",
  "/accept-invitation": "auth.pageTitle.acceptInvitation",
}

const highlights: readonly MessageKey[] = [
  "auth.side.point1",
  "auth.side.point2",
  "auth.side.point3",
]

function BrandMark({ inverted = false }: Readonly<{ inverted?: boolean }>) {
  const { t } = useLocale()
  return (
    <Link
      className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
      href="/login"
    >
      <span
        className={`grid size-9 place-items-center rounded-lg ${inverted ? "bg-primary-foreground/15 text-primary-foreground" : "bg-primary text-primary-foreground"}`}
      >
        <LumoraMark className="size-9" />
      </span>
      <span
        className={`text-sm font-semibold ${inverted ? "text-primary-foreground" : "text-foreground"}`}
      >
        {t("brand.name")}
      </span>
    </Link>
  )
}

/**
 * Sign-in, sign-up, verification and invitation pages: on wide screens a calm brand panel beside the form,
 * on phones the form alone. Products can rename the brand and the panel through their message overrides.
 */
export function AuthFrame({ children }: Readonly<{ children: ReactNode }>) {
  const { t } = useLocale()
  const pathname = usePathname()
  // Before sign-in the tab names the tenant this host belongs to; a host mapped to no tenant shows the brand.
  const tenantName = useHostTenantDisplayName()
  const pageTitle = Object.hasOwn(pageTitles, pathname)
    ? t(pageTitles[pathname])
    : undefined

  return (
    <main className="grid min-h-svh bg-background lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <DocumentTitle page={pageTitle} site={tenantName ?? t("brand.name")} />
      <aside className="relative hidden overflow-hidden bg-primary text-primary-foreground lg:flex lg:flex-col lg:justify-between lg:p-10 xl:p-12">
        {/* Soft light shapes in the brand colour only; no imagery to keep the form the focus. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-primary-foreground/10 blur-2xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-16 size-96 rounded-full bg-primary-foreground/5 blur-3xl"
        />
        <BrandMark inverted />
        <div className="relative max-w-md">
          <h2 className="text-3xl leading-tight font-semibold tracking-tight text-balance">
            {t("auth.side.title")}
          </h2>
          <p className="mt-3 text-sm leading-6 text-primary-foreground/80">
            {t("auth.side.description")}
          </p>
          <ul className="mt-8 space-y-3.5">
            {highlights.map((key) => (
              <li
                className="flex items-start gap-3 text-sm leading-6"
                key={key}
              >
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-foreground/15">
                  <Check aria-hidden="true" className="size-3" />
                </span>
                <span className="text-primary-foreground/90">{t(key)}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-primary-foreground/70">
          {t("auth.security")}
        </p>
      </aside>

      <section className="flex min-h-svh flex-col px-5 py-5 sm:px-10 sm:py-6">
        <header className="flex items-center justify-between gap-4">
          <span className="lg:invisible">
            <BrandMark />
          </span>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <ThemeSwitcher />
            <LocaleSwitcher />
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10 sm:py-14">
          {children}
        </div>

        <footer className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground lg:justify-between">
          <span>
            © {new Date().getFullYear()} {t("brand.name")}
          </span>
          <span className="lg:hidden">{t("auth.security")}</span>
        </footer>
      </section>
    </main>
  )
}
