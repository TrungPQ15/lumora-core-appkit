"use client"

import Link from "next/link"
import { useState } from "react"
import { Languages, RefreshCw } from "lucide-react"
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
  Switch,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { translatorNotAssignedCode } from "@trungpq15/lumora-core-web/features/aiTranslation/api/aiTranslationApi"
import {
  getApiErrorMessage,
  normalizeApiError,
} from "@trungpq15/lumora-core-web/shared/api/apiError"
import {
  localeNames,
  type Locale,
} from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** Whether the signed-in person may translate with AI (CAN_USE_AI_TRANSLATION). */
export function useCanTranslateWithAi(): boolean {
  return hasPermission(useAuthSession(), PermissionCode.TranslationUse)
}

/** The "Translate with AI" button the editors place next to their languages. */
export function AiTranslateButton({
  onClick,
  disabled,
  label,
}: Readonly<{ onClick: () => void; disabled?: boolean; label?: string }>) {
  const { t } = useLocale()
  return (
    <Button
      disabled={disabled}
      onClick={onClick}
      size="sm"
      type="button"
      variant="outline"
    >
      <Languages aria-hidden="true" />
      {label ?? t("aiTranslation.button")}
    </Button>
  )
}

function isNotAssigned(error: unknown) {
  const normalized = normalizeApiError(error)
  return (
    normalized.errorCode === translatorNotAssignedCode ||
    normalized.code === translatorNotAssignedCode
  )
}

/**
 * Choose the languages to translate into (2026-11-28). The editor decides what is translated and what happens to the
 * result (email templates keep drafts; forms fill their fields); this dialog only asks and reports.
 */
export function AiTranslateDialog({
  source,
  languages,
  defaultTargets,
  description,
  replaceHint,
  onTranslate,
  onClose,
}: Readonly<{
  source: Locale
  /** Every language the content can have (the source is left out). */
  languages: readonly Locale[]
  defaultTargets: readonly Locale[]
  description: string
  replaceHint: string
  /** Translates; resolves when done (the editor shows its own result) and rejects with the API error. */
  onTranslate: (targets: Locale[], replace: boolean) => Promise<void>
  onClose: () => void
}>) {
  const { t } = useLocale()
  const choices = languages.filter((language) => language !== source)
  const [targets, setTargets] = useState<Locale[]>(() =>
    choices.filter((language) => defaultTargets.includes(language))
  )
  const [replace, setReplace] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<unknown>(null)

  async function run() {
    setBusy(true)
    setError(null)
    try {
      await onTranslate(targets, replace)
      onClose()
    } catch (problem: unknown) {
      setError(problem)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !busy) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("aiTranslation.title")}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <p className="text-sm text-foreground">
          {t("aiTranslation.from").replace("{language}", localeNames[source])}
        </p>
        <fieldset className="space-y-2">
          <legend className="mb-1 text-sm font-medium text-foreground">
            {t("aiTranslation.into")}
          </legend>
          {choices.map((language) => (
            <label
              className="flex cursor-pointer items-center gap-2.5 text-sm"
              htmlFor={`ai-translate-${language}`}
              key={language}
            >
              <Checkbox
                checked={targets.includes(language)}
                disabled={busy}
                id={`ai-translate-${language}`}
                onCheckedChange={(checked: boolean) =>
                  setTargets((current) =>
                    checked
                      ? [...current, language]
                      : current.filter((item) => item !== language)
                  )
                }
              />
              {localeNames[language]}
            </label>
          ))}
        </fieldset>
        <div className="flex items-start justify-between gap-4 rounded-md border border-border bg-muted/30 px-3 py-2.5">
          <div className="min-w-0">
            <Label
              className="text-sm font-medium"
              htmlFor="ai-translate-replace"
            >
              {t("aiTranslation.replace")}
            </Label>
            <p className="text-xs leading-5 text-muted-foreground">
              {replaceHint}
            </p>
          </div>
          <Switch
            checked={replace}
            disabled={busy}
            id="ai-translate-replace"
            onCheckedChange={setReplace}
          />
        </div>
        {busy ? (
          <p aria-live="polite" className="text-xs text-muted-foreground">
            {t("aiTranslation.working")}
          </p>
        ) : null}
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {isNotAssigned(error) ? (
              <>
                {t("aiTranslation.notAssigned")}{" "}
                <Link
                  className="font-medium underline"
                  href="/settings?section=agents"
                >
                  {t("aiTranslation.assign")}
                </Link>
              </>
            ) : (
              getApiErrorMessage(error, t("aiTranslation.failed"))
            )}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={busy}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={busy || targets.length === 0}
            onClick={() => void run()}
            type="button"
          >
            {busy ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : (
              <Languages aria-hidden="true" />
            )}
            {t("aiTranslation.translate")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
