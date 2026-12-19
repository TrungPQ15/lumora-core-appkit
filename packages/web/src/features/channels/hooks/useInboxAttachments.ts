"use client"

import { useMemo } from "react"
import {
  useChatAttachmentDrafts,
  type ChatAttachmentDownloads,
} from "@trungpq15/lumora-core-web/features/agentChat"
import {
  useCreateInboxAttachmentMutation,
  useDeleteInboxAttachmentMutation,
  useGetInboxAttachmentLinkMutation,
  useVerifyInboxAttachmentMutation,
} from "@trungpq15/lumora-core-web/features/channels/api/channelsApi"

/**
 * Files a person attaches to a reply (2026-12-19), uploaded like chat attachments: granted, uploaded by the browser,
 * then verified by the API before they can be sent.
 */
export function useInboxAttachments(
  conversationId: string,
  onError: (message: string) => void
) {
  const [create] = useCreateInboxAttachmentMutation()
  const [verify] = useVerifyInboxAttachmentMutation()
  const [remove] = useDeleteInboxAttachmentMutation()
  return useChatAttachmentDrafts(
    {
      create: (file) => create({ conversationId, body: file }).unwrap(),
      verify: (attachmentId) =>
        verify({ conversationId, attachmentId }).unwrap(),
      remove: async (attachmentId) => {
        await remove({ conversationId, attachmentId }).unwrap()
      },
    },
    onError
  )
}

/** Opens the kept files of a conversation (the customer's, the agent's or a person's) through short-lived links. */
export function useInboxAttachmentDownloads(
  conversationId: string
): ChatAttachmentDownloads {
  const [link, state] = useGetInboxAttachmentLinkMutation()
  return useMemo(
    () => ({
      scope: conversationId,
      loading: state.isLoading,
      download: (attachmentId: string) =>
        link({ conversationId, attachmentId }).unwrap(),
    }),
    [conversationId, link, state.isLoading]
  )
}
