export enum VoicePhase {
  Off = "off",
  Connecting = "connecting",
  Listening = "listening",
  Speaking = "speaking",
  /** Waiting for replies before speaking (group voice); realtime voice never reports it. */
  Thinking = "thinking",
  /** The agent is looking something up (knowledge, data) before it answers. */
  LookingUp = "lookingUp",
  Muted = "muted",
  Error = "error",
}

export enum VoiceFailure {
  Unsupported = "unsupported",
  Permission = "permission",
  Device = "device",
  Network = "network",
  Playback = "playback",
  /** Voice is not set up for this organization or agent. */
  Unavailable = "unavailable",
  AgentNotReady = "agentNotReady",
  ProviderUnavailable = "providerUnavailable",
  /** The plan's chat allowance is used up: the call was refused, or ended after the reply that used it up. */
  UsageLimit = "usageLimit",
}

export enum VoiceServerFailureCode {
  VoiceUnavailable = "VoiceUnavailable",
  AgentNotReady = "AgentNotReady",
  ProviderUnavailable = "ProviderUnavailable",
  /** Close reason when the call is refused before it starts. */
  UsageLimitReached = "UsageLimitReached",
  /** Error code when the allowance runs out during the call. */
  UsageLimitReachedEvent = "USAGE_LIMIT_REACHED",
}

export function mapVoiceServerFailure(code?: string): VoiceFailure {
  switch (code) {
    case VoiceServerFailureCode.VoiceUnavailable:
      return VoiceFailure.Unavailable
    case VoiceServerFailureCode.AgentNotReady:
      return VoiceFailure.AgentNotReady
    case VoiceServerFailureCode.ProviderUnavailable:
      return VoiceFailure.ProviderUnavailable
    case VoiceServerFailureCode.UsageLimitReached:
    case VoiceServerFailureCode.UsageLimitReachedEvent:
      return VoiceFailure.UsageLimit
    default:
      return VoiceFailure.Network
  }
}

export interface VoiceSnapshot {
  phase: VoicePhase
  muted: boolean
  transcript: string
  failure?: VoiceFailure
}

export interface VoiceAudioConnection {
  setMuted(muted: boolean): void
  interrupt(): void
  stop(): void
}

export interface VoiceAudio {
  connect(
    agentId: string,
    ticket: string,
    callbacks: {
      connected: () => void
      session: (sessionId: string) => void
      transcript: (role: "user" | "assistant", text: string) => void
      phase: (phase: VoicePhase) => void
      failed: (failure: VoiceFailure) => void
    }
  ): Promise<VoiceAudioConnection>
}

export class VoiceConversation {
  private snapshot: VoiceSnapshot = {
    phase: VoicePhase.Off,
    muted: false,
    transcript: "",
  }
  private subscribers = new Set<() => void>()
  private generation = 0
  private connection: VoiceAudioConnection | undefined
  private handlers:
    | {
        session: (sessionId: string) => void
        transcript: (role: "user" | "assistant", text: string) => void
      }
    | undefined

  constructor(private createAudio: () => VoiceAudio) {}

  getSnapshot = () => this.snapshot
  subscribe = (subscriber: () => void) => {
    this.subscribers.add(subscriber)
    return () => {
      this.subscribers.delete(subscriber)
    }
  }

  connect(handlers: NonNullable<VoiceConversation["handlers"]>) {
    this.handlers = handlers
    return () => {
      this.stop()
      this.handlers = undefined
    }
  }

  private update(patch: Partial<VoiceSnapshot>) {
    this.snapshot = { ...this.snapshot, ...patch }
    this.subscribers.forEach((subscriber) => subscriber())
  }

  prepareStart() {
    this.stop()
    this.update({
      phase: VoicePhase.Connecting,
      muted: false,
      transcript: "",
      failure: undefined,
    })
  }

  async start(agentId: string, ticket: string) {
    if (this.snapshot.phase !== VoicePhase.Connecting) this.prepareStart()
    const generation = this.generation
    try {
      const connection = await this.createAudio().connect(agentId, ticket, {
        connected: () => {
          if (generation === this.generation)
            this.update({ phase: VoicePhase.Listening })
        },
        session: (sessionId) => {
          if (generation === this.generation) this.handlers?.session(sessionId)
        },
        transcript: (role, text) => {
          if (generation !== this.generation) return
          this.update({ transcript: text })
          this.handlers?.transcript(role, text)
        },
        phase: (phase) => {
          if (generation === this.generation) this.update({ phase })
        },
        failed: (failure) => {
          if (generation === this.generation) this.fail(failure)
        },
      })
      if (generation !== this.generation) connection.stop()
      else this.connection = connection
    } catch (error: unknown) {
      if (generation === this.generation) this.fail(mapVoiceFailure(error))
    }
  }

  fail(failure: VoiceFailure) {
    this.generation++
    this.connection?.stop()
    this.connection = undefined
    this.update({ phase: VoicePhase.Error, failure })
  }

  stop = () => {
    this.generation++
    this.connection?.stop()
    this.connection = undefined
    this.update({
      phase: VoicePhase.Off,
      muted: false,
      transcript: "",
      failure: undefined,
    })
  }

  toggleMute = () => {
    const muted = !this.snapshot.muted
    this.connection?.setMuted(muted)
    this.update({
      muted,
      phase: muted ? VoicePhase.Muted : VoicePhase.Listening,
    })
  }

  interrupt = () => {
    this.connection?.interrupt()
    this.update({
      phase: this.snapshot.muted ? VoicePhase.Muted : VoicePhase.Listening,
    })
  }
}

function mapVoiceFailure(error: unknown): VoiceFailure {
  if (error instanceof DOMException) {
    if (error.name === "NotSupportedError") return VoiceFailure.Unsupported
    if (error.name === "NotAllowedError" || error.name === "SecurityError")
      return VoiceFailure.Permission
    if (error.name === "NotFoundError" || error.name === "OverconstrainedError")
      return VoiceFailure.Device
  }
  return VoiceFailure.Network
}
