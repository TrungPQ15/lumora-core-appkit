"use client"

import Link from "next/link"
import ReactMarkdown from "react-markdown"
import rehypeSanitize from "rehype-sanitize"
import remarkGfm from "remark-gfm"
import { Children, isValidElement, type ReactNode } from "react"
import { ArrowLeft, FileText, ShieldCheck } from "lucide-react"
import {
  Alert,
  AlertDescription,
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import { useGetLegalDocumentQuery } from "@trungpq15/lumora-core-web/features/legal/api/legalApi"
import {
  LegalDocumentKind,
  legalHeadingId,
  legalHeadings,
  legalSlugs,
  legalTitleKeys,
} from "@trungpq15/lumora-core-web/features/legal/model/legalContracts"
import { LumoraMark } from "@trungpq15/lumora-core-web/shared/components/lumoraMark"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import {
  localeNames,
  type Locale,
} from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const locales: Locale[] = ["en", "vi", "ja", "zh", "ko"]

function textOf(children: ReactNode): string {
  return Children.toArray(children)
    .map((child) =>
      typeof child === "string"
        ? child
        : isValidElement<{ children?: ReactNode }>(child)
          ? textOf(child.props.children)
          : ""
    )
    .join("")
}

/** The public Privacy Policy or Terms of Use, in the reader's language, with a table of contents. */
export function LegalDocumentPage({
  kind,
}: Readonly<{ kind: LegalDocumentKind }>) {
  const { locale, setLocale, t } = useLocale()
  const document = useGetLegalDocumentQuery({ kind, language: locale })
  const other =
    kind === LegalDocumentKind.Privacy
      ? LegalDocumentKind.Terms
      : LegalDocumentKind.Privacy
  const data = document.currentData ?? document.data
  const headings = data ? legalHeadings(data.body) : []
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(
      new Date(value)
    )
  const Icon = kind === LegalDocumentKind.Privacy ? ShieldCheck : FileText

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70 bg-card/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            className="flex items-center gap-2 text-sm font-semibold"
            href="/"
          >
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <LumoraMark className="size-8" />
            </span>
            Lumora
          </Link>
          <Select
            onValueChange={(value) => setLocale(value as Locale)}
            value={locale}
          >
            <SelectTrigger
              aria-label={t("settings.language")}
              className="h-9 w-40"
            >
              <SelectValue>{localeNames[locale]}</SelectValue>
            </SelectTrigger>
            <SelectContent align="end">
              {locales.map((option) => (
                <SelectItem key={option} value={option}>
                  {localeNames[option]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_240px]">
        <article className="min-w-0">
          <div className="mb-8 border-b border-border/70 pb-6">
            <span className="mb-4 grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            {data ? (
              <>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  {data.title}
                </h1>
                <p className="mt-3 text-sm text-muted-foreground">
                  {data.publishedAt
                    ? fillMessage(t("legal.versionUpdated"), {
                        version: data.version,
                        date: date(data.publishedAt),
                      })
                    : t("legal.builtInVersion")}
                </p>
              </>
            ) : (
              <Skeleton className="h-10 w-72" />
            )}
          </div>
          {data?.isFallback ? (
            <Alert className="mb-6">
              <AlertDescription>{t("legal.fallbackNotice")}</AlertDescription>
            </Alert>
          ) : null}
          {document.isError ? (
            <div
              className="flex flex-wrap items-center gap-3 text-sm text-destructive"
              role="alert"
            >
              {getApiErrorMessage(document.error, t("legal.loadFailed"))}
              <Button
                onClick={() => void document.refetch()}
                size="sm"
                variant="outline"
              >
                {t("dashboard.retry")}
              </Button>
            </div>
          ) : null}
          {document.isLoading ? (
            <div aria-busy="true" className="space-y-3" role="status">
              {Array.from({ length: 8 }, (_, index) => (
                <Skeleton className="h-4 w-full" key={index} />
              ))}
            </div>
          ) : null}
          {data ? (
            <div className="space-y-4 text-[15px] leading-7 text-foreground/90 [&_a]:text-primary [&_a]:underline [&_h2]:mt-10 [&_h2]:scroll-mt-6 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:font-semibold [&_li]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-6">
              <ReactMarkdown
                components={{
                  h2: ({ children }) => (
                    <h2 id={legalHeadingId(textOf(children))}>{children}</h2>
                  ),
                  a: ({ href, children }) => (
                    <a href={href} rel="noopener noreferrer">
                      {children}
                    </a>
                  ),
                }}
                rehypePlugins={[rehypeSanitize]}
                remarkPlugins={[remarkGfm]}
              >
                {data.body}
              </ReactMarkdown>
            </div>
          ) : null}
        </article>

        <aside className="order-first lg:order-none">
          <div className="space-y-6 lg:sticky lg:top-8">
            {headings.length > 0 ? (
              <nav aria-label={t("legal.contents")} className="hidden lg:block">
                <p className="mb-2 text-xs font-semibold text-muted-foreground">
                  {t("legal.contents")}
                </p>
                <ol className="space-y-1.5 border-l border-border pl-3 text-sm">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        className="text-muted-foreground hover:text-foreground"
                        href={`#${heading.id}`}
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            <div className="space-y-2 text-sm">
              <Link
                className="flex items-center gap-2 text-primary hover:underline"
                href={`/${legalSlugs[other]}`}
              >
                {t(legalTitleKeys[other])}
              </Link>
              <Link
                className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
                href="/login"
              >
                <ArrowLeft aria-hidden="true" className="size-3.5" />
                {t("legal.backToLumora")}
              </Link>
            </div>
          </div>
        </aside>
      </main>
    </div>
  )
}
