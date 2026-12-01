"use client"

import { useState } from "react"
import { ExternalLink, Send, Undo2 } from "lucide-react"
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
  MarkdownEditor,
  Skeleton,
  Switch,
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
import { HelpMarkdown } from "@trungpq15/lumora-core-web/features/helpCenter/components/helpMarkdown"
import {
  useDiscardLegalDraftMutation,
  useGetLegalAdminQuery,
  useListLegalVersionsQuery,
  usePublishLegalDocumentMutation,
  useSaveLegalDraftMutation,
} from "@trungpq15/lumora-core-web/features/legal/api/legalApi"
import {
  LegalDocumentKind,
  legalLimits,
  legalSlugs,
  legalTitleKeys,
  type LegalAdmin,
  type LegalLanguage,
} from "@trungpq15/lumora-core-web/features/legal/model/legalContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import {
  localeNames,
  type Locale,
} from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

const kinds = [LegalDocumentKind.Terms, LegalDocumentKind.Privacy] as const

/** Platform admins edit the Terms of Use and Privacy Policy per language and publish them as versions. */
export function LegalAdminPage() {
  const { t } = useLocale()
  const [kind, setKind] = useState<LegalDocumentKind>(LegalDocumentKind.Terms)
  return (
    <div className="w-full">
      <PageHeading title={t("nav.legal")} />
      <p className="mb-4 max-w-3xl text-sm text-muted-foreground">
        {t("legal.admin.intro")}
      </p>
      <Tabs
        className="gap-0"
        onValueChange={(value) => setKind(value as LegalDocumentKind)}
        value={kind}
      >
        <TabsList className="mb-4">
          {kinds.map((item) => (
            <TabsTrigger key={item} value={item}>
              {t(legalTitleKeys[item])}
            </TabsTrigger>
          ))}
        </TabsList>
        {kinds.map((item) => (
          <TabsContent key={item} value={item}>
            <LegalDocumentEditor kind={item} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

function LegalDocumentEditor({ kind }: Readonly<{ kind: LegalDocumentKind }>) {
  const { locale, t } = useLocale()
  const admin = useGetLegalAdminQuery(kind)
  const versions = useListLegalVersionsQuery(kind)
  const [publishing, setPublishing] = useState(false)
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))

  if (admin.isLoading) return <Skeleton className="h-96 w-full" />
  if (admin.isError || !admin.data) {
    return (
      <p className="text-sm text-destructive" role="alert">
        {getApiErrorMessage(admin.error, t("legal.loadFailed"))}
      </p>
    )
  }
  const data = admin.data
  const drafts = data.languages.filter((language) => language.hasDraft)

  return (
    <div className="space-y-4">
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 sm:px-5">
        <div className="text-sm">
          <p className="font-medium text-foreground">
            {data.version === 0
              ? t("legal.builtInVersion")
              : fillMessage(t("legal.admin.currentVersion"), {
                  version: data.version,
                })}
            {data.publishedAt ? (
              <span className="font-normal text-muted-foreground">
                {" "}
                · {date(data.publishedAt)}
              </span>
            ) : null}
          </p>
          <p className="text-xs text-muted-foreground">
            {drafts.length > 0
              ? fillMessage(t("legal.admin.draftLanguages"), {
                  languages: drafts
                    .map(
                      (language) =>
                        localeNames[language.language as Locale] ??
                        language.language
                    )
                    .join(", "),
                })
              : t("legal.admin.noDrafts")}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            nativeButton={false}
            render={
              <a href={`/${legalSlugs[kind]}`} rel="noopener" target="_blank" />
            }
            size="sm"
            variant="outline"
          >
            <ExternalLink aria-hidden="true" />
            {t("legal.admin.viewPublic")}
          </Button>
          <Button
            disabled={drafts.length === 0}
            onClick={() => setPublishing(true)}
            size="sm"
          >
            <Send aria-hidden="true" />
            {t("legal.admin.publish")}
          </Button>
        </div>
      </section>

      <Tabs className="gap-0" defaultValue={locale}>
        <TabsList className="mb-3 max-w-full justify-start overflow-x-auto">
          {data.languages.map((language) => (
            <TabsTrigger
              className="gap-1.5"
              key={language.language}
              value={language.language}
            >
              {localeNames[language.language as Locale] ?? language.language}
              {language.hasDraft ? (
                <span
                  aria-label={t("legal.admin.hasDraft")}
                  className="size-1.5 rounded-full bg-warning"
                />
              ) : null}
            </TabsTrigger>
          ))}
        </TabsList>
        {data.languages.map((language) => (
          <TabsContent key={language.language} value={language.language}>
            <LanguageEditor
              key={`${language.language}-${language.draftUpdatedAt ?? data.version}`}
              kind={kind}
              language={language}
            />
          </TabsContent>
        ))}
      </Tabs>

      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <header className="border-b border-border/70 px-4 py-3 sm:px-5">
          <h2 className="text-sm font-semibold">{t("legal.admin.versions")}</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t("legal.admin.versionsHint")}
          </p>
        </header>
        {versions.data && versions.data.length > 0 ? (
          <div className="overflow-x-auto">
            <Table className="sm:min-w-[640px]">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-4 sm:pl-5">
                    {t("legal.admin.version")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("legal.admin.note")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("legal.admin.acceptance")}
                  </TableHead>
                  <TableHead className="pr-4 sm:pr-5">
                    {t("legal.admin.published")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {versions.data.map((version) => (
                  <TableRow key={version.version}>
                    <TableCell className="pl-4 font-medium tabular-nums sm:pl-5">
                      v{version.version}{" "}
                      {version.isCurrent ? (
                        <Badge className="ml-1" variant="success">
                          {t("legal.admin.current")}
                        </Badge>
                      ) : null}
                    </TableCell>
                    <TableCell className="hidden max-w-72 whitespace-normal text-xs text-muted-foreground sm:table-cell">
                      {version.note ?? "—"}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {version.requiresAcceptance ? (
                        <Badge variant="warning">
                          {t("legal.admin.askedAgain")}
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {t("legal.admin.notAsked")}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="pr-4 text-xs text-muted-foreground sm:pr-5">
                      <span className="block">
                        {version.publishedBy ?? "—"}
                      </span>
                      <span className="block tabular-nums">
                        {date(version.publishedAt)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <p className="px-5 py-8 text-center text-sm text-muted-foreground">
            {t("legal.admin.noVersions")}
          </p>
        )}
      </section>

      {publishing ? (
        <PublishDialog
          admin={data}
          kind={kind}
          onClose={() => setPublishing(false)}
        />
      ) : null}
    </div>
  )
}

function LanguageEditor({
  kind,
  language,
}: Readonly<{ kind: LegalDocumentKind; language: LegalLanguage }>) {
  const { t } = useLocale()
  const [title, setTitle] = useState(language.title)
  const [body, setBody] = useState(language.body)
  const [save, saveState] = useSaveLegalDraftMutation()
  const [discard, discardState] = useDiscardLegalDraftMutation()
  const changed = title !== language.title || body !== language.body
  const valid =
    title.trim().length > 0 &&
    title.length <= legalLimits.title &&
    body.trim().length > 0
  const id = `legal-${kind}-${language.language}`

  async function submit() {
    try {
      await save({
        kind,
        language: language.language,
        title: title.trim(),
        body,
      }).unwrap()
      notify.success(t("legal.admin.draftSaved"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("legal.admin.saveFailed")))
    }
  }

  return (
    <section className="space-y-3 rounded-lg border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={language.hasDraft ? "warning" : "muted"}>
          {t(language.hasDraft ? "legal.admin.draft" : "legal.admin.published")}
        </Badge>
        {language.hasDraft && language.draftUpdatedBy ? (
          <span className="text-xs text-muted-foreground">
            {language.draftUpdatedBy}
          </span>
        ) : null}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-title`}>{t("legal.admin.title")}</Label>
        <Input
          id={`${id}-title`}
          maxLength={legalLimits.title}
          onChange={(event) => setTitle(event.target.value)}
          value={title}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-body`}>{t("legal.admin.body")}</Label>
        <MarkdownEditor
          heightClassName="min-h-[28rem]"
          hint={t("legal.admin.markdownHint")}
          id={`${id}-body`}
          maxLength={legalLimits.body}
          onChange={setBody}
          renderPreview={(markdown) => <HelpMarkdown content={markdown} />}
          value={body}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          disabled={!changed || !valid}
          loading={saveState.isLoading}
          onClick={() => void submit()}
          size="sm"
        >
          {t("legal.admin.saveDraft")}
        </Button>
        {changed ? (
          <Button
            onClick={() => {
              setTitle(language.title)
              setBody(language.body)
            }}
            size="sm"
            variant="ghost"
          >
            {t("legal.admin.undoChanges")}
          </Button>
        ) : null}
        {language.hasDraft && !changed ? (
          <Button
            loading={discardState.isLoading}
            onClick={() => void discard({ kind, language: language.language })}
            size="sm"
            variant="outline"
          >
            <Undo2 aria-hidden="true" />
            {t("legal.admin.discardDraft")}
          </Button>
        ) : null}
      </div>
    </section>
  )
}

function PublishDialog({
  kind,
  admin,
  onClose,
}: Readonly<{
  kind: LegalDocumentKind
  admin: LegalAdmin
  onClose: () => void
}>) {
  const { t } = useLocale()
  const [note, setNote] = useState("")
  const [requiresAcceptance, setRequiresAcceptance] = useState(false)
  const [publish, state] = usePublishLegalDocumentMutation()
  const [error, setError] = useState("")
  const languages = admin.languages
    .filter((language) => language.hasDraft)
    .map(
      (language) =>
        localeNames[language.language as Locale] ?? language.language
    )

  async function submit() {
    try {
      const published = await publish({
        kind,
        note: note.trim() || null,
        requiresAcceptance,
      }).unwrap()
      notify.success(
        fillMessage(t("legal.admin.publishedToast"), {
          version: published.version,
        })
      )
      onClose()
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("legal.admin.publishFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !state.isLoading) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {fillMessage(t("legal.admin.publishTitle"), {
              version: admin.version + 1,
            })}
          </DialogTitle>
          <DialogDescription>
            {fillMessage(t("legal.admin.publishDescription"), {
              languages: languages.join(", "),
            })}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label htmlFor="legal-publish-note">{t("legal.admin.note")}</Label>
          <Textarea
            className="min-h-20"
            id="legal-publish-note"
            maxLength={legalLimits.note}
            onChange={(event) => setNote(event.target.value)}
            placeholder={t("legal.admin.notePlaceholder")}
            value={note}
          />
        </div>
        <div className="flex items-start justify-between gap-4 rounded-md border border-border p-3">
          <div>
            <Label htmlFor="legal-publish-accept">
              {t("legal.admin.askAgain")}
            </Label>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {t("legal.admin.askAgainHint")}
            </p>
          </div>
          <Switch
            checked={requiresAcceptance}
            id="legal-publish-accept"
            onCheckedChange={setRequiresAcceptance}
          />
        </div>
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={state.isLoading}
            onClick={onClose}
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button loading={state.isLoading} onClick={() => void submit()}>
            {t("legal.admin.publish")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
