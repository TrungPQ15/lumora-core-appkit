"use client"

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react"
import { createFoundryVoiceAudio } from "@trungpq15/lumora-core-web/features/agentChat/model/foundryVoiceAudio"
import {
  VoiceConversation,
  VoiceFailure,
  VoicePhase,
} from "@trungpq15/lumora-core-web/features/agentChat/model/realtimeVoiceConversation"
import { useCreateAgentVoiceTicketMutation } from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"

export function useVoiceConversation(
  agentId: string,
  onSession: (sessionId: string) => void,
  onTranscript: (role: "user" | "assistant", text: string) => void
) {
  const [createVoiceTicket] = useCreateAgentVoiceTicketMutation()
  const [controller] = useState(
    () => new VoiceConversation(createFoundryVoiceAudio)
  )
  const ticketRequestRef = useRef<ReturnType<typeof createVoiceTicket> | null>(
    null
  )
  const startGenerationRef = useRef(0)
  const snapshot = useSyncExternalStore(
    controller.subscribe,
    controller.getSnapshot,
    controller.getSnapshot
  )
  const onSessionLatest = useEffectEvent(onSession)
  const onTranscriptLatest = useEffectEvent(onTranscript)

  const stop = () => {
    startGenerationRef.current++
    ticketRequestRef.current?.abort()
    ticketRequestRef.current = null
    controller.stop()
  }
  const stopLatest = useEffectEvent(stop)

  useEffect(() => {
    const disconnect = controller.connect({
      session: (sessionId) => onSessionLatest(sessionId),
      transcript: (role, text) => onTranscriptLatest(role, text),
    })
    const hide = () => {
      if (document.hidden) stopLatest()
    }
    const leave = () => stopLatest()
    document.addEventListener("visibilitychange", hide)
    window.addEventListener("pagehide", leave)
    return () => {
      document.removeEventListener("visibilitychange", hide)
      window.removeEventListener("pagehide", leave)
      stopLatest()
      disconnect()
    }
  }, [controller])

  async function start(requestedAgentId: string) {
    stop()
    controller.prepareStart()
    const generation = ++startGenerationRef.current
    const request = createVoiceTicket(requestedAgentId)
    ticketRequestRef.current = request
    try {
      const { ticket } = await request.unwrap()
      if (generation !== startGenerationRef.current) return
      ticketRequestRef.current = null
      await controller.start(requestedAgentId, ticket)
    } catch {
      if (generation === startGenerationRef.current)
        controller.fail(VoiceFailure.Network)
    } finally {
      if (ticketRequestRef.current === request) ticketRequestRef.current = null
    }
  }

  return {
    ...snapshot,
    active: snapshot.phase !== VoicePhase.Off,
    agentId,
    controller,
    start,
    stop,
  }
}
