"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type {
  AgentGroupConversation,
  AgentGroupConversationState,
  AgentGroupMessage,
  AgentGroupRun,
} from "@trungpq15/lumora-ai-sdk"
import {
  agentWorkspaceApi,
  useLazyGetAgentGroupStateQuery,
  useLazyListAgentGroupMessagesQuery,
  useRetryAgentGroupRunMutation,
  useSendAgentGroupMessageMutation,
  useStopAgentGroupRunMutation,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/api/agentWorkspaceApi"
import {
  groupMessagePageSize,
  groupLivePollIntervalMs,
  groupPollDelay,
  isGroupRunActive,
  latestGroupSequence,
  mergeGroupMessages,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupMessages"
import { ApiTag } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { useAppDispatch } from "@trungpq15/lumora-core-web/shared/store/hooks"

export enum GroupConversationLoad {
  Loading = "loading",
  Ready = "ready",
  Failed = "failed",
}

type ConversationSnapshot = Readonly<{
  conversation: AgentGroupConversation | null
  messages: readonly AgentGroupMessage[]
  run: AgentGroupRun | null
}>

type StateUpdate = Readonly<{
  conversation?: AgentGroupConversation
  messages?: readonly AgentGroupMessage[]
  /** `undefined` keeps the current run (a nudge returns no run); `null` means the server has no run. */
  run?: AgentGroupRun | null
}>

const emptySnapshot: ConversationSnapshot = {
  conversation: null,
  messages: [],
  run: null,
}

/**
 * Loads one group conversation, merges new messages by sequence and polls `state` only while the latest run is
 * Queued/Running. A conversation created by the first send is adopted in place instead of being reloaded.
 */
export function useGroupConversation(
  groupId: string,
  initialConversationId: string | null,
  onCreated: (conversationId: string) => void
) {
  const dispatch = useAppDispatch()
  const [conversationId, setConversationId] = useState(initialConversationId)
  const [snapshot, setSnapshot] = useState(emptySnapshot)
  const [load, setLoad] = useState(
    initialConversationId
      ? GroupConversationLoad.Loading
      : GroupConversationLoad.Ready
  )
  const [loadError, setLoadError] = useState<unknown>(null)
  const [reloadToken, setReloadToken] = useState(0)
  const [olderCursor, setOlderCursor] = useState<string | null>(null)
  const [olderLoading, setOlderLoading] = useState(false)
  const [olderError, setOlderError] = useState<unknown>(null)
  const [pollFailing, setPollFailing] = useState(false)
  const [refreshToken, setRefreshToken] = useState(0)
  const handledRefreshRef = useRef(0)
  const lastSequenceRef = useRef(0)
  const runActiveRef = useRef(false)
  const failedSendRef = useRef<{ key: string; clientRequestId: string } | null>(
    null
  )
  const [listMessages] = useLazyListAgentGroupMessagesQuery()
  const [getState] = useLazyGetAgentGroupStateQuery()
  const [sendMessage, sendState] = useSendAgentGroupMessageMutation()
  const [stopRun, stopState] = useStopAgentGroupRunMutation()
  const [retryRun, retryState] = useRetryAgentGroupRunMutation()

  const apply = useCallback(
    (update: StateUpdate) => {
      if (update.messages?.length) {
        lastSequenceRef.current = Math.max(
          lastSequenceRef.current,
          latestGroupSequence(update.messages)
        )
      }
      if (update.run !== undefined) {
        const wasActive = runActiveRef.current
        runActiveRef.current = isGroupRunActive(update.run)
        if (wasActive && !runActiveRef.current) {
          dispatch(
            agentWorkspaceApi.util.invalidateTags([
              { type: ApiTag.AgentGroupConversations, id: groupId },
            ])
          )
        }
      }
      setSnapshot((current) => ({
        conversation: update.conversation ?? current.conversation,
        messages: update.messages
          ? mergeGroupMessages(current.messages, update.messages)
          : current.messages,
        run: update.run === undefined ? current.run : update.run,
      }))
    },
    [dispatch, groupId]
  )

  const applyState = useCallback(
    (state: AgentGroupConversationState) => {
      apply({
        conversation: state.conversation,
        messages: state.messages,
        run: state.run,
      })
    },
    [apply]
  )

  useEffect(() => {
    if (!initialConversationId) return
    // Lazy queries share in-flight requests by cache key, so cleanup ignores stale results instead of aborting:
    // an abort would also reject the remounted effect's identical request (React Strict Mode runs effects twice).
    let cancelled = false
    void (async () => {
      try {
        const page = await listMessages({
          groupId,
          conversationId: initialConversationId,
          pageSize: groupMessagePageSize,
        }).unwrap()
        if (cancelled) return
        const state = await getState({
          groupId,
          conversationId: initialConversationId,
          afterSequence: latestGroupSequence(page.items),
        }).unwrap()
        if (cancelled) return
        apply({ messages: [...page.items].reverse() })
        applyState(state)
        setOlderCursor(page.nextCursor)
        setLoad(GroupConversationLoad.Ready)
      } catch (error: unknown) {
        if (cancelled) return
        setLoadError(error)
        setLoad(GroupConversationLoad.Failed)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [
    apply,
    applyState,
    getState,
    groupId,
    initialConversationId,
    listMessages,
    reloadToken,
  ])

  const runActive = isGroupRunActive(snapshot.run)
  useEffect(() => {
    const refreshPending = refreshToken !== handledRefreshRef.current
    if (
      !conversationId ||
      load !== GroupConversationLoad.Ready ||
      (!runActive && !refreshPending)
    )
      return
    let cancelled = false
    let failures = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    const tick = async () => {
      handledRefreshRef.current = refreshToken
      try {
        const state = await getState({
          groupId,
          conversationId,
          afterSequence: lastSequenceRef.current,
        }).unwrap()
        if (cancelled) return
        failures = 0
        setPollFailing(false)
        applyState(state)
      } catch {
        if (cancelled) return
        failures += 1
        setPollFailing(true)
      }
      if (!cancelled && runActiveRef.current) {
        timer = setTimeout(
          () => void tick(),
          failures > 0 ? groupPollDelay(failures) : groupLivePollIntervalMs
        )
      }
    }
    // A send triggers one immediate refresh; an active run keeps polling at the live interval, backing off on failures.
    timer = setTimeout(
      () => void tick(),
      refreshPending && !runActive ? 0 : groupLivePollIntervalMs
    )
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [
    applyState,
    conversationId,
    getState,
    groupId,
    load,
    refreshToken,
    runActive,
  ])

  const reload = useCallback(() => {
    setLoad(GroupConversationLoad.Loading)
    setLoadError(null)
    setReloadToken((token) => token + 1)
  }, [])

  const loadOlder = useCallback(async () => {
    if (!conversationId || !olderCursor || olderLoading) return
    setOlderLoading(true)
    setOlderError(null)
    try {
      const page = await listMessages({
        groupId,
        conversationId,
        cursor: olderCursor,
        pageSize: groupMessagePageSize,
      }).unwrap()
      apply({ messages: [...page.items].reverse() })
      setOlderCursor(page.nextCursor)
    } catch (error: unknown) {
      setOlderError(error)
    } finally {
      setOlderLoading(false)
    }
  }, [apply, conversationId, groupId, listMessages, olderCursor, olderLoading])

  const send = useCallback(
    async (
      message: string,
      targetAgentId?: string,
      attachmentIds: readonly string[] = []
    ) => {
      const key = `${conversationId ?? "new"}\n${targetAgentId ?? ""}\n${attachmentIds.join(",")}\n${message.trim()}`
      // Resending the same failed text reuses its idempotency key so a lost response cannot duplicate the message.
      const clientRequestId =
        failedSendRef.current?.key === key
          ? failedSendRef.current.clientRequestId
          : crypto.randomUUID()
      try {
        const response = await sendMessage({
          groupId,
          conversationId,
          message,
          clientRequestId,
          ...(targetAgentId ? { targetAgentId } : {}),
          ...(attachmentIds.length
            ? { attachmentIds: [...attachmentIds] }
            : {}),
        }).unwrap()
        failedSendRef.current = null
        apply({
          conversation: response.conversation,
          messages: [response.message],
          run: response.run ?? undefined,
        })
        if (!conversationId) {
          setConversationId(response.conversation.id)
          onCreated(response.conversation.id)
        }
        setRefreshToken((token) => token + 1)
      } catch (error: unknown) {
        failedSendRef.current = { key, clientRequestId }
        throw error
      }
    },
    [apply, conversationId, groupId, onCreated, sendMessage]
  )

  const stop = useCallback(async () => {
    const run = snapshot.run
    if (!conversationId || !run) return
    apply({
      run: await stopRun({ groupId, conversationId, runId: run.id }).unwrap(),
    })
  }, [apply, conversationId, groupId, snapshot.run, stopRun])

  const retry = useCallback(async () => {
    const run = snapshot.run
    if (!conversationId || !run) return
    apply({
      run: await retryRun({ groupId, conversationId, runId: run.id }).unwrap(),
    })
  }, [apply, conversationId, groupId, retryRun, snapshot.run])

  const setConversation = useCallback(
    (conversation: AgentGroupConversation) => apply({ conversation }),
    [apply]
  )

  return {
    conversationId,
    conversation: snapshot.conversation,
    setConversation,
    messages: snapshot.messages,
    run: snapshot.run,
    load,
    loadError,
    reload,
    olderCursor,
    olderLoading,
    olderError,
    loadOlder,
    pollFailing,
    send,
    sending: sendState.isLoading,
    stop,
    stopping: stopState.isLoading,
    retry,
    retrying: retryState.isLoading,
  } as const
}
