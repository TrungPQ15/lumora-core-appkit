"use client"

import { useRef } from "react"
import { Button, Input } from "@trungpq15/lumora-core-web/components/controls"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type FilePickerProps = Readonly<{
  id: string
  accept?: string
  file: File | null
  disabled?: boolean
  onChange: (file: File | null) => void
}>

/**
 * A file field in the app's own language and look: a button that opens the picker, then the chosen name.
 * The browser's native "Choose File / No file chosen" text follows the browser language, not the app's.
 */
export function FilePicker({
  id,
  accept,
  file,
  disabled,
  onChange,
}: FilePickerProps) {
  const { t } = useLocale()
  const input = useRef<HTMLInputElement>(null)

  return (
    <div className="relative flex h-9 min-w-0 items-center gap-2 overflow-hidden rounded-lg border border-input bg-background pr-3 pl-1">
      <Input
        accept={accept}
        className="sr-only"
        disabled={disabled}
        id={id}
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        ref={input}
        tabIndex={-1}
        type="file"
      />
      <Button
        disabled={disabled}
        onClick={() => input.current?.click()}
        size="sm"
        type="button"
        variant="ghost"
      >
        {t("common.chooseFile")}
      </Button>
      <span className="min-w-0 truncate text-sm text-muted-foreground">
        {file?.name ?? t("common.noFileChosen")}
      </span>
    </div>
  )
}
