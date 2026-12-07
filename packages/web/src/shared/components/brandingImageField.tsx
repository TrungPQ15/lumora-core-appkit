"use client"

import { useRef, useState, type ReactNode } from "react"
import { ImageUp, RefreshCw, Trash2 } from "lucide-react"
import { Button, Input } from "@trungpq15/lumora-core-web/components/controls"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  BrandingImageError,
  brandingImageTypes,
  prepareBrandingImage,
  type BrandingImageKind,
} from "@trungpq15/lumora-core-web/shared/lib/brandingImage"

/** Upload, replace or remove a logo or avatar; the preview is whatever the caller shows for the current image. */
export function BrandingImageField({
  kind,
  label,
  preview,
  hasImage,
  disabled = false,
  onUpload,
  onRemove,
}: Readonly<{
  kind: BrandingImageKind
  label: string
  preview: ReactNode
  hasImage: boolean
  disabled?: boolean
  onUpload: (image: Blob) => Promise<unknown>
  onRemove: () => Promise<unknown>
}>) {
  const { t } = useLocale()
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState<"upload" | "remove" | null>(null)
  const [error, setError] = useState("")

  async function choose(file: File | undefined) {
    if (!file) return
    setError("")
    let image: Blob
    try {
      image = await prepareBrandingImage(file, kind)
    } catch (problem: unknown) {
      setError(
        t(
          problem instanceof BrandingImageError && problem.problem === "size"
            ? "branding.tooLarge"
            : "branding.unsupported"
        )
      )
      return
    }
    setBusy("upload")
    try {
      await onUpload(image)
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("branding.uploadFailed")))
    } finally {
      setBusy(null)
    }
  }

  async function remove() {
    setError("")
    setBusy("remove")
    try {
      await onRemove()
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("branding.removeFailed")))
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      {preview}
      <div className="min-w-0 space-y-1.5">
        <div className="flex flex-wrap gap-2">
          <Input
            accept={brandingImageTypes.join(",")}
            aria-label={label}
            className="hidden"
            disabled={disabled || busy !== null}
            onChange={(event) => {
              void choose(event.target.files?.[0])
              event.target.value = ""
            }}
            ref={input}
            type="file"
          />
          <Button
            disabled={disabled || busy !== null}
            onClick={() => input.current?.click()}
            size="sm"
            type="button"
            variant="outline"
          >
            {busy === "upload" ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : (
              <ImageUp aria-hidden="true" />
            )}
            {t(hasImage ? "branding.replace" : "branding.upload")}
          </Button>
          {hasImage ? (
            <Button
              className="text-muted-foreground hover:text-destructive"
              disabled={disabled || busy !== null}
              onClick={() => void remove()}
              size="sm"
              type="button"
              variant="ghost"
            >
              {busy === "remove" ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : (
                <Trash2 aria-hidden="true" />
              )}
              {t("branding.remove")}
            </Button>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">
          {t(kind === "avatar" ? "branding.avatarHint" : "branding.logoHint")}
        </p>
        {error ? (
          <p className="text-xs text-destructive" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  )
}
