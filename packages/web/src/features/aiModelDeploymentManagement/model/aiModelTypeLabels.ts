import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

import { AiModelType } from "./aiModelDeploymentContracts"

/** The message that names each model type wherever the catalog shows one. */
export const aiModelTypeLabelKeys: Readonly<Record<AiModelType, MessageKey>> = {
  [AiModelType.Chat]: "aiModels.type.chat",
  [AiModelType.Embedding]: "aiModels.type.embedding",
  [AiModelType.Image]: "aiModels.type.image",
  [AiModelType.Transcription]: "aiModels.type.transcription",
  [AiModelType.TextToSpeech]: "aiModels.type.textToSpeech",
  [AiModelType.RealtimeAudio]: "aiModels.type.realtimeAudio",
  [AiModelType.Moderation]: "aiModels.type.moderation",
}
