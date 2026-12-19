import { clientEnv } from "@trungpq15/lumora-core-web/shared/config/clientEnv"
import { currentLocale } from "@trungpq15/lumora-core-web/shared/i18n/currentLocale"
import {
  mapVoiceServerFailure,
  VoiceFailure,
  VoicePhase,
  type VoiceAudio,
} from "./realtimeVoiceConversation"

interface VoiceServerMessage {
  type:
    | "ConversationStarted"
    | "SessionReady"
    | "OutputAudioDelta"
    | "SpeechStarted"
    | "UserTranscript"
    | "AssistantTranscript"
    | "ResponseFinished"
    | "ToolStarted"
    | "Error"
  sessionId?: string
  text?: string
  audioBase64?: string
  itemId?: string
  contentIndex?: number
  responseStatus?:
    "Completed" | "Cancelled" | "Failed" | "Incomplete" | "Unknown"
  errorCode?: string
}

export function createFoundryVoiceAudio(): VoiceAudio {
  return {
    async connect(agentId, ticket, callbacks) {
      if (
        !window.isSecureContext ||
        !window.AudioContext ||
        !window.WebSocket ||
        !navigator.mediaDevices?.getUserMedia ||
        !window.AudioWorkletNode
      )
        throw new DOMException(
          "Realtime audio is unavailable in this browser.",
          "NotSupportedError"
        )

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      })
      let audioContext: AudioContext
      try {
        audioContext = new AudioContext({ sampleRate: 24_000 })
      } catch (error) {
        stream.getTracks().forEach((track) => track.stop())
        throw error
      }
      let worklet: AudioWorkletNode | undefined
      let source: MediaStreamAudioSourceNode | undefined
      let disposed = false
      let sessionReady = false
      let muted = false
      let responseFinished = false
      let nextPlaybackTime = 0
      let outputStartTime = 0
      let outputItemId: string | undefined
      let outputContentIndex: number | undefined
      let pendingAssistantTranscript = ""
      // A function call ends its response; the agent answers in the next one, so the lookup lasts until then.
      let lookingUp = false
      let toolResponsePending = false
      const playbackSources = new Set<AudioBufferSourceNode>()
      let processServerMessage: ((data: string) => void) | undefined
      const pendingServerMessages: string[] = []
      let pendingSocketCloseReason: string | undefined
      let rejectSocketOpen: ((error: Error) => void) | undefined
      let readinessTimeout: number | undefined
      const endpoint = new URL(clientEnv.apiBaseUrl, window.location.origin)
      endpoint.protocol = endpoint.protocol === "https:" ? "wss:" : "ws:"
      endpoint.pathname = `${endpoint.pathname.replace(/\/$/, "")}/agents/${encodeURIComponent(agentId)}/chat/voice`
      endpoint.search = ""
      const socket = new WebSocket(endpoint)
      const socketOpenPromise = new Promise<void>((resolve, reject) => {
        const timeout = window.setTimeout(
          () => rejectOpen(new Error("Voice connection timed out.")),
          15_000
        )
        const rejectOpen = (error: Error) => {
          window.clearTimeout(timeout)
          if (rejectSocketOpen === rejectOpen) rejectSocketOpen = undefined
          reject(error)
        }
        rejectSocketOpen = rejectOpen
        socket.onopen = () => {
          try {
            // The app's language picks speech recognition and the agent's voice.
            socket.send(
              JSON.stringify({
                type: "Authenticate",
                ticket,
                language: currentLocale(),
              })
            )
            window.clearTimeout(timeout)
            if (rejectSocketOpen === rejectOpen) rejectSocketOpen = undefined
            resolve()
          } catch (error) {
            rejectOpen(
              error instanceof Error
                ? error
                : new Error("Voice authentication failed.")
            )
          }
        }
      })
      void socketOpenPromise.catch(() => {})
      socket.onerror = () => {
        if (rejectSocketOpen) {
          const reject = rejectSocketOpen
          reject(new Error("Voice connection failed."))
        } else if (!disposed) {
          callbacks.failed(VoiceFailure.Network)
        }
      }
      socket.onclose = ({ reason }: CloseEvent) => {
        if (rejectSocketOpen) {
          pendingSocketCloseReason = reason
          const reject = rejectSocketOpen
          reject(new Error("Voice connection closed before setup completed."))
        } else if (processServerMessage) {
          callbacks.failed(mapVoiceServerFailure(reason))
        } else {
          pendingSocketCloseReason = reason
        }
      }
      socket.onmessage = ({ data }: MessageEvent<string>) => {
        if (typeof data !== "string") return
        if (processServerMessage) {
          processServerMessage(data)
          return
        }
        if (pendingServerMessages.length >= 64 || data.length > 100 * 1024) {
          callbacks.failed(VoiceFailure.Network)
          return
        }
        pendingServerMessages.push(data)
      }

      const waitingPhase = () =>
        muted
          ? VoicePhase.Muted
          : lookingUp
            ? VoicePhase.LookingUp
            : VoicePhase.Listening

      const stopPlayback = () => {
        for (const playback of playbackSources) {
          playback.onended = null
          try {
            playback.stop()
          } catch {}
          playback.disconnect()
        }
        playbackSources.clear()
        nextPlaybackTime = audioContext.currentTime
        outputStartTime = 0
        outputItemId = undefined
        outputContentIndex = undefined
        responseFinished = false
      }

      const cleanup = () => {
        if (disposed) return
        disposed = true
        socket.onopen = null
        socket.onmessage = null
        socket.onerror = null
        socket.onclose = null
        if (socket.readyState === WebSocket.OPEN) {
          socket.send(JSON.stringify({ type: "End" }))
          socket.close(1000, "Voice session ended")
        } else if (socket.readyState === WebSocket.CONNECTING) {
          socket.close()
        }
        worklet?.disconnect()
        source?.disconnect()
        stream.getTracks().forEach((track) => track.stop())
        stopPlayback()
        pendingServerMessages.length = 0
        if (readinessTimeout !== undefined)
          window.clearTimeout(readinessTimeout)
        void audioContext.close()
      }

      try {
        await audioContext.resume()
        await audioContext.audioWorklet.addModule("/pcm16-capture-worklet.js")
        await socketOpenPromise
        if (socket.readyState !== WebSocket.OPEN)
          throw new Error("Voice connection closed during setup.")

        source = audioContext.createMediaStreamSource(stream)
        worklet = new AudioWorkletNode(audioContext, "pcm16-capture")
        worklet.port.onmessage = ({ data }: MessageEvent<ArrayBuffer>) => {
          if (
            !disposed &&
            sessionReady &&
            !muted &&
            socket.readyState === WebSocket.OPEN &&
            socket.bufferedAmount < 128 * 1024
          )
            socket.send(data)
        }
        source.connect(worklet)
        worklet.connect(audioContext.destination)

        const playAudio = (
          base64: string,
          itemId?: string,
          contentIndex?: number
        ) => {
          const binary = atob(base64)
          const sampleCount = Math.floor(binary.length / 2)
          const samples = new Float32Array(sampleCount)
          const view = new DataView(
            Uint8Array.from(binary, (char) => char.charCodeAt(0)).buffer
          )
          for (let index = 0; index < sampleCount; index++)
            samples[index] = view.getInt16(index * 2, true) / 32768
          const buffer = audioContext.createBuffer(1, sampleCount, 24_000)
          buffer.copyToChannel(samples, 0)
          const playback = audioContext.createBufferSource()
          playback.buffer = buffer
          playback.connect(audioContext.destination)
          playbackSources.add(playback)
          const startAt = Math.max(audioContext.currentTime, nextPlaybackTime)
          playback.start(startAt)
          nextPlaybackTime = startAt + buffer.duration
          if (
            itemId &&
            (itemId !== outputItemId || contentIndex !== outputContentIndex)
          ) {
            outputItemId = itemId
            outputContentIndex = contentIndex
            outputStartTime = startAt
          }
          responseFinished = false
          playback.onended = () => {
            playbackSources.delete(playback)
            playback.disconnect()
            if (responseFinished && playbackSources.size === 0)
              callbacks.phase(waitingPhase())
          }
        }

        processServerMessage = (data) => {
          if (disposed) return
          let message: VoiceServerMessage
          try {
            message = JSON.parse(data) as VoiceServerMessage
          } catch {
            callbacks.failed(VoiceFailure.Network)
            return
          }
          switch (message.type) {
            case "SessionReady":
              sessionReady = true
              if (readinessTimeout !== undefined)
                window.clearTimeout(readinessTimeout)
              callbacks.connected()
              break
            case "ConversationStarted":
              if (message.sessionId) callbacks.session(message.sessionId)
              break
            case "OutputAudioDelta":
              if (message.audioBase64) {
                if (!toolResponsePending) lookingUp = false
                try {
                  playAudio(
                    message.audioBase64,
                    message.itemId,
                    message.contentIndex
                  )
                  callbacks.phase(VoicePhase.Speaking)
                } catch {
                  callbacks.failed(VoiceFailure.Playback)
                }
              }
              break
            case "SpeechStarted":
              stopPlayback()
              lookingUp = false
              toolResponsePending = false
              callbacks.phase(waitingPhase())
              break
            case "ToolStarted":
              lookingUp = true
              toolResponsePending = true
              if (playbackSources.size === 0) callbacks.phase(waitingPhase())
              break
            case "UserTranscript":
              if (message.text) callbacks.transcript("user", message.text)
              break
            case "AssistantTranscript":
              pendingAssistantTranscript = message.text ?? ""
              break
            case "ResponseFinished":
              if (
                message.responseStatus === "Completed" &&
                pendingAssistantTranscript
              )
                callbacks.transcript("assistant", pendingAssistantTranscript)
              pendingAssistantTranscript = ""
              responseFinished = true
              // The response that called a function is followed by the answer, unless it was cut short.
              if (toolResponsePending) {
                toolResponsePending = false
                if (message.responseStatus !== "Completed") lookingUp = false
              } else lookingUp = false
              if (playbackSources.size === 0) callbacks.phase(waitingPhase())
              break
            case "Error":
              callbacks.failed(mapVoiceServerFailure(message.errorCode))
              break
          }
        }
        readinessTimeout = window.setTimeout(() => {
          if (!sessionReady && !disposed) callbacks.failed(VoiceFailure.Network)
        }, 15_000)
        for (const message of pendingServerMessages.splice(0))
          processServerMessage(message)
        if (pendingSocketCloseReason !== undefined && !disposed)
          callbacks.failed(mapVoiceServerFailure(pendingSocketCloseReason))
        return {
          setMuted(value) {
            muted = value
            stream.getAudioTracks().forEach((track) => {
              track.enabled = !value
            })
          },
          interrupt() {
            if (
              socket.readyState === WebSocket.OPEN &&
              outputItemId &&
              outputContentIndex !== undefined
            ) {
              const heardMilliseconds = Math.max(
                0,
                Math.floor(
                  (Math.min(audioContext.currentTime, nextPlaybackTime) -
                    outputStartTime) *
                    1000
                )
              )
              socket.send(
                JSON.stringify({
                  type: "Truncate",
                  itemId: outputItemId,
                  contentIndex: outputContentIndex,
                  audioEndMilliseconds: heardMilliseconds,
                })
              )
            }
            stopPlayback()
            if (socket.readyState === WebSocket.OPEN)
              socket.send(JSON.stringify({ type: "Interrupt" }))
          },
          stop: cleanup,
        }
      } catch (error) {
        cleanup()
        if (error instanceof DOMException && error.name === "NotSupportedError")
          throw error
        throw error
      }
    },
  }
}
