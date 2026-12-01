"use client"

import { useDeferredValue, useState } from "react"
import Link from "next/link"
import { ChevronRight, LifeBuoy, Plus, Search } from "lucide-react"
import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Input,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useHelpArticlesQuery,
  useMySupportTicketsQuery,
} from "@trungpq15/lumora-core-web/features/helpCenter/api/helpCenterApi"
import { NewRequestDialog } from "@trungpq15/lumora-core-web/features/helpCenter/components/newRequestDialog"
import { HelpCategory } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterContracts"
import {
  helpCategoryLabels,
  ticketStatusViews,
} from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterPresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export type HelpCenterTab = "articles" | "requests"

export function HelpCenterPage({
  initialTab = "articles",
}: Readonly<{ initialTab?: HelpCenterTab }>) {
  const { locale, t } = useLocale()
  const [tab, setTab] = useState<HelpCenterTab>(initialTab)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<HelpCategory | undefined>()
  const [newRequest, setNewRequest] = useState(false)
  const deferredSearch = useDeferredValue(search.trim())
  const articles = useHelpArticlesQuery({
    locale,
    category,
    search: deferredSearch || undefined,
  })
  const tickets = useMySupportTicketsQuery(
    { page: 1, pageSize: 50 },
    { skip: tab !== "requests" }
  )
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
      new Date(value)
    )

  return (
    <div className="w-full">
      <PageHeading title={t("nav.help")} />
      <section className="mb-6 rounded-md border border-border bg-card p-5 sm:p-6">
        <h2 className="text-xl font-semibold">{t("help.heroTitle")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("help.heroSubtitle")}
        </p>
        <div className="relative mt-4">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={t("help.searchLabel")}
            className="pl-9"
            maxLength={100}
            onChange={(event) => {
              setSearch(event.target.value)
              setTab("articles")
            }}
            placeholder={t("help.searchPlaceholder")}
            type="search"
            value={search}
          />
        </div>
      </section>

      <Tabs
        onValueChange={(value) => setTab(value as HelpCenterTab)}
        value={tab}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <TabsList>
            <TabsTrigger value="articles">{t("help.tabArticles")}</TabsTrigger>
            <TabsTrigger value="requests">{t("help.tabRequests")}</TabsTrigger>
          </TabsList>
          <Button onClick={() => setNewRequest(true)} size="sm">
            <Plus aria-hidden="true" />
            {t("help.newRequest")}
          </Button>
        </div>

        <TabsContent className="space-y-4" value="articles">
          <div
            aria-label={t("help.category")}
            className="flex flex-wrap gap-2"
            role="group"
          >
            <Button
              aria-pressed={!category}
              onClick={() => setCategory(undefined)}
              size="sm"
              variant={!category ? "secondary" : "ghost"}
            >
              {t("common.all")}
            </Button>
            {Object.values(HelpCategory).map((value) => (
              <Button
                aria-pressed={category === value}
                key={value}
                onClick={() => setCategory(value)}
                size="sm"
                variant={category === value ? "secondary" : "ghost"}
              >
                {t(helpCategoryLabels[value])}
              </Button>
            ))}
          </div>
          {articles.isLoading ? <Skeleton className="h-48 w-full" /> : null}
          {articles.isError ? (
            <Alert role="alert" variant="destructive">
              <AlertDescription className="flex flex-wrap items-center gap-3">
                {getApiErrorMessage(articles.error, t("help.loadFailed"))}
                <Button
                  onClick={() => void articles.refetch()}
                  size="sm"
                  variant="outline"
                >
                  {t("help.retry")}
                </Button>
              </AlertDescription>
            </Alert>
          ) : null}
          {articles.currentData?.length === 0 ? (
            <div className="grid min-h-40 place-items-center rounded-md border border-dashed border-border px-6 py-8 text-center">
              <div className="max-w-sm space-y-3">
                <LifeBuoy
                  aria-hidden="true"
                  className="mx-auto size-5 text-muted-foreground"
                />
                <p className="text-sm text-muted-foreground">
                  {deferredSearch ? t("help.noResults") : t("help.noArticles")}
                </p>
                <Button
                  onClick={() => setNewRequest(true)}
                  size="sm"
                  variant="outline"
                >
                  {t("help.askSupport")}
                </Button>
              </div>
            </div>
          ) : null}
          {articles.currentData?.length ? (
            <ul className="divide-y divide-border rounded-md border border-border bg-card">
              {articles.currentData.map((article) => (
                <li key={article.id}>
                  <Link
                    className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none"
                    href={`/help/articles/${article.slug}`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">
                        {article.title}
                      </span>
                      {article.summary ? (
                        <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                          {article.summary}
                        </span>
                      ) : null}
                    </span>
                    <Badge className="hidden sm:inline-flex" variant="muted">
                      {t(helpCategoryLabels[article.category])}
                    </Badge>
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </TabsContent>

        <TabsContent className="space-y-3" value="requests">
          {tickets.isLoading ? <Skeleton className="h-40 w-full" /> : null}
          {tickets.isError ? (
            <Alert role="alert" variant="destructive">
              <AlertDescription className="flex flex-wrap items-center gap-3">
                {getApiErrorMessage(tickets.error, t("help.loadFailed"))}
                <Button
                  onClick={() => void tickets.refetch()}
                  size="sm"
                  variant="outline"
                >
                  {t("help.retry")}
                </Button>
              </AlertDescription>
            </Alert>
          ) : null}
          {tickets.currentData?.items.length === 0 ? (
            <p className="grid min-h-32 place-items-center rounded-md border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
              {t("help.noRequests")}
            </p>
          ) : null}
          {tickets.currentData?.items.length ? (
            <ul className="divide-y divide-border rounded-md border border-border bg-card">
              {tickets.currentData.items.map((ticket) => {
                const status = ticketStatusViews[ticket.status]
                return (
                  <li key={ticket.id}>
                    <Link
                      className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none"
                      href={`/help/requests/${ticket.id}`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">
                          {ticket.subject}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {t(helpCategoryLabels[ticket.category])} ·{" "}
                          {date(ticket.lastMessageAt)}
                        </span>
                      </span>
                      <Badge variant={status.variant}>{t(status.label)}</Badge>
                      <ChevronRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground"
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          ) : null}
        </TabsContent>
      </Tabs>

      {newRequest ? (
        <NewRequestDialog
          onOpenChange={setNewRequest}
          open={newRequest}
          defaultCategory={category}
        />
      ) : null}
    </div>
  )
}
