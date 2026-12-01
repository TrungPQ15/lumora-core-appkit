"use client"

import { useRef, useState } from "react"
import { FileArchive, FolderGit2, RefreshCw, TriangleAlert } from "lucide-react"
import type { SkillPreview } from "@trungpq15/lumora-ai-sdk"
import {
  Badge,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useImportSkillsMutation,
  usePreviewSkillsMutation,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type Source = { gitHubUrl: string } | { file: File }

/**
 * Phase 21: import skill packages (folders with SKILL.md) from a public GitHub folder or a .zip/.skill file. A preview lists
 * the skills found, with their licence and bundled files; the chosen ones become plugins (importing again replaces them).
 */
export function SkillImportDialog({
  onClose,
}: Readonly<{ onClose: () => void }>) {
  const { t } = useLocale()
  const [url, setUrl] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<{
    source: Source
    result: SkillPreview
  } | null>(null)
  const [chosen, setChosen] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [runPreview, previewState] = usePreviewSkillsMutation()
  const [runImport, importState] = useImportSkillsMutation()
  const input = useRef<HTMLInputElement>(null)
  const busy = previewState.isLoading || importState.isLoading

  async function look(source: Source) {
    setError(null)
    setPreview(null)
    try {
      const result = await runPreview(source).unwrap()
      setPreview({ source, result })
      setChosen(
        result.skills.filter((skill) => !skill.error).map((skill) => skill.name)
      )
    } catch (failure) {
      setError(getApiErrorMessage(failure, t("skills.previewFailed")))
    }
  }

  async function importChosen() {
    if (!preview) return
    setError(null)
    try {
      const imported = await runImport({
        source: preview.source,
        names: chosen,
      }).unwrap()
      notify.success(
        fillMessage(t("skills.imported"), { count: imported.length })
      )
      onClose()
    } catch (failure) {
      setError(getApiErrorMessage(failure, t("skills.importFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("skills.importTitle")}</DialogTitle>
          <DialogDescription>{t("skills.importDescription")}</DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label htmlFor="skill-github">{t("skills.gitHubLabel")}</Label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              className="font-mono"
              id="skill-github"
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://github.com/owner/repository/tree/main/skills/name"
              type="url"
              value={url}
            />
            <Button
              disabled={busy || !url.trim()}
              onClick={() => void look({ gitHubUrl: url.trim() })}
              type="button"
            >
              {previewState.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : (
                <FolderGit2 aria-hidden="true" />
              )}
              {t("skills.preview")}
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>{t("skills.orUpload")}</span>
          <Input
            accept=".zip,.skill,application/zip"
            aria-label={t("skills.upload")}
            className="hidden"
            disabled={busy}
            onChange={(event) => {
              const picked = event.target.files?.[0] ?? null
              event.target.value = ""
              setFile(picked)
              if (picked) void look({ file: picked })
            }}
            ref={input}
            type="file"
          />
          <Button
            disabled={busy}
            onClick={() => input.current?.click()}
            size="sm"
            type="button"
            variant="outline"
          >
            <FileArchive aria-hidden="true" />
            {file ? file.name : t("skills.upload")}
          </Button>
        </div>
        <p className="flex items-start gap-2 rounded-md border border-border bg-muted/40 p-2.5 text-xs leading-5 text-muted-foreground">
          <TriangleAlert
            aria-hidden="true"
            className="mt-0.5 size-3.5 shrink-0"
          />
          {t("skills.trustHint")}
        </p>
        {preview ? (
          <section aria-label={t("skills.found")} className="space-y-2">
            <p className="text-sm font-medium">
              {fillMessage(t("skills.foundFrom"), {
                count: preview.result.skills.length,
                publisher: preview.result.publisher,
              })}
            </p>
            <ul className="space-y-2">
              {preview.result.skills.map((skill) => (
                <li
                  className="flex items-start gap-3 rounded-lg border border-border p-3"
                  key={skill.name}
                >
                  <Checkbox
                    checked={chosen.includes(skill.name)}
                    className="mt-0.5"
                    disabled={busy || Boolean(skill.error)}
                    onCheckedChange={(checked) =>
                      setChosen((current) =>
                        checked === true
                          ? [...current, skill.name]
                          : current.filter((name) => name !== skill.name)
                      )
                    }
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                      <code className="font-mono">{skill.name}</code>
                      {skill.exists ? (
                        <Badge variant="outline">{t("skills.replaces")}</Badge>
                      ) : null}
                      {skill.license ? (
                        <Badge variant="secondary">{skill.license}</Badge>
                      ) : null}
                    </p>
                    {skill.error ? (
                      <p className="text-xs text-destructive">{skill.error}</p>
                    ) : (
                      <p className="line-clamp-3 text-xs leading-5 text-muted-foreground">
                        {skill.description}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      {fillMessage(t("skills.files"), {
                        count: skill.fileCount,
                      })}
                      {skill.skipped.length
                        ? ` · ${fillMessage(t("skills.skipped"), { count: skill.skipped.length })}`
                        : ""}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button onClick={onClose} type="button" variant="outline">
            {t("common.cancel")}
          </Button>
          <Button
            disabled={busy || !preview || chosen.length === 0}
            onClick={() => void importChosen()}
            type="button"
          >
            {importState.isLoading ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : null}
            {fillMessage(t("skills.importCount"), { count: chosen.length })}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
