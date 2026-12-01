"use client"

import { useCallback, useState } from "react"

/** Decides when a conversation view stays mounted and when it starts over. */
export type ConversationIdentity = Readonly<{
  /** The saved session the route shows now; null for a new conversation. */
  sessionId: string | null
  /** The saved session the view opened with; stays null in a view that created its own session. */
  openedSessionId: string | null
  /** The session this view created, whose address it takes over. */
  createdSessionId: string | null
  /** Changes when the view has to start over. */
  revision: number
}>

export function openConversation(
  sessionId: string | null
): ConversationIdentity {
  return {
    sessionId,
    openedSessionId: sessionId,
    createdSessionId: null,
    revision: 0,
  }
}

/** A new conversation moving to the address of the session it just created is the same view; any other change is not. */
export function showSession(
  current: ConversationIdentity,
  sessionId: string | null
): ConversationIdentity {
  if (sessionId === current.sessionId) return current
  if (current.sessionId === null && sessionId === current.createdSessionId)
    return { ...current, sessionId }
  return {
    sessionId,
    openedSessionId: sessionId,
    createdSessionId: null,
    revision: current.revision + 1,
  }
}

/** The saved session a thread address (`/c/{id}`) names, if the path is one. */
export function threadIdFromPath(pathname: string): string | null {
  return /^\/c\/([^/?#]+)/.exec(pathname)?.[1] ?? null
}

export function useConversationIdentity(sessionId: string | null) {
  const [identity, setIdentity] = useState(() => openConversation(sessionId))
  const next = showSession(identity, sessionId)
  if (next !== identity) setIdentity(next)
  /** Call before changing the address to the new session's. */
  const keepFor = useCallback(
    (createdSessionId: string) =>
      setIdentity((current) => ({ ...current, createdSessionId })),
    []
  )
  return {
    openedSessionId: next.openedSessionId,
    revision: next.revision,
    keepFor,
  }
}
