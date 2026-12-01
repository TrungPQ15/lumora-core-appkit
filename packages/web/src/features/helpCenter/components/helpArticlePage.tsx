"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ChevronRight, Headset } from "lucide-react"
import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import { useHelpArticleQuery } from "@trungpq15/lumora-core-web/features/helpCenter/api/helpCenterApi"
import { HelpMarkdown } from "@trungpq15/lumora-core-web/features/helpCenter/components/helpMarkdown"
import { NewRequestDialog } from "@trungpq15/lumora-core-web/features/helpCenter/components/newRequestDialog"
import { helpCategoryLabels } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterPresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export function HelpArticlePage({ slug }: Readonly<{ slug: string }>) {
  const { locale, t } = useLocale()
  const article = useHelpArticleQuery({ slug, locale })
  const [newRequest, setNewRequest] = useState(false)
  const data = article.currentData

  return (
    <div className="w-full space-y-4">
      <PageHeading title={data?.title ?? t("nav.help")} />
      <Button
        className="-ml-2 text-muted-foreground"
        nativeButton={false}
        render={<Link href="/help" />}
        size="sm"
        variant="ghost"
      >
        <ArrowLeft aria-hidden="true" />
        {t("help.backToHelp")}
      </Button>
      {article.isLoading ? (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
          <Skeleton className="h-96 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
        </div>
      ) : null}
      {article.isError ? (
        <Alert role="alert" variant="destructive">
          <AlertDescription className="flex flex-wrap items-center gap-3">
            {getApiErrorMessage(article.error, t("help.articleMissing"))}
            <Button
              onClick={() => void article.refetch()}
              size="sm"
              variant="outline"
            >
              {t("help.retry")}
            </Button>
          </AlertDescription>
        </Alert>
      ) : null}
      {data ? (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <article
            aria-labelledby="help-article-title"
            className="overflow-hidden rounded-xl border border-border bg-card"
          >
            <header className="border-b border-border/70 px-6 py-6 sm:px-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  {t(helpCategoryLabels[data.category])}
                </Badge>
                {data.locale !== locale ? (
                  <Badge variant="outline">{t("help.shownInEnglish")}</Badge>
                ) : null}
              </div>
              <h2
                className="text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl"
                id="help-article-title"
              >
                {data.title}
              </h2>
              {data.summary && data.summary.trim() !== data.title.trim() ? (
                <p className="mt-2 max-w-prose text-base leading-7 text-muted-foreground">
                  {data.summary}
                </p>
              ) : null}
            </header>
            <div className="max-w-3xl px-6 py-6 text-[15px] sm:px-8">
              <HelpMarkdown content={data.body} />
            </div>
          </article>
          <aside className="space-y-4 lg:sticky lg:top-20">
            {data.related.length ? (
              <section
                aria-labelledby="help-related"
                className="rounded-xl border border-border bg-card"
              >
                <h3
                  className="border-b border-border/70 px-5 py-3.5 text-sm font-semibold"
                  id="help-related"
                >
                  {t("help.related")}
                </h3>
                <ul className="p-2">
                  {data.related.map((item) => (
                    <li key={item.id}>
                      <Link
                        className="flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted"
                        href={`/help/articles/${item.slug}`}
                      >
                        <span className="min-w-0 truncate">{item.title}</span>
                        <ChevronRight
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted-foreground"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <section className="rounded-xl border border-primary/20 bg-primary/5 p-5">
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary"
              >
                <Headset className="size-4" />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                {t("help.stillNeedHelp")}
              </h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {t("help.newRequestHint")}
              </p>
              <Button
                className="mt-4 w-full"
                onClick={() => setNewRequest(true)}
                size="sm"
              >
                {t("help.askSupport")}
              </Button>
            </section>
          </aside>
          {newRequest ? (
            <NewRequestDialog
              defaultCategory={data.category}
              onOpenChange={setNewRequest}
              open={newRequest}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
