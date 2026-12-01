"use client"

import { useState } from "react"
import { RefreshCw } from "lucide-react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  MarkdownEditor,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useAdminHelpArticleQuery,
  useSaveHelpArticleMutation,
} from "@trungpq15/lumora-core-web/features/helpCenter/api/helpCenterApi"
import { HelpMarkdown } from "@trungpq15/lumora-core-web/features/helpCenter/components/helpMarkdown"
import {
  HelpCategory,
  helpLocales,
  type HelpArticleAdmin,
  type HelpLocale,
} from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterContracts"
import { helpCategoryLabels } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterPresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { localeNames } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  AiTranslateButton,
  AiTranslateDialog,
  useCanTranslateWithAi,
  useTranslateContentMutation,
} from "@trungpq15/lumora-core-web/features/aiTranslation"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import type { Locale } from "@trungpq15/lumora-core-web/shared/i18n"

type Localized = Record<string, string>
type Draft = {
  category: HelpCategory
  slug: string
  title: Localized
  summary: Localized
  body: Localized
  sortOrder: string
  isPublished: boolean
}

const requiredLocales: HelpLocale[] = ["en", "vi"]

function toDraft(article: HelpArticleAdmin | undefined): Draft {
  return article
    ? {
        category: article.category,
        slug: article.slug,
        title: { ...article.title },
        summary: { ...article.summary },
        body: { ...article.body },
        sortOrder: String(article.sortOrder),
        isPublished: article.isPublished,
      }
    : {
        category: HelpCategory.GettingStarted,
        slug: "",
        title: {},
        summary: {},
        body: {},
        sortOrder: "0",
        isPublished: false,
      }
}

function filled(draft: Draft, locale: string) {
  return [draft.title, draft.summary, draft.body].every(
    (field) => (field[locale] ?? "").trim().length > 0
  )
}

export function HelpArticleEditorDialog({
  articleId,
  onClose,
}: Readonly<{ articleId: string | null; onClose: () => void }>) {
  const { t } = useLocale()
  const existing = useAdminHelpArticleQuery(articleId ?? "", {
    skip: !articleId,
  })
  if (articleId && !existing.currentData) {
    return (
      <Dialog
        onOpenChange={(open) => {
          if (!open) onClose()
        }}
        open
      >
        <DialogContent className="sm:max-w-5xl">
          <DialogHeader>
            <DialogTitle>{t("helpAdmin.editArticle")}</DialogTitle>
            <DialogDescription>{t("helpAdmin.editorHint")}</DialogDescription>
          </DialogHeader>
          {existing.isError ? (
            <p className="text-sm text-destructive" role="alert">
              {getApiErrorMessage(existing.error, t("help.loadFailed"))}
            </p>
          ) : (
            <Skeleton className="h-64 w-full" />
          )}
        </DialogContent>
      </Dialog>
    )
  }
  return <ArticleForm article={existing.currentData} onClose={onClose} />
}

function ArticleForm({
  article,
  onClose,
}: Readonly<{ article: HelpArticleAdmin | undefined; onClose: () => void }>) {
  const { t } = useLocale()
  const [draft, setDraft] = useState<Draft>(() => toDraft(article))
  const [editing, setEditing] = useState<HelpLocale>("vi")
  const [error, setError] = useState("")
  const [save, state] = useSaveHelpArticleMutation()
  const slugValid =
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(draft.slug) && draft.slug.length <= 100
  const hasBase = requiredLocales.some(
    (locale) =>
      (draft.title[locale] ?? "").trim() && (draft.body[locale] ?? "").trim()
  )
  const publishBlocked =
    draft.isPublished &&
    !requiredLocales.every((locale) => filled(draft, locale))
  // AI translation (2026-11-28): the language being edited fills the others in the form; saving stays a separate step.
  const canTranslate = useCanTranslateWithAi()
  const [translating, setTranslating] = useState(false)
  const [translateContent] = useTranslateContentMutation()
  const sourceFilled = (["title", "summary", "body"] as const).some((field) =>
    (draft[field][editing] ?? "").trim()
  )

  async function translateWithAi(targets: Locale[], replace: boolean) {
    const fields = (["title", "summary", "body"] as const).filter((field) =>
      (draft[field][editing] ?? "").trim()
    )
    const result = await translateContent({
      sourceLanguage: editing as Locale,
      targetLanguages: targets,
      context: "a Help Center article for the people who use the app",
      items: fields.map((field) => ({
        key: field,
        text: draft[field][editing]!,
        format: field === "body" ? ("Markdown" as const) : ("Text" as const),
      })),
    }).unwrap()
    setDraft((current) => {
      const next = {
        ...current,
        title: { ...current.title },
        summary: { ...current.summary },
        body: { ...current.body },
      }
      for (const language of result.languages)
        for (const field of fields)
          if (
            language.items[field] &&
            (replace || !(next[field][language.language] ?? "").trim())
          )
            next[field][language.language] = language.items[field]!
      return next
    })
    const failed = result.languages
      .filter((language) => language.failedKeys.length > 0)
      .map((language) => localeNames[language.language as Locale])
    notify.success(
      t("aiTranslation.formDone").replace(
        "{languages}",
        targets.map((language) => localeNames[language]).join(", ")
      )
    )
    if (failed.length > 0)
      notify.warning(
        t("aiTranslation.someFailed").replace("{languages}", failed.join(", "))
      )
  }

  function setText(field: "title" | "summary" | "body", value: string) {
    setError("")
    setDraft((current) => ({
      ...current,
      [field]: { ...current[field], [editing]: value },
    }))
  }

  async function submit() {
    setError("")
    try {
      await save({
        id: article?.id ?? null,
        request: {
          category: draft.category,
          slug: draft.slug,
          title: draft.title,
          summary: draft.summary,
          body: draft.body,
          sortOrder: Number(draft.sortOrder) || 0,
          isPublished: draft.isPublished,
          version: article?.version ?? 0,
        },
      }).unwrap()
      onClose()
    } catch (reason: unknown) {
      setError(getApiErrorMessage(reason, t("helpAdmin.saveFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !state.isLoading) onClose()
      }}
      open
    >
      <DialogContent className="flex max-h-[92svh] flex-col gap-0 overflow-hidden p-0 sm:max-w-5xl">
        <DialogHeader className="border-b border-border/70 px-6 py-4">
          <DialogTitle>
            {t(article ? "helpAdmin.editArticle" : "helpAdmin.newArticle")}
          </DialogTitle>
          <DialogDescription>{t("helpAdmin.editorHint")}</DialogDescription>
        </DialogHeader>
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <div className="grid min-h-0 flex-1 gap-6 overflow-y-auto px-6 py-5 lg:grid-cols-[minmax(0,1fr)_260px]">
            <Tabs
              className="min-w-0"
              onValueChange={(value) => setEditing(value as HelpLocale)}
              value={editing}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <TabsList>
                  {helpLocales.map((locale) => (
                    <TabsTrigger key={locale} value={locale}>
                      {localeNames[locale]}
                      {requiredLocales.includes(locale) &&
                      !filled(draft, locale) ? (
                        <span
                          aria-label={t("helpAdmin.missing")}
                          className="ml-1 size-1.5 rounded-full bg-warning"
                        />
                      ) : null}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {canTranslate ? (
                  <AiTranslateButton
                    disabled={!sourceFilled || state.isLoading}
                    onClick={() => setTranslating(true)}
                  />
                ) : null}
              </div>
              {helpLocales.map((locale) => (
                <TabsContent
                  className="space-y-4 pt-3"
                  key={locale}
                  value={locale}
                >
                  <div className="space-y-1.5">
                    <Label htmlFor={`article-title-${locale}`}>
                      {t("helpAdmin.title")}
                    </Label>
                    <Input
                      className="h-10 text-base"
                      id={`article-title-${locale}`}
                      maxLength={200}
                      onChange={(event) => setText("title", event.target.value)}
                      value={draft.title[locale] ?? ""}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor={`article-summary-${locale}`}>
                      {t("helpAdmin.summary")}
                    </Label>
                    <Input
                      id={`article-summary-${locale}`}
                      maxLength={500}
                      onChange={(event) =>
                        setText("summary", event.target.value)
                      }
                      value={draft.summary[locale] ?? ""}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor={`article-body-${locale}`}>
                      {t("helpAdmin.body")}
                    </Label>
                    <MarkdownEditor
                      heightClassName="min-h-80"
                      hint={t("helpAdmin.markdownHint")}
                      id={`article-body-${locale}`}
                      maxLength={20000}
                      onChange={(value) => setText("body", value)}
                      renderPreview={(markdown) => (
                        <HelpMarkdown content={markdown} />
                      )}
                      value={draft.body[locale] ?? ""}
                    />
                  </div>
                </TabsContent>
              ))}
            </Tabs>

            <aside className="space-y-4 lg:border-l lg:border-border/70 lg:pl-6">
              <p className="text-xs font-semibold text-muted-foreground">
                {t("helpAdmin.settings")}
              </p>
              <div className="space-y-1.5">
                <Label htmlFor="article-category">{t("help.category")}</Label>
                <Select
                  onValueChange={(value) => {
                    if (
                      Object.values(HelpCategory).includes(
                        value as HelpCategory
                      )
                    )
                      setDraft({ ...draft, category: value as HelpCategory })
                  }}
                  value={draft.category}
                >
                  <SelectTrigger className="w-full" id="article-category">
                    <SelectValue>
                      {t(helpCategoryLabels[draft.category])}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(HelpCategory).map((value) => (
                      <SelectItem key={value} value={value}>
                        {t(helpCategoryLabels[value])}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="article-slug">{t("helpAdmin.slug")}</Label>
                <Input
                  aria-invalid={!!draft.slug && !slugValid}
                  className="font-mono text-xs"
                  id="article-slug"
                  maxLength={100}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      slug: event.target.value.toLowerCase(),
                    })
                  }
                  placeholder="how-to-pay"
                  required
                  value={draft.slug}
                />
                {draft.slug && !slugValid ? (
                  <p className="text-xs text-destructive">
                    {t("helpAdmin.slugHint")}
                  </p>
                ) : (
                  <p className="break-all text-xs text-muted-foreground">
                    /help/articles/{draft.slug || "…"}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="article-order">{t("helpAdmin.order")}</Label>
                <Input
                  className="w-24"
                  id="article-order"
                  min={0}
                  onChange={(event) =>
                    setDraft({ ...draft, sortOrder: event.target.value })
                  }
                  type="number"
                  value={draft.sortOrder}
                />
              </div>
              <div className="space-y-2 rounded-lg border border-border p-3">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={draft.isPublished}
                    id="article-published"
                    onCheckedChange={(checked) =>
                      setDraft({ ...draft, isPublished: checked })
                    }
                  />
                  <Label htmlFor="article-published">
                    {t("helpAdmin.published")}
                  </Label>
                </div>
                {publishBlocked ? (
                  <Badge variant="warning">{t("helpAdmin.publishNeeds")}</Badge>
                ) : null}
              </div>
              {!hasBase ? (
                <p className="text-xs leading-5 text-muted-foreground">
                  {t("helpAdmin.baseNeeded")}
                </p>
              ) : null}
            </aside>
          </div>
          {error ? (
            <p
              className="border-t border-border/70 px-6 py-2 text-sm text-destructive"
              role="alert"
            >
              {error}
            </p>
          ) : null}
          {translating ? (
            <AiTranslateDialog
              defaultTargets={helpLocales.filter(
                (locale) => !filled(draft, locale)
              )}
              description={t("aiTranslation.formDescription")}
              languages={helpLocales}
              onClose={() => setTranslating(false)}
              onTranslate={translateWithAi}
              replaceHint={t("aiTranslation.formReplaceHint")}
              source={editing as Locale}
            />
          ) : null}
          <DialogFooter className="m-0 border-t border-border/70 px-6 py-4">
            <Button
              disabled={state.isLoading}
              onClick={onClose}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={
                state.isLoading || !slugValid || !hasBase || publishBlocked
              }
              type="submit"
            >
              {state.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {article ? t("common.save") : t("common.create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
