"use client"

import { useState } from "react"
import { Eye, History, RotateCcw } from "lucide-react"
import {
  Badge,
  Button,
  Input,
  Label,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useGetEmailLayoutQuery,
  useListEmailLayoutVersionsQuery,
  usePreviewEmailLayoutMutation,
  useRestoreEmailLayoutMutation,
  useSaveEmailLayoutMutation,
} from "@trungpq15/lumora-core-web/features/emailSettings/api/emailSettingsApi"
import { EmailSettingsSection } from "@trungpq15/lumora-core-web/features/emailSettings/components/emailSettingsSection"
import {
  emailSettingsLimits,
  layoutProblem,
  type EmailLayout,
} from "@trungpq15/lumora-core-web/features/emailSettings/model/emailSettingsContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

const slotKeys: Readonly<Record<string, MessageKey>> = {
  body: "emailSettings.layout.slot.body",
  subject: "emailSettings.layout.slot.subject",
  preheader: "emailSettings.layout.slot.preheader",
  brand: "emailSettings.layout.slot.brand",
  workspace_name: "emailSettings.layout.slot.workspaceName",
  accent_color: "emailSettings.layout.slot.accentColor",
  support_email: "emailSettings.layout.slot.supportEmail",
  footer: "emailSettings.layout.slot.footer",
  language: "emailSettings.layout.slot.language",
  privacy_url: "emailSettings.layout.slot.privacyUrl",
  terms_url: "emailSettings.layout.slot.termsUrl",
}

/** The platform layout every email is placed in (CAN_MANAGE_EMAIL_TEMPLATE_DEFAULTS). */
export function EmailLayoutPanel() {
  const { t } = useLocale()
  const layout = useGetEmailLayoutQuery()
  if (layout.isLoading)
    return (
      <div aria-busy="true" className="space-y-2" role="status">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  if (layout.isError || !layout.data)
    return (
      <p className="text-sm text-destructive" role="alert">
        {getApiErrorMessage(layout.error, t("emailSettings.layout.loadFailed"))}
      </p>
    )
  return <LayoutEditor key={layout.data.version} layout={layout.data} />
}

function LayoutEditor({ layout }: Readonly<{ layout: EmailLayout }>) {
  const { locale, t } = useLocale()
  const [html, setHtml] = useState(layout.html)
  const [note, setNote] = useState("")
  const [save, saveState] = useSaveEmailLayoutMutation()
  const [restore, restoreState] = useRestoreEmailLayoutMutation()
  const [render, renderState] = usePreviewEmailLayoutMutation()
  const [preview, setPreview] = useState<string | null>(null)
  const [previewError, setPreviewError] = useState("")
  const versions = useListEmailLayoutVersionsQuery(undefined, {
    skip: !layout.canManage,
  })
  const slotNames = layout.slots.map((slot) => slot.name)
  const problem = layoutProblem(html, slotNames)
  const changed = html !== layout.html
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))

  async function showPreview() {
    if (problem) return
    try {
      setPreview((await render(html).unwrap()).html)
      setPreviewError("")
    } catch (error: unknown) {
      setPreviewError(
        getApiErrorMessage(error, t("emailSettings.layout.previewFailed"))
      )
    }
  }

  async function submit() {
    if (problem) return
    try {
      const saved = await save({ html, note: note.trim() || null }).unwrap()
      notify.success(
        fillMessage(t("emailSettings.layout.saved"), { version: saved.version })
      )
    } catch (error: unknown) {
      notify.error(
        getApiErrorMessage(error, t("emailSettings.layout.saveFailed"))
      )
    }
  }

  async function restoreVersion(version: number) {
    try {
      const restored = await restore(version).unwrap()
      notify.success(
        fillMessage(t("emailSettings.layout.restored"), {
          version: restored.version,
        })
      )
    } catch (error: unknown) {
      notify.error(
        getApiErrorMessage(error, t("emailSettings.layout.saveFailed"))
      )
    }
  }

  return (
    <div className="space-y-4">
      <EmailSettingsSection
        actions={
          <Badge variant="muted">
            {layout.version === 0
              ? t("emailSettings.layout.builtIn")
              : fillMessage(t("emailSettings.layout.version"), {
                  version: layout.version,
                })}
          </Badge>
        }
        description={t("emailSettings.layout.description")}
        id="email-layout"
        title={t("emailSettings.layout.title")}
      >
        <div className="grid gap-4 xl:grid-cols-2">
          <div className="min-w-0 space-y-3">
            <Label htmlFor="email-layout-html">
              {t("emailSettings.layout.html")}
            </Label>
            <Textarea
              aria-describedby="email-layout-problem"
              aria-invalid={problem !== null}
              className="min-h-[26rem] font-mono text-xs leading-5"
              id="email-layout-html"
              maxLength={emailSettingsLimits.layout}
              onChange={(event) => setHtml(event.target.value)}
              readOnly={!layout.canManage}
              spellCheck={false}
              value={html}
            />
            <p
              className={`text-xs ${problem ? "text-destructive" : "text-muted-foreground"}`}
              id="email-layout-problem"
            >
              {problem
                ? t(`emailSettings.layout.problem.${problem}`)
                : t("emailSettings.layout.ok")}
            </p>
            <div>
              <p className="mb-1.5 text-xs font-medium text-foreground">
                {t("emailSettings.layout.slots")}
              </p>
              <ul className="grid gap-1 sm:grid-cols-2">
                {layout.slots.map((slot) => (
                  <li className="text-xs text-muted-foreground" key={slot.name}>
                    <code className="rounded bg-muted px-1 py-0.5 font-mono text-foreground">{`{{${slot.name}}}`}</code>{" "}
                    {slotKeys[slot.name]
                      ? t(slotKeys[slot.name])
                      : slot.description}
                  </li>
                ))}
              </ul>
            </div>
            {layout.canManage ? (
              <div className="flex flex-wrap items-end gap-2 border-t border-border/70 pt-3">
                <div className="min-w-48 flex-1 space-y-1.5">
                  <Label htmlFor="email-layout-note">
                    {t("emailSettings.layout.note")}
                  </Label>
                  <Input
                    id="email-layout-note"
                    maxLength={emailSettingsLimits.layoutNote}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder={t("emailSettings.layout.notePlaceholder")}
                    value={note}
                  />
                </div>
                <Button
                  disabled={!changed}
                  onClick={() => setHtml(layout.html)}
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  {t("emailSettings.layout.discard")}
                </Button>
                <Button
                  disabled={!changed || problem !== null}
                  loading={saveState.isLoading}
                  onClick={() => void submit()}
                  size="sm"
                  type="button"
                >
                  {t("emailSettings.layout.save")}
                </Button>
              </div>
            ) : null}
          </div>
          <div className="min-w-0 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-foreground">
                {t("emailSettings.layout.preview")}
              </p>
              <Button
                disabled={problem !== null}
                loading={renderState.isLoading}
                onClick={() => void showPreview()}
                size="sm"
                type="button"
                variant="outline"
              >
                <Eye aria-hidden="true" />
                {t("emailSettings.layout.render")}
              </Button>
            </div>
            <div className="rounded-md border border-border bg-muted/40 p-3">
              {previewError ? (
                <p
                  className="p-6 text-center text-sm text-destructive"
                  role="alert"
                >
                  {previewError}
                </p>
              ) : preview === null ? (
                <p className="px-6 py-24 text-center text-sm text-muted-foreground">
                  {t("emailSettings.layout.previewEmpty")}
                </p>
              ) : (
                <iframe
                  className="block h-[30rem] w-full rounded border border-border bg-white"
                  sandbox=""
                  srcDoc={preview}
                  title={t("emailSettings.layout.preview")}
                />
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {t("emailSettings.layout.previewHint")}
            </p>
          </div>
        </div>
      </EmailSettingsSection>

      {layout.canManage ? (
        <EmailSettingsSection
          description={t("emailSettings.layout.versionsDescription")}
          id="email-layout-versions"
          title={t("emailSettings.layout.versions")}
        >
          {versions.isLoading ? (
            <Skeleton className="h-16 w-full" />
          ) : (
            <div className="overflow-x-auto rounded-md border border-border">
              <Table className="sm:min-w-[560px]">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-3">
                      {t("emailSettings.layout.versionColumn")}
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      {t("emailSettings.layout.note")}
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      {t("emailSettings.layout.savedBy")}
                    </TableHead>
                    <TableHead className="w-32 pr-3">
                      <span className="sr-only">{t("common.actions")}</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(versions.data ?? []).map((version) => (
                    <TableRow key={version.version}>
                      <TableCell className="pl-3 font-medium tabular-nums">
                        v{version.version}{" "}
                        {version.isCurrent ? (
                          <Badge className="ml-1" variant="success">
                            {t("emailSettings.layout.current")}
                          </Badge>
                        ) : null}
                        {/* On a phone the secondary facts sit under the name instead of in columns that scroll away. */}
                        <span className="mt-1 block text-xs font-normal text-muted-foreground sm:hidden">
                          {version.note ?? "—"} · {version.createdBy ?? "—"} ·{" "}
                          {date(version.createdAt)}
                        </span>
                      </TableCell>
                      <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                        {version.note ?? "—"}
                      </TableCell>
                      <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                        <span className="block">
                          {version.createdBy ?? "—"}
                        </span>
                        <span className="block tabular-nums">
                          {date(version.createdAt)}
                        </span>
                      </TableCell>
                      <TableCell className="pr-3 text-right">
                        {!version.isCurrent ? (
                          <Button
                            disabled={restoreState.isLoading}
                            onClick={() => void restoreVersion(version.version)}
                            size="sm"
                            type="button"
                            variant="outline"
                          >
                            <History aria-hidden="true" />
                            {t("emailSettings.layout.restore")}
                          </Button>
                        ) : null}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow>
                    <TableCell className="pl-3 font-medium">
                      {t("emailSettings.layout.builtIn")}
                      <span className="mt-1 block text-xs font-normal text-muted-foreground sm:hidden">
                        {t("emailSettings.layout.builtInNote")}
                      </span>
                    </TableCell>
                    <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                      {t("emailSettings.layout.builtInNote")}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell" />
                    <TableCell className="pr-3 text-right">
                      {layout.version !== 0 ? (
                        <Button
                          disabled={restoreState.isLoading}
                          onClick={() => void restoreVersion(0)}
                          size="sm"
                          type="button"
                          variant="outline"
                        >
                          <RotateCcw aria-hidden="true" />
                          {t("emailSettings.layout.restore")}
                        </Button>
                      ) : null}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          )}
        </EmailSettingsSection>
      ) : null}
    </div>
  )
}
