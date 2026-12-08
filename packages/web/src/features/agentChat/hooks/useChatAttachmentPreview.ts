"use client"

import { useEffect, useMemo, useState } from "react"
import type {
  ChatAttachment,
  ChatAttachmentLink,
} from "@trungpq15/lumora-ai-sdk"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type Preview = { url: string; name: string }

// Only these are shown in the page (as <img>); every other file is saved, never opened as a page of this app.
const previewTypes = ["image/jpeg", "image/png", "image/webp"]

/**
 * Saves a file through its short-lived read link. The link points at storage, another origin, and storage sends the
 * file as an attachment under its own name, so the browser saves it rather than opening it in this app.
 */
export function saveChatFile(link: ChatAttachmentLink) {
  const anchor = document.createElement("a")
  anchor.href = link.url
  anchor.download = link.fileName
  anchor.rel = "noopener"
  anchor.click()
}

type DownloadScope = {
  key: string
  active: boolean
  request: number
}

/** Opens message files: images preview inline, other files download. `scopeKey` (agent or group) resets state when it changes. */
export function useChatAttachmentPreview(
  scopeKey: string,
  download: (attachmentId: string) => Promise<ChatAttachmentLink>
) {
  const { t } = useLocale()
  const scope = useMemo<DownloadScope>(
    () => ({ key: scopeKey, active: false, request: 0 }),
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
      const link = await download(item.id)
      if (!isCurrent()) return
      if (previewTypes.includes(link.contentType))
        setState({
          scope,
          preview: { url: link.url, name: item.fileName },
          error: "",
        })
      else saveChatFile(link)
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
    setState({ scope, preview: null, error: "" })
  }

  return {
    open,
    close,
    preview: state.scope === scope ? state.preview : null,
    error: state.scope === scope ? state.error : "",
  }
}
