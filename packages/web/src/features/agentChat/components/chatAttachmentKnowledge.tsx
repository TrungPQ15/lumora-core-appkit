"use client"

import { useState } from "react"
import { BookPlus } from "lucide-react"
import type { ChatAttachment } from "@trungpq15/lumora-ai-sdk"
import { Button } from "@trungpq15/lumora-core-web/components/controls"
import { useAddChatAttachmentToKnowledgeMutation } from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

// Types agent knowledge accepts (2026-12-16: images, spreadsheets, PowerPoint and JSON too); the backend checks the
// type, the user's access and the file again.
const knowledgeTypes: ReadonlySet<string> = new Set([
  "application/pdf",
  "text/plain",
  "text/markdown",
  "application/json",
  "text/csv",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
])

export function canAddToKnowledge(
  attachment: Pick<ChatAttachment, "contentType">
): boolean {
  return knowledgeTypes.has(attachment.contentType)
}

/** Promotes files attached in this chat to the agent's knowledge; the files are not uploaded again (Phase 6). */
export function ChatAttachmentKnowledge({
  agentId,
  attachments,
}: Readonly<{ agentId: string; attachments: readonly ChatAttachment[] }>) {
  const { t } = useLocale()
  const [promote, state] = useAddChatAttachmentToKnowledgeMutation()
  const [done, setDone] = useState<ReadonlySet<string>>(new Set())
  const [notice, setNotice] = useState<{
    tone: "error" | "info"
    text: string
  } | null>(null)
  const eligible = attachments.filter(canAddToKnowledge)
  if (eligible.length === 0) return null

  async function add(item: ChatAttachment) {
    setNotice(null)
    try {
      await promote({ agentId, attachmentId: item.id }).unwrap()
      setDone((current) => new Set([...current, item.id]))
      setNotice({
        tone: "info",
        text: fillMessage(t("chat.knowledge.added"), { name: item.fileName }),
      })
    } catch (error: unknown) {
      setNotice({
        tone: "error",
        text: getApiErrorMessage(error, t("chat.knowledge.failed")),
      })
    }
  }

  return (
    <div className="mt-1 flex flex-wrap items-center gap-2">
      {eligible.map((item) => (
        <Button
          aria-label={fillMessage(t("chat.knowledge.addNamed"), {
            name: item.fileName,
          })}
          disabled={state.isLoading || done.has(item.id)}
          key={item.id}
          onClick={() => void add(item)}
          size="sm"
          variant="ghost"
        >
          <BookPlus aria-hidden="true" className="size-4" />
          {done.has(item.id)
            ? t("chat.knowledge.inKnowledge")
            : t("chat.knowledge.add")}
        </Button>
      ))}
      {notice ? (
        <p
          className={`text-xs ${notice.tone === "error" ? "text-destructive" : "text-muted-foreground"}`}
          role={notice.tone === "error" ? "alert" : "status"}
        >
          {notice.text}
        </p>
      ) : null}
    </div>
  )
}
