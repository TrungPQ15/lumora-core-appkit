"use client"

import { useMemo } from "react"
import {
  useChatAttachmentDrafts,
  type ChatAttachmentDownloads,
} from "@trungpq15/lumora-core-web/features/agentChat"
import {
  useCreateAgentGroupAttachmentMutation,
  useDeleteAgentGroupAttachmentMutation,
  useDownloadAgentGroupAttachmentMutation,
  useVerifyAgentGroupAttachmentMutation,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/api/agentWorkspaceApi"

/** Draft files for the next group message; a file added before the first send is bound to the conversation it creates. */
export function useGroupAttachments(
  groupId: string,
  conversationId: string | null,
  onError: (message: string) => void
) {
  const [create] = useCreateAgentGroupAttachmentMutation()
  const [verify] = useVerifyAgentGroupAttachmentMutation()
  const [remove] = useDeleteAgentGroupAttachmentMutation()
  return useChatAttachmentDrafts(
    {
      create: (file) =>
        create({ groupId, body: { ...file, conversationId } }).unwrap(),
      verify: (attachmentId) => verify({ groupId, attachmentId }).unwrap(),
      remove: async (attachmentId) => {
        await remove({ groupId, attachmentId }).unwrap()
      },
    },
    onError
  )
}

export function useGroupAttachmentDownloads(
  groupId: string
): ChatAttachmentDownloads {
  const [download, state] = useDownloadAgentGroupAttachmentMutation()
  return useMemo(
    () => ({
      scope: groupId,
      loading: state.isLoading,
      download: (attachmentId: string) =>
        download({ groupId, attachmentId }).unwrap(),
    }),
    [download, groupId, state.isLoading]
  )
}
