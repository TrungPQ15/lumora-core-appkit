"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import {
  ArrowLeft,
  History,
  Monitor,
  RefreshCw,
  RotateCcw,
  Send,
  Smartphone,
  Undo2,
} from "lucide-react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmailChipInput,
  Input,
  Label,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useDiscardEmailTemplateDraftMutation,
  useGetEmailTemplateQuery,
  useListEmailTemplateVersionsQuery,
  usePreviewEmailTemplateMutation,
  usePublishEmailTemplateMutation,
  useRemoveEmailTemplateOverrideMutation,
  useRestoreEmailTemplateVersionMutation,
  useSaveEmailTemplateDraftMutation,
  useSendEmailTemplateTestMutation,
  useTranslateEmailTemplateMutation,
} from "@trungpq15/lumora-core-web/features/emailTemplates/api/emailTemplateApi"
import {
  AiTranslateButton,
  AiTranslateDialog,
  useCanTranslateWithAi,
} from "@trungpq15/lumora-core-web/features/aiTranslation"
import {
  localeNames,
  type Locale,
} from "@trungpq15/lumora-core-web/shared/i18n"
import {
  StateBadge,
  stateLabels,
  useEmailTemplateName,
} from "@trungpq15/lumora-core-web/features/emailTemplates/components/emailTemplateBadges"
import {
  contentIssues,
  emailTemplateLimits,
  EmailTemplateLanguageState,
  EmailTemplateScope,
  insertVariable,
  type EmailTemplateContent,
  type EmailTemplateDetail,
  type EmailTemplatePreview,
} from "@trungpq15/lumora-core-web/features/emailTemplates/model/emailTemplateContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type Field = "subject" | "preheader" | "body"

function toContent(
  content: EmailTemplateDetail["languages"][number]["editing"]
): EmailTemplateContent {
  return {
    subject: content.subject,
    preheader: content.preheader ?? "",
    body: content.body,
  }
}

function sameContent(
  a: EmailTemplateContent,
  b: EmailTemplateContent
): boolean {
  return (
    a.subject === b.subject && a.preheader === b.preheader && a.body === b.body
  )
}

/** One email: a language list, and per language its content, a live preview with a test send, and its versions. */
export function EmailTemplateEditorPage({
  eventKey,
  scope,
}: Readonly<{ eventKey: string; scope: EmailTemplateScope }>) {
  const { t } = useLocale()
  const detailQuery = useGetEmailTemplateQuery({ eventKey, scope })
  const detail = detailQuery.data

  if (detailQuery.isLoading) {
    return (
      <div aria-busy="true" className="space-y-4" role="status">
        <Skeleton className="h-10 w-72" />
        <div className="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <Skeleton className="h-80" />
          <Skeleton className="h-[32rem]" />
        </div>
      </div>
    )
  }
  if (detailQuery.isError || !detail) {
    return (
      <div
        className="flex flex-wrap items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        role="alert"
      >
        {getApiErrorMessage(detailQuery.error, t("emailTemplates.loadFailed"))}
        <Button
          onClick={() => void detailQuery.refetch()}
          size="sm"
          type="button"
          variant="outline"
        >
          {t("emailTemplates.retry")}
        </Button>
      </div>
    )
  }
  return <Editor detail={detail} />
}

function Editor({ detail }: Readonly<{ detail: EmailTemplateDetail }>) {
  const { locale, t } = useLocale()
  const name = useEmailTemplateName()(detail.eventKey, detail.name)
  const target = { eventKey: detail.eventKey, scope: detail.scope }
  const firstLanguage = detail.languages.some(
    (item) => item.language === detail.workspaceLanguage
  )
    ? detail.workspaceLanguage!
    : "en"
  const [language, setLanguage] = useState(firstLanguage)
  const current =
    detail.languages.find((item) => item.language === language) ??
    detail.languages[0]!
  const saved = toContent(current.editing)
  const [edits, setEdits] = useState<Record<string, EmailTemplateContent>>({})
  const content = edits[language] ?? saved
  const dirty = !sameContent(content, saved)
  const [error, setError] = useState("")
  const [confirmRemove, setConfirmRemove] = useState(false)
  const focused = useRef<{
    field: Field
    element: HTMLInputElement | HTMLTextAreaElement
  } | null>(null)
  const [saveDraft, saveState] = useSaveEmailTemplateDraftMutation()
  const [discard, discardState] = useDiscardEmailTemplateDraftMutation()
  const [publish, publishState] = usePublishEmailTemplateMutation()
  const [removeOverride, removeState] = useRemoveEmailTemplateOverrideMutation()
  const busy =
    saveState.isLoading ||
    discardState.isLoading ||
    publishState.isLoading ||
    removeState.isLoading
  // AI translation (2026-11-28): this language into others, kept as their drafts.
  const canTranslate = useCanTranslateWithAi() && detail.canEdit
  const [translating, setTranslating] = useState(false)
  const [translate] = useTranslateEmailTemplateMutation()

  async function translateWithAi(targets: Locale[], replace: boolean) {
    // The server translates what is saved, so unsaved text in this language is kept as its draft first.
    if (dirty) await saveDraft({ ...target, language, content }).unwrap()
    const result = await translate({
      ...target,
      sourceLanguage: language,
      targetLanguages: targets,
      replace,
    }).unwrap()
    setEdits((all) =>
      Object.fromEntries(
        Object.entries(all).filter(
          ([code]) => code === language || !result.translated.includes(code)
        )
      )
    )
    const names = (codes: string[]) =>
      codes.map((code) => localeNames[code as Locale] ?? code).join(", ")
    if (result.translated.length > 0)
      notify.success(
        t("aiTranslation.emailDone").replace(
          "{languages}",
          names(result.translated)
        )
      )
    if (result.skipped.length > 0)
      notify.info(
        t("aiTranslation.skipped").replace("{languages}", names(result.skipped))
      )
    if (result.failed.length > 0)
      notify.warning(
        t("aiTranslation.someFailed").replace(
          "{languages}",
          names(result.failed)
        )
      )
  }
  const issues = contentIssues(detail.variables, content)
  const invalid =
    !content.subject.trim() ||
    !content.body.trim() ||
    issues.unknown.length > 0 ||
    issues.missing.length > 0
  // A workspace's own template has no default to go back to (2026-11-28).
  const isOverride =
    !detail.custom &&
    detail.scope === EmailTemplateScope.Tenant &&
    current.state !== EmailTemplateLanguageState.Inherited

  function edit(field: Field, value: string) {
    setEdits((all) => ({ ...all, [language]: { ...content, [field]: value } }))
  }

  function insert(name: string) {
    const target = focused.current ?? null
    const field: Field = target?.field ?? "body"
    const element = target?.element
    const value = content[field]
    const { text, cursor } = insertVariable(
      value,
      element?.selectionStart ?? value.length,
      element?.selectionEnd ?? value.length,
      name
    )
    edit(field, text)
    requestAnimationFrame(() => {
      element?.focus()
      element?.setSelectionRange(cursor, cursor)
    })
  }

  async function run(action: () => Promise<unknown>, success: string) {
    setError("")
    try {
      await action()
      notify.success(success)
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("emailTemplates.saveFailed")))
    }
  }

  const save = () =>
    run(
      () => saveDraft({ ...target, language, content }).unwrap(),
      t("emailTemplates.draftSaved")
    )
  const publishNow = () =>
    run(async () => {
      if (dirty) await saveDraft({ ...target, language, content }).unwrap()
      await publish({ ...target, language }).unwrap()
    }, t("emailTemplates.published"))
  const discardNow = () => {
    if (current.hasDraft)
      return run(
        () =>
          discard({ ...target, language })
            .unwrap()
            .then(() =>
              setEdits((all) => {
                const next = { ...all }
                delete next[language]
                return next
              })
            ),
        t("emailTemplates.draftDiscarded")
      )
    setEdits((all) => {
      const next = { ...all }
      delete next[language]
      return next
    })
    return Promise.resolve()
  }

  // Remembers which field had focus, so a clicked variable goes there.
  function rememberFocus(
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const name = event.currentTarget.dataset.field as Field | undefined
    if (name) focused.current = { field: name, element: event.currentTarget }
  }

  return (
    <div className="w-full">
      <PageHeading description={t("emailTemplates.subtitle")} title={name} />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-2">
          <Link
            aria-label={t("emailTemplates.back")}
            className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
            href={
              detail.custom
                ? "/admin/email-templates?tab=custom"
                : "/admin/email-templates"
            }
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </Link>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {name}
              </h2>
              <Badge variant="outline">
                {t(
                  detail.custom
                    ? "emailTemplates.customTab"
                    : detail.scope === EmailTemplateScope.Tenant
                      ? "emailTemplates.scopeTenant"
                      : "emailTemplates.scopeDefault"
                )}
              </Badge>
            </div>
            {detail.custom ? (
              <p className="text-xs text-muted-foreground">
                {t("emailTemplates.customEditorHint")}
              </p>
            ) : (
              <p className="font-mono text-xs text-muted-foreground">
                {detail.eventKey}
              </p>
            )}
          </div>
        </div>
        {detail.canEdit ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {canTranslate ? (
              <AiTranslateButton
                disabled={busy || invalid}
                onClick={() => setTranslating(true)}
              />
            ) : null}
            {isOverride ? (
              <Button
                disabled={busy}
                onClick={() => setConfirmRemove(true)}
                size="sm"
                type="button"
                variant="ghost"
              >
                <Undo2 aria-hidden="true" />
                {t("emailTemplates.useDefault")}
              </Button>
            ) : null}
            {dirty || current.hasDraft ? (
              <Button
                disabled={busy}
                onClick={() => void discardNow()}
                size="sm"
                type="button"
                variant="ghost"
              >
                {t("emailTemplates.discard")}
              </Button>
            ) : null}
            <Button
              disabled={busy || !dirty || invalid}
              onClick={() => void save()}
              size="sm"
              type="button"
              variant="outline"
            >
              {saveState.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {t("emailTemplates.saveDraft")}
            </Button>
            <Button
              disabled={busy || invalid || (!dirty && !current.hasDraft)}
              onClick={() => void publishNow()}
              size="sm"
              type="button"
            >
              {publishState.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {t("emailTemplates.publish")}
            </Button>
          </div>
        ) : null}
      </div>
      {error ? (
        <p
          className="mb-3 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="h-fit overflow-hidden rounded-lg border border-border bg-card">
          <p className="border-b border-border/70 px-4 py-3 text-sm font-medium text-foreground">
            {t("emailTemplates.languages")}
          </p>
          <ul className="p-1.5">
            {detail.languages.map((item) => {
              const active = item.language === language
              const pending =
                edits[item.language] &&
                !sameContent(edits[item.language]!, toContent(item.editing))
              return (
                <li key={item.language}>
                  <Button
                    aria-current={active ? "true" : undefined}
                    className={`h-auto w-full justify-between gap-2 px-2.5 py-2 font-normal ${active ? "bg-muted hover:bg-muted" : ""}`}
                    onClick={() => setLanguage(item.language)}
                    type="button"
                    variant="ghost"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="rounded border border-border px-1 font-mono text-[11px] uppercase text-muted-foreground">
                        {item.language}
                      </span>
                      <span className="truncate text-sm text-foreground">
                        {t(`emailTemplates.language.${item.language as "en"}`)}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 text-[11px] text-muted-foreground">
                      {pending ? (
                        <span
                          aria-label={t("emailTemplates.unsaved")}
                          className="size-1.5 rounded-full bg-warning"
                          role="img"
                        />
                      ) : null}
                      {t(
                        detail.custom &&
                          item.state === EmailTemplateLanguageState.Inherited
                          ? "emailTemplates.state.NotWritten"
                          : stateLabels[item.state]
                      )}
                    </span>
                  </Button>
                </li>
              )
            })}
          </ul>
          {detail.workspaceLanguage ? (
            <p className="border-t border-border/70 px-4 py-3 text-xs leading-5 text-muted-foreground">
              {t("emailTemplates.workspaceLanguage").replace(
                "{language}",
                t(`emailTemplates.language.${detail.workspaceLanguage as "en"}`)
              )}
            </p>
          ) : (
            <p className="border-t border-border/70 px-4 py-3 text-xs leading-5 text-muted-foreground">
              {t("emailTemplates.languageHint")}
            </p>
          )}
        </aside>

        <Tabs className="min-w-0 gap-0" defaultValue="content">
          <TabsList className="mb-3 max-w-full justify-start overflow-x-auto">
            <TabsTrigger value="content">
              {t("emailTemplates.tabContent")}
            </TabsTrigger>
            <TabsTrigger value="preview">
              {t("emailTemplates.tabPreview")}
            </TabsTrigger>
            <TabsTrigger value="versions">
              {t("emailTemplates.tabVersions")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="content">
            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_16rem]">
              <section className="space-y-4 rounded-lg border border-border bg-card p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-foreground">
                    {t(`emailTemplates.language.${language as "en"}`)}
                  </p>
                  <div className="flex items-center gap-2">
                    {current.version > 0 ? (
                      <span className="text-xs tabular-nums text-muted-foreground">
                        v{current.version}
                      </span>
                    ) : null}
                    {detail.custom &&
                    current.state === EmailTemplateLanguageState.Inherited ? (
                      <Badge variant="muted">
                        {t("emailTemplates.state.NotWritten")}
                      </Badge>
                    ) : (
                      <StateBadge state={current.state} />
                    )}
                  </div>
                </div>
                {current.state === EmailTemplateLanguageState.Inherited ||
                current.state === EmailTemplateLanguageState.BuiltIn ? (
                  <p className="rounded-md border border-border bg-muted/40 px-3 py-2 text-xs leading-5 text-muted-foreground">
                    {t(
                      detail.custom
                        ? "emailTemplates.customStarterHint"
                        : current.state === EmailTemplateLanguageState.Inherited
                          ? "emailTemplates.inheritedHint"
                          : "emailTemplates.builtInHint"
                    )}
                  </p>
                ) : null}
                <div className="space-y-1.5">
                  <Label htmlFor="email-subject">
                    {t("emailTemplates.subject")}
                  </Label>
                  <Input
                    id="email-subject"
                    maxLength={emailTemplateLimits.subject}
                    onChange={(event) => edit("subject", event.target.value)}
                    value={content.subject}
                    data-field="subject"
                    onFocus={rememberFocus}
                    readOnly={!detail.canEdit}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email-preheader">
                    {t("emailTemplates.preheader")}
                  </Label>
                  <Input
                    aria-describedby="email-preheader-hint"
                    id="email-preheader"
                    maxLength={emailTemplateLimits.preheader}
                    onChange={(event) => edit("preheader", event.target.value)}
                    value={content.preheader}
                    data-field="preheader"
                    onFocus={rememberFocus}
                    readOnly={!detail.canEdit}
                  />
                  <p
                    className="text-xs leading-5 text-muted-foreground"
                    id="email-preheader-hint"
                  >
                    {t("emailTemplates.preheaderHint")}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Label htmlFor="email-body">
                      {t("emailTemplates.body")}
                    </Label>
                    <span className="text-xs text-muted-foreground">HTML</span>
                  </div>
                  <Textarea
                    aria-describedby="email-body-hint"
                    className="min-h-80 font-mono text-xs leading-5"
                    id="email-body"
                    maxLength={emailTemplateLimits.body}
                    onChange={(event) => edit("body", event.target.value)}
                    spellCheck={false}
                    value={content.body}
                    data-field="body"
                    onFocus={rememberFocus}
                    readOnly={!detail.canEdit}
                  />
                  <p
                    className="text-xs leading-5 text-muted-foreground"
                    id="email-body-hint"
                  >
                    {t("emailTemplates.bodyHint")}
                  </p>
                </div>
                {issues.unknown.length > 0 || issues.missing.length > 0 ? (
                  <div
                    className="space-y-1 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive"
                    role="alert"
                  >
                    {issues.unknown.length > 0 ? (
                      <p>
                        {t("emailTemplates.unknownVariables").replace(
                          "{names}",
                          issues.unknown.map((name) => `{{${name}}}`).join(", ")
                        )}
                      </p>
                    ) : null}
                    {issues.missing.length > 0 ? (
                      <p>
                        {t("emailTemplates.missingVariables").replace(
                          "{names}",
                          issues.missing.map((name) => `{{${name}}}`).join(", ")
                        )}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </section>
              <aside className="h-fit rounded-lg border border-border bg-card">
                <div className="flex items-center justify-between gap-2 border-b border-border/70 px-4 py-3">
                  <p className="text-sm font-medium text-foreground">
                    {t("emailTemplates.variables")}
                  </p>
                  {detail.canEdit ? (
                    <span className="text-[11px] text-muted-foreground">
                      {t("emailTemplates.clickToInsert")}
                    </span>
                  ) : null}
                </div>
                <ul className="space-y-1.5 p-2">
                  {detail.variables.map((variable) => (
                    <li key={variable.name}>
                      <Button
                        className="h-auto w-full flex-col items-start gap-0.5 px-2.5 py-2 text-left font-normal"
                        disabled={!detail.canEdit}
                        onClick={() => insert(variable.name)}
                        type="button"
                        variant="ghost"
                      >
                        <span className="font-mono text-xs text-foreground">{`{{${variable.name}}}`}</span>
                        <span
                          className={`text-[11px] ${variable.required ? "text-warning-foreground" : "text-muted-foreground"}`}
                        >
                          {t(
                            variable.mustAppear
                              ? "emailTemplates.mustAppear"
                              : variable.required
                                ? "emailTemplates.required"
                                : "emailTemplates.optional"
                          )}
                        </span>
                      </Button>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </TabsContent>

          <TabsContent value="preview">
            <PreviewPanel
              content={content}
              detail={detail}
              language={language}
            />
          </TabsContent>

          <TabsContent value="versions">
            <VersionsPanel
              canEdit={detail.canEdit}
              date={(value) =>
                new Intl.DateTimeFormat(locale, {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(new Date(value))
              }
              language={language}
              onRestored={() => notify.success(t("emailTemplates.restored"))}
              target={target}
            />
          </TabsContent>
        </Tabs>
      </div>

      {translating ? (
        <AiTranslateDialog
          defaultTargets={detail.languages
            .filter(
              (item) =>
                item.state === EmailTemplateLanguageState.Inherited ||
                item.state === EmailTemplateLanguageState.BuiltIn
            )
            .map((item) => item.language as Locale)}
          description={t("aiTranslation.emailDescription")}
          languages={detail.languages.map((item) => item.language as Locale)}
          onClose={() => setTranslating(false)}
          onTranslate={translateWithAi}
          replaceHint={t("aiTranslation.emailReplaceHint")}
          source={language as Locale}
        />
      ) : null}
      <Dialog
        onOpenChange={(open) => {
          if (!open && !removeState.isLoading) setConfirmRemove(false)
        }}
        open={confirmRemove}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{t("emailTemplates.useDefault")}</DialogTitle>
            <DialogDescription>
              {t("emailTemplates.useDefaultHint").replace(
                "{language}",
                t(`emailTemplates.language.${language as "en"}`)
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              disabled={removeState.isLoading}
              onClick={() => setConfirmRemove(false)}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={removeState.isLoading}
              onClick={() =>
                void run(async () => {
                  await removeOverride({ ...target, language }).unwrap()
                  setEdits((all) => {
                    const next = { ...all }
                    delete next[language]
                    return next
                  })
                  setConfirmRemove(false)
                }, t("emailTemplates.usingDefault"))
              }
              type="button"
              variant="destructive"
            >
              {t("emailTemplates.useDefault")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function PreviewPanel({
  detail,
  language,
  content,
}: Readonly<{
  detail: EmailTemplateDetail
  language: string
  content: EmailTemplateContent
}>) {
  const { t } = useLocale()
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop")
  const [sample, setSample] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      detail.variables.map((variable) => [variable.name, variable.sample])
    )
  )
  const [preview, setPreview] = useState<EmailTemplatePreview | null>(null)
  const [previewError, setPreviewError] = useState("")
  const [render, renderState] = usePreviewEmailTemplateMutation()
  const [recipients, setRecipients] = useState<string[]>([])
  const [send, sendState] = useSendEmailTemplateTestMutation()
  const [sendError, setSendError] = useState("")

  async function refresh() {
    setPreviewError("")
    try {
      setPreview(
        await render({
          eventKey: detail.eventKey,
          language,
          content,
          sampleData: sample,
        }).unwrap()
      )
    } catch (problem: unknown) {
      setPreviewError(
        getApiErrorMessage(problem, t("emailTemplates.previewFailed"))
      )
    }
  }

  // Re-render shortly after the content, language or sample data change.
  useEffect(() => {
    const timer = setTimeout(() => {
      void refresh()
    }, 350)
    return () => clearTimeout(timer)
  }, [
    language,
    content.subject,
    content.preheader,
    content.body,
    JSON.stringify(sample),
  ]) // eslint-disable-line react-hooks/exhaustive-deps

  async function sendTest() {
    setSendError("")
    try {
      const result = await send({
        eventKey: detail.eventKey,
        scope: detail.scope,
        language,
        content,
        recipients,
        sampleData: sample,
      }).unwrap()
      notify.success(
        t("emailTemplates.testSent").replace("{count}", String(result.sent))
      )
    } catch (problem: unknown) {
      setSendError(getApiErrorMessage(problem, t("emailTemplates.testFailed")))
    }
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-2.5">
          <div className="flex gap-1" role="group">
            <Button
              aria-pressed={device === "desktop"}
              className={device === "desktop" ? "bg-muted" : ""}
              onClick={() => setDevice("desktop")}
              size="sm"
              type="button"
              variant="ghost"
            >
              <Monitor aria-hidden="true" />
              {t("emailTemplates.desktop")}
            </Button>
            <Button
              aria-pressed={device === "mobile"}
              className={device === "mobile" ? "bg-muted" : ""}
              onClick={() => setDevice("mobile")}
              size="sm"
              type="button"
              variant="ghost"
            >
              <Smartphone aria-hidden="true" />
              {t("emailTemplates.mobile")}
            </Button>
          </div>
          <Button
            disabled={renderState.isLoading}
            onClick={() => void refresh()}
            size="sm"
            type="button"
            variant="outline"
          >
            <RefreshCw
              aria-hidden="true"
              className={renderState.isLoading ? "animate-spin" : undefined}
            />
            {t("emailTemplates.rerender")}
          </Button>
        </div>
        <div className="border-b border-border/70 px-4 py-2 text-sm">
          <span className="text-muted-foreground">
            {t("emailTemplates.subject")}:{" "}
          </span>
          <span className="font-medium text-foreground">
            {preview?.subject ?? "…"}
          </span>
        </div>
        <div className="bg-muted/40 p-3 sm:p-4">
          {previewError ? (
            <p
              className="p-6 text-center text-sm text-destructive"
              role="alert"
            >
              {previewError}
            </p>
          ) : (
            <iframe
              className={`mx-auto block h-[34rem] rounded-md border border-border bg-white transition-[width] ${device === "mobile" ? "w-[375px] max-w-full" : "w-full"}`}
              sandbox=""
              srcDoc={preview?.html ?? ""}
              title={t("emailTemplates.previewTitle")}
            />
          )}
        </div>
        <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground">
          {t("emailTemplates.previewHint")}
        </p>
      </section>
      <div className="space-y-4">
        <section className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm font-medium text-foreground">
            {t("emailTemplates.sendTest")}
          </p>
          <div className="mt-3 space-y-2">
            <EmailChipInput
              label={t("emailTemplates.recipients")}
              maxItems={emailTemplateLimits.testRecipients}
              onChange={setRecipients}
              placeholder={t("emailTemplates.addAddress")}
              value={recipients}
            />
            <p className="text-xs leading-5 text-muted-foreground">
              {t(
                detail.deliveryConfigured
                  ? "emailTemplates.testHint"
                  : "emailTemplates.deliveryNotConfigured"
              )}
            </p>
            <Button
              className="w-full"
              disabled={
                !detail.canEdit ||
                !detail.deliveryConfigured ||
                recipients.length === 0 ||
                sendState.isLoading
              }
              onClick={() => void sendTest()}
              size="sm"
              type="button"
            >
              {sendState.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : (
                <Send aria-hidden="true" />
              )}
              {t("emailTemplates.sendTestButton")}
            </Button>
            {sendError ? (
              <p className="text-xs text-destructive" role="alert">
                {sendError}
              </p>
            ) : null}
          </div>
        </section>
        <section className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm font-medium text-foreground">
            {t("emailTemplates.sampleData")}
          </p>
          <div className="mt-3 space-y-3">
            {detail.variables.map((variable) => (
              <div className="space-y-1" key={variable.name}>
                <Label
                  className="font-mono text-xs"
                  htmlFor={`sample-${variable.name}`}
                >
                  {variable.name}
                </Label>
                <Input
                  className="h-8 text-xs"
                  id={`sample-${variable.name}`}
                  maxLength={2000}
                  onChange={(event) =>
                    setSample((all) => ({
                      ...all,
                      [variable.name]: event.target.value,
                    }))
                  }
                  value={sample[variable.name] ?? ""}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

function VersionsPanel({
  target,
  language,
  canEdit,
  date,
  onRestored,
}: Readonly<{
  target: { eventKey: string; scope: EmailTemplateScope }
  language: string
  canEdit: boolean
  date: (value: string) => string
  onRestored: () => void
}>) {
  const { t } = useLocale()
  const versions = useListEmailTemplateVersionsQuery({ ...target, language })
  const [restore, restoreState] = useRestoreEmailTemplateVersionMutation()
  const [error, setError] = useState("")

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border/70 px-4 py-3">
        <History aria-hidden="true" className="size-4 text-muted-foreground" />
        <p className="text-sm font-medium text-foreground">
          {t("emailTemplates.tabVersions")}
        </p>
      </div>
      {error ? (
        <p className="px-4 pt-3 text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {versions.isLoading ? (
        <div aria-busy="true" className="space-y-2 p-4" role="status">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>
      ) : (versions.data ?? []).length === 0 ? (
        <p className="px-6 py-14 text-center text-sm text-muted-foreground">
          {t("emailTemplates.noVersions")}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <Table className="sm:min-w-[620px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-4">
                  {t("emailTemplates.version")}
                </TableHead>
                <TableHead className="hidden sm:table-cell">
                  {t("emailTemplates.subject")}
                </TableHead>
                <TableHead className="hidden sm:table-cell">
                  {t("emailTemplates.publishedBy")}
                </TableHead>
                <TableHead className="pr-4 text-right">
                  <span className="sr-only">{t("common.actions")}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {versions.data!.map((version) => (
                <TableRow key={version.version}>
                  <TableCell className="py-2.5 pl-4 tabular-nums">
                    v{version.version}
                    {version.isCurrent ? (
                      <Badge className="ml-2" variant="success">
                        {t("emailTemplates.current")}
                      </Badge>
                    ) : null}
                    {/* On a phone the secondary facts sit under the name instead of in columns that scroll away. */}
                    <span className="mt-1 block max-w-[220px] truncate text-xs text-muted-foreground sm:hidden">
                      {version.subject}
                    </span>
                    <span className="block text-xs text-muted-foreground sm:hidden">
                      {version.publishedBy ?? "—"} · {date(version.publishedAt)}
                    </span>
                  </TableCell>
                  <TableCell className="hidden max-w-[320px] truncate text-sm sm:table-cell">
                    {version.subject}
                  </TableCell>
                  <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                    <span className="block text-foreground">
                      {version.publishedBy ?? "—"}
                    </span>
                    <span className="tabular-nums">
                      {date(version.publishedAt)}
                    </span>
                  </TableCell>
                  <TableCell className="pr-4 text-right">
                    {canEdit && !version.isCurrent ? (
                      <Button
                        disabled={restoreState.isLoading}
                        onClick={() =>
                          void restore({
                            ...target,
                            language,
                            version: version.version,
                          })
                            .unwrap()
                            .then(onRestored, (problem: unknown) =>
                              setError(
                                getApiErrorMessage(
                                  problem,
                                  t("emailTemplates.saveFailed")
                                )
                              )
                            )
                        }
                        size="sm"
                        type="button"
                        variant="ghost"
                      >
                        <RotateCcw aria-hidden="true" />
                        {t("emailTemplates.restoreToDraft")}
                      </Button>
                    ) : null}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </section>
  )
}
