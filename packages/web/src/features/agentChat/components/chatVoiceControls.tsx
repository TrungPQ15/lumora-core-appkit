"use client"

import { useEffect, useRef, useState } from "react"
import {
  AudioLines,
  LoaderCircle,
  Mic,
  MicOff,
  RotateCcw,
  Square,
  X,
} from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  VoiceFailure,
  VoicePhase,
  type VoiceSnapshot,
} from "@trungpq15/lumora-core-web/features/agentChat/model/realtimeVoiceConversation"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

const statuses: Record<VoicePhase, MessageKey> = {
  [VoicePhase.Off]: "chat.voice.start",
  [VoicePhase.Connecting]: "chat.voice.connecting",
  [VoicePhase.Listening]: "chat.voice.listening",
  [VoicePhase.Speaking]: "chat.voice.speaking",
  [VoicePhase.Thinking]: "chat.voice.thinking",
  [VoicePhase.LookingUp]: "chat.voice.lookingUp",
  [VoicePhase.Muted]: "chat.voice.muted",
  [VoicePhase.Error]: "chat.voice.error",
}
const failures: Record<VoiceFailure, MessageKey> = {
  [VoiceFailure.Unsupported]: "chat.voice.unsupported",
  [VoiceFailure.Permission]: "chat.voice.permission",
  [VoiceFailure.Device]: "chat.voice.device",
  [VoiceFailure.Network]: "chat.voice.network",
  [VoiceFailure.Playback]: "chat.voice.playback",
  [VoiceFailure.Unavailable]: "chat.voice.unavailable",
  [VoiceFailure.AgentNotReady]: "chat.voice.agentNotReady",
  [VoiceFailure.ProviderUnavailable]: "chat.voice.providerUnavailable",
  [VoiceFailure.UsageLimit]: "chat.voice.usageLimit",
}

// The person agreed on this browser to what happens to their voice; asked again only when the wording's version changes.
const consentStorageKey = "lumora-voice-consent"
const consentVersion = "2"

function hasConsented(): boolean {
  try {
    return window.localStorage.getItem(consentStorageKey) === consentVersion
  } catch {
    return false
  }
}

function rememberConsent() {
  try {
    window.localStorage.setItem(consentStorageKey, consentVersion)
  } catch {}
}

/** Voice entry point next to Send; the first time, says what happens to the voice before starting. */
export function ChatVoiceButton({
  consent,
  disabled,
  onStart,
}: Readonly<{
  consent: string
  disabled: boolean
  onStart: () => void
}>) {
  const { t } = useLocale()
  const [confirming, setConfirming] = useState(false)
  return (
    <>
      <Button
        aria-label={t("chat.voice.start")}
        className="rounded-full text-muted-foreground hover:text-foreground"
        data-testid="chat-voice-start"
        disabled={disabled}
        onClick={() => {
          if (hasConsented()) onStart()
          else setConfirming(true)
        }}
        size="icon"
        title={t("chat.voice.start")}
        type="button"
        variant="ghost"
      >
        <AudioLines aria-hidden="true" className="size-[18px]" />
      </Button>
      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{t("chat.voice.title")}</DialogTitle>
            <DialogDescription>{consent}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => setConfirming(false)}
              type="button"
              variant="ghost"
            >
              {t("chat.cancel")}
            </Button>
            <Button
              data-testid="chat-voice-consent"
              disabled={disabled}
              onClick={() => {
                rememberConsent()
                setConfirming(false)
                onStart()
              }}
              type="button"
            >
              <Mic className="size-4" />
              {t("chat.voice.start")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

/** Live voice state shown over the composer while a voice conversation is active. */
export function ChatVoicePanel({
  snapshot,
  retryDisabled = false,
  onRetry,
  onMute,
  onInterrupt,
  onExit,
}: Readonly<{
  snapshot: VoiceSnapshot
  retryDisabled?: boolean
  onRetry: () => void
  onMute: () => void
  onInterrupt: () => void
  onExit: () => void
}>) {
  const { t } = useLocale()
  const panelRef = useRef<HTMLElement>(null)
  const live =
    snapshot.phase === VoicePhase.Listening ||
    snapshot.phase === VoicePhase.Speaking
  const working =
    snapshot.phase === VoicePhase.Connecting ||
    snapshot.phase === VoicePhase.Thinking ||
    snapshot.phase === VoicePhase.LookingUp

  // The control that opened the panel is now covered, so focus moves into the panel.
  useEffect(() => panelRef.current?.focus(), [])

  return (
    <section
      aria-label={t("chat.voice.title")}
      className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2 outline-none"
      data-phase={snapshot.phase}
      data-testid="chat-voice-panel"
      ref={panelRef}
      tabIndex={-1}
    >
      <div
        aria-hidden="true"
        className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
      >
        {live && !snapshot.muted ? (
          <span className="absolute inset-0 rounded-full bg-primary/20 motion-safe:animate-ping" />
        ) : null}
        {working ? (
          <LoaderCircle className="size-5 motion-safe:animate-spin" />
        ) : snapshot.muted ? (
          <MicOff className="size-5" />
        ) : (
          <AudioLines className="size-5" />
        )}
      </div>
      <div className="max-h-full min-w-0 flex-1 overflow-y-auto">
        <p aria-live="polite" className="text-sm font-medium" role="status">
          {t(statuses[snapshot.phase])}
        </p>
        {snapshot.transcript ? (
          <p
            className="line-clamp-2 break-words text-xs text-muted-foreground"
            data-testid="chat-voice-transcript"
          >
            {snapshot.transcript}
          </p>
        ) : null}
        {snapshot.failure ? (
          <p className="text-xs text-destructive" role="alert">
            {t(failures[snapshot.failure])}
          </p>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {snapshot.phase === VoicePhase.Error ? (
          <Button
            aria-label={t("chat.retry")}
            disabled={
              retryDisabled || snapshot.failure === VoiceFailure.Unsupported
            }
            onClick={onRetry}
            size="icon"
            title={t("chat.retry")}
            type="button"
            variant="ghost"
          >
            <RotateCcw className="size-4" />
          </Button>
        ) : (
          <Button
            aria-label={t(
              snapshot.muted ? "chat.voice.unmute" : "chat.voice.mute"
            )}
            aria-pressed={snapshot.muted}
            onClick={onMute}
            size="icon"
            title={t(snapshot.muted ? "chat.voice.unmute" : "chat.voice.mute")}
            type="button"
            variant={snapshot.muted ? "secondary" : "ghost"}
          >
            {snapshot.muted ? (
              <MicOff className="size-4" />
            ) : (
              <Mic className="size-4" />
            )}
          </Button>
        )}
        {snapshot.phase === VoicePhase.Speaking ? (
          <Button
            aria-label={t("chat.voice.interrupt")}
            onClick={onInterrupt}
            size="icon"
            title={t("chat.voice.interrupt")}
            type="button"
            variant="ghost"
          >
            <Square className="size-3.5 fill-current" />
          </Button>
        ) : null}
        <Button
          aria-label={t("chat.voice.exit")}
          data-testid="chat-voice-exit"
          onClick={onExit}
          size="icon"
          title={t("chat.voice.exit")}
          type="button"
          variant="secondary"
        >
          <X className="size-4" />
        </Button>
      </div>
    </section>
  )
}
