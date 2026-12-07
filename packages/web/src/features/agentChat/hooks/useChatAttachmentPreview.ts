"use client"

import { useEffect, useMemo, useState } from "react"
import type {
  ChatAttachment,
  ChatAttachmentContent,
} from "@trungpq15/lumora-ai-sdk"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type Preview = { url: string; name: string }

// Only these are shown in the page (as <img>); every other file is saved, never opened as a page of this app.
const previewTypes = ["image/jpeg", "image/png", "image/webp"]

/**
 * A blob: link made here runs in the app's own origin, so a saved file gets a neutral type: an HTML or SVG file the
 * browser opened anyway (download attribute ignored) would otherwise run script as the app.
 */
function savedBlob(bytes: Uint8Array<ArrayBuffer>) {
  return new Blob([bytes], { type: "application/octet-stream" })
}

/** Saves downloaded file content (base64 bytes) under its file name. */
export function saveChatFile(content: ChatAttachmentContent) {
  const bytes = Uint8Array.from(atob(content.bytes), (character) =>
    character.charCodeAt(0)
  )
  saveObjectUrl(URL.createObjectURL(savedBlob(bytes)), content.fileName)
}

function saveObjectUrl(url: string, fileName: string) {
  const link = document.createElement("a")
  link.href = url
  link.download = fileName
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
type DownloadScope = {
  key: string
  active: boolean
  request: number
  previewUrl: string | null
}

/** Opens message files: images preview inline, other files download. `scopeKey` (agent or group) resets state when it changes. */
export function useChatAttachmentPreview(
  scopeKey: string,
  download: (attachmentId: string) => Promise<ChatAttachmentContent>
) {
  const { t } = useLocale()
  const scope = useMemo<DownloadScope>(
    () => ({ key: scopeKey, active: false, request: 0, previewUrl: null }),
    [scopeKey]
  )
  const [state, setState] = useState<{
    scope: DownloadScope
    preview: Preview | null
    error: string
  }>({
    scope,
    preview: null,
    error: "",
  })

  useEffect(() => {
    scope.active = true
    return () => {
      scope.active = false
      ++scope.request
      if (scope.previewUrl) URL.revokeObjectURL(scope.previewUrl)
      scope.previewUrl = null
    }
  }, [scope])

  async function open(item: ChatAttachment) {
    const request = ++scope.request
    const isCurrent = () => scope.active && scope.request === request
    setState((current) => ({
      scope,
      preview: current.scope === scope ? current.preview : null,
      error: "",
    }))
    try {
      const content = await download(item.id)
      if (!isCurrent()) return
      const bytes = Uint8Array.from(atob(content.bytes), (character) =>
        character.charCodeAt(0)
      )
      const preview = previewTypes.includes(content.contentType)
      const url = URL.createObjectURL(
        preview
          ? new Blob([bytes], { type: content.contentType })
          : savedBlob(bytes)
      )
      if (preview) {
        if (scope.previewUrl) URL.revokeObjectURL(scope.previewUrl)
        scope.previewUrl = url
        setState({ scope, preview: { url, name: item.fileName }, error: "" })
      } else {
        saveObjectUrl(url, item.fileName)
      }
    } catch (failure: unknown) {
      if (isCurrent())
        setState((current) => ({
          ...current,
          scope,
          error: getApiErrorMessage(failure, t("chat.downloadFailed")),
        }))
    }
  }

  function close() {
    ++scope.request
    if (scope.previewUrl) URL.revokeObjectURL(scope.previewUrl)
    scope.previewUrl = null
    setState({ scope, preview: null, error: "" })
  }

  return {
    open,
    close,
    preview: state.scope === scope ? state.preview : null,
    error: state.scope === scope ? state.error : "",
  }
}
