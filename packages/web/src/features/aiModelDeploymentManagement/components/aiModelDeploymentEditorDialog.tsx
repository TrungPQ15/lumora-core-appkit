"use client"

import { useState, type SubmitEvent } from "react"
import { ChevronDown, RefreshCw, X } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import {
  useCreateAiModelDeploymentMutation,
  useUpdateAiModelDeploymentMutation,
} from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/api/aiModelDeploymentApi"
import {
  AiModelType,
  AiReasoningEffort,
  containsForbiddenMetadataKey,
  createAiModelDeploymentRequestSchema,
  updateAiModelDeploymentRequestSchema,
  type AiModelDeploymentDetails,
  type AiModelDeploymentId,
  type JsonValue,
} from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/model/aiModelDeploymentContracts"
import {
  isReasoningEffort,
  parsePrice,
  priceText,
  reasoningEfforts,
} from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/model/aiModelDeploymentPricing"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  readMetadataFlag,
  reasoningSummaryKey,
  writeMetadataFlag,
} from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/model/metadataFlags"

type EditorMode = "create" | "edit"

/** Chat and voice models are billed per token and may set a reasoning effort. */
function isPricedType(type: AiModelType): boolean {
  return type === AiModelType.Chat || type === AiModelType.RealtimeAudio
}

/** Agents take chat models and one voice model; "visible to admins" offers a model in the agent editor (2026-12-19). */
function isAgentModelType(type: AiModelType): boolean {
  return type === AiModelType.Chat || type === AiModelType.RealtimeAudio
}

type FormValues = {
  displayName: string
  type: AiModelType
  modelName: string
  deploymentName: string
  reasoningEffort: AiReasoningEffort | null
  inputPrice: string
  cachedInputPrice: string
  outputPrice: string
  cacheWritePrice: string
  audioInputPrice: string
  audioOutputPrice: string
  isDefault: boolean
  isEnabled: boolean
  isVisibleToAdmins: boolean
  metadata: string
}

// A new deployment starts empty (examples are placeholders) and is never default until the admin says so.
const emptyForm: FormValues = {
  displayName: "",
  type: AiModelType.Chat,
  modelName: "",
  deploymentName: "",
  reasoningEffort: null,
  inputPrice: "",
  cachedInputPrice: "",
  outputPrice: "",
  cacheWritePrice: "",
  audioInputPrice: "",
  audioOutputPrice: "",
  isDefault: false,
  isEnabled: true,
  isVisibleToAdmins: true,
  metadata: "",
}

function jsonText(value: JsonValue): string {
  return value === null ? "" : (JSON.stringify(value, null, 2) ?? "")
}

function getInitialFormValues(
  deployment: AiModelDeploymentDetails | undefined
): FormValues {
  if (!deployment) return { ...emptyForm }

  return {
    displayName: deployment.displayName,
    type: deployment.type,
    modelName: deployment.modelName,
    deploymentName: deployment.deploymentName,
    reasoningEffort: deployment.reasoningEffort,
    inputPrice: priceText(deployment.inputUsdPerMillionTokens),
    cachedInputPrice: priceText(deployment.cachedInputUsdPerMillionTokens),
    outputPrice: priceText(deployment.outputUsdPerMillionTokens),
    cacheWritePrice: priceText(deployment.cacheWriteUsdPerMillionTokens),
    audioInputPrice: priceText(deployment.audioInputUsdPerMillionTokens),
    audioOutputPrice: priceText(deployment.audioOutputUsdPerMillionTokens),
    isDefault: deployment.isDefault,
    isEnabled: deployment.isEnabled,
    isVisibleToAdmins: deployment.isVisibleToAdmins,
    metadata: jsonText(deployment.metadata),
  }
}

function isJsonValue(value: unknown): value is JsonValue {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  )
    return true
  if (Array.isArray(value)) return value.every(isJsonValue)
  if (typeof value !== "object") return false
  return Object.values(value).every(isJsonValue)
}

function parseJsonText(
  value: string,
  label: string,
  invalidMessage: string,
  secretMessage: string
): JsonValue {
  if (!value.trim()) return null

  let parsed: unknown
  try {
    parsed = JSON.parse(value) as unknown
  } catch {
    throw new Error(`${label}: ${invalidMessage}`)
  }

  if (!isJsonValue(parsed)) {
    throw new Error(`${label}: ${invalidMessage}`)
  }
  if (containsForbiddenMetadataKey(parsed)) {
    throw new Error(`${label}: ${secretMessage}`)
  }
  return parsed
}

function BooleanField({
  checked,
  disabled = false,
  id,
  label,
  onCheckedChange,
}: Readonly<{
  checked: boolean
  disabled?: boolean
  id: string
  label: string
  onCheckedChange: (checked: boolean) => void
}>) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-muted/40 px-3 py-2.5">
      <Label className="text-xs font-medium" htmlFor={id}>
        {label}
      </Label>
      <Switch
        checked={checked}
        disabled={disabled}
        id={id}
        onCheckedChange={onCheckedChange}
      />
    </div>
  )
}

function FieldLabel({
  htmlFor,
  children,
  required = false,
}: Readonly<{ htmlFor: string; children: string; required?: boolean }>) {
  return (
    <Label className="text-sm" htmlFor={htmlFor}>
      {children}
      {required ? (
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      ) : null}
    </Label>
  )
}

const reasoningLabels: Record<AiReasoningEffort, MessageKey> = {
  [AiReasoningEffort.None]: "aiModels.reasoning.None",
  [AiReasoningEffort.Minimal]: "aiModels.reasoning.Minimal",
  [AiReasoningEffort.Low]: "aiModels.reasoning.Low",
  [AiReasoningEffort.Medium]: "aiModels.reasoning.Medium",
  [AiReasoningEffort.High]: "aiModels.reasoning.High",
  [AiReasoningEffort.XHigh]: "aiModels.reasoning.XHigh",
}

type AiModelDeploymentEditorDialogProps = Readonly<{
  deployment: AiModelDeploymentDetails | undefined
  deploymentId: AiModelDeploymentId | null
  canSave: boolean
  isLoading: boolean
  isError: boolean
  error: unknown
  mode: EditorMode
  open: boolean
  onOpenChange: (open: boolean) => void
  onSaved: () => void
}>

export function AiModelDeploymentEditorDialog({
  deployment,
  deploymentId,
  canSave,
  isLoading,
  isError,
  error,
  mode,
  open,
  onOpenChange,
  onSaved,
}: AiModelDeploymentEditorDialogProps) {
  const { t } = useLocale()
  const [form, setForm] = useState<FormValues>(() =>
    getInitialFormValues(deployment)
  )
  const [notice, setNotice] = useState("")
  const [showAdvanced, setShowAdvanced] = useState(() =>
    Boolean(deployment?.metadata)
  )
  const [createDeployment, createState] = useCreateAiModelDeploymentMutation()
  const [updateDeployment, updateState] = useUpdateAiModelDeploymentMutation()
  const isSaving = createState.isLoading || updateState.isLoading

  function updateField<Key extends keyof FormValues>(
    key: Key,
    value: FormValues[Key]
  ) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function changeType(nextType: AiModelType) {
    setForm((current) =>
      nextType === current.type
        ? current
        : {
            ...current,
            type: nextType,
            // Reasoning applies to chat and voice models; both are offered to agents.
            reasoningEffort: isPricedType(nextType)
              ? current.reasoningEffort
              : null,
            isVisibleToAdmins: isAgentModelType(nextType),
          }
    )
  }

  async function saveDeployment(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSave) return
    setNotice("")

    let metadata: JsonValue
    try {
      metadata = parseJsonText(
        form.metadata,
        t("aiModels.metadata"),
        t("aiModels.invalidJson"),
        t("aiModels.secretsNotAllowed")
      )
    } catch (parseError: unknown) {
      setNotice(
        parseError instanceof Error
          ? parseError.message
          : t("aiModels.invalidJson")
      )
      return
    }

    const isVoice = form.type === AiModelType.RealtimeAudio
    const priced = isPricedType(form.type)
    const inputPrice = parsePrice(form.inputPrice)
    const cachedInputPrice = parsePrice(form.cachedInputPrice)
    const outputPrice = parsePrice(form.outputPrice)
    const cacheWritePrice = parsePrice(form.cacheWritePrice)
    const audioInputPrice = isVoice ? parsePrice(form.audioInputPrice) : null
    const audioOutputPrice = isVoice ? parsePrice(form.audioOutputPrice) : null
    if (
      inputPrice === undefined ||
      cachedInputPrice === undefined ||
      outputPrice === undefined ||
      cacheWritePrice === undefined ||
      audioInputPrice === undefined ||
      audioOutputPrice === undefined
    ) {
      setNotice(t("aiModels.priceInvalid"))
      return
    }
    if (priced && (inputPrice === null || outputPrice === null)) {
      setNotice(t("aiModels.priceRequired"))
      return
    }
    if (isVoice && (audioInputPrice === null || audioOutputPrice === null)) {
      setNotice(t("aiModels.audioPriceRequired"))
      return
    }
    if (
      cachedInputPrice !== null &&
      inputPrice !== null &&
      cachedInputPrice > inputPrice
    ) {
      setNotice(t("aiModels.cachedAboveInput"))
      return
    }

    const sharedPayload = {
      displayName: form.displayName.trim(),
      type: form.type,
      modelName: form.modelName.trim(),
      deploymentName: form.deploymentName.trim(),
      isDefault: form.isDefault,
      isVisibleToAdmins: isAgentModelType(form.type) && form.isVisibleToAdmins,
      metadata,
      reasoningEffort: priced ? form.reasoningEffort : null,
      inputUsdPerMillionTokens: inputPrice,
      cachedInputUsdPerMillionTokens: cachedInputPrice,
      outputUsdPerMillionTokens: outputPrice,
      cacheWriteUsdPerMillionTokens: cacheWritePrice,
      audioInputUsdPerMillionTokens: audioInputPrice,
      audioOutputUsdPerMillionTokens: audioOutputPrice,
    }

    if (mode === "create") {
      const request = createAiModelDeploymentRequestSchema.safeParse({
        ...sharedPayload,
        isEnabled: form.isEnabled,
      })
      if (!request.success) {
        setNotice(
          request.error.issues[0]?.message ?? t("aiModels.validationFailed")
        )
        return
      }
      try {
        await createDeployment(request.data).unwrap()
        onSaved()
      } catch (saveError: unknown) {
        setNotice(getApiErrorMessage(saveError, t("aiModels.saveFailed")))
      }
      return
    }

    if (!deploymentId) {
      setNotice(t("aiModels.loadFailed"))
      return
    }

    const request =
      updateAiModelDeploymentRequestSchema.safeParse(sharedPayload)
    if (!request.success) {
      setNotice(
        request.error.issues[0]?.message ?? t("aiModels.validationFailed")
      )
      return
    }
    try {
      await updateDeployment({ id: deploymentId, ...request.data }).unwrap()
      onSaved()
    } catch (saveError: unknown) {
      setNotice(getApiErrorMessage(saveError, t("aiModels.saveFailed")))
    }
  }

  const typeLabels: Record<AiModelType, string> = {
    [AiModelType.Chat]: t("aiModels.type.chat"),
    [AiModelType.Embedding]: t("aiModels.type.embedding"),
    [AiModelType.Image]: t("aiModels.type.image"),
    [AiModelType.Transcription]: t("aiModels.type.transcription"),
    [AiModelType.TextToSpeech]: t("aiModels.type.textToSpeech"),
    [AiModelType.RealtimeAudio]: t("aiModels.type.realtimeAudio"),
    [AiModelType.Moderation]: t("aiModels.type.moderation"),
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="max-h-[92svh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {mode === "create"
              ? t("aiModels.createTitle")
              : t("aiModels.editTitle")}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? t("aiModels.createDescription")
              : t("aiModels.editDescription")}
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div
            className="flex items-center gap-2 text-sm text-muted-foreground"
            role="status"
          >
            <RefreshCw
              aria-hidden="true"
              className="size-4 animate-spin text-primary"
            />
            {t("aiModels.loading")}
          </div>
        ) : null}
        {isError ? (
          <p
            className="border-l-2 border-destructive bg-destructive/10 px-3 py-2 text-sm text-destructive"
            role="alert"
          >
            {getApiErrorMessage(error, t("aiModels.loadFailed"))}
          </p>
        ) : null}
        {notice ? (
          <p
            className="border-l-2 border-destructive bg-destructive/10 px-3 py-2 text-sm text-destructive"
            role="alert"
          >
            {notice}
          </p>
        ) : null}

        <form className="space-y-6" onSubmit={saveDeployment}>
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <FieldLabel htmlFor="ai-model-model-name" required>
                {t("aiModels.modelId")}
              </FieldLabel>
              <Input
                autoComplete="off"
                id="ai-model-model-name"
                maxLength={120}
                onChange={(event) =>
                  updateField("modelName", event.target.value)
                }
                placeholder="gpt-5.5"
                required
                spellCheck={false}
                value={form.modelName}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel htmlFor="ai-model-display-name" required>
                {t("aiModels.name")}
              </FieldLabel>
              <Input
                autoComplete="off"
                id="ai-model-display-name"
                maxLength={200}
                onChange={(event) =>
                  updateField("displayName", event.target.value)
                }
                placeholder="GPT-5.5"
                required
                value={form.displayName}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel htmlFor="ai-model-deployment-name" required>
                {t("aiModels.deployment")}
              </FieldLabel>
              <Input
                aria-describedby="ai-model-deployment-hint"
                autoComplete="off"
                id="ai-model-deployment-name"
                maxLength={120}
                onChange={(event) =>
                  updateField("deploymentName", event.target.value)
                }
                placeholder="gpt-5.5"
                required
                spellCheck={false}
                value={form.deploymentName}
              />
              <p
                className="text-xs leading-5 text-muted-foreground"
                id="ai-model-deployment-hint"
              >
                {t("aiModels.deploymentHint")}
              </p>
            </div>
            <div className="space-y-1.5">
              <FieldLabel htmlFor="ai-model-reasoning">
                {t("aiModels.reasoningEffort")}
              </FieldLabel>
              <div className="relative">
                <Select
                  disabled={!isPricedType(form.type)}
                  onValueChange={(value) =>
                    updateField(
                      "reasoningEffort",
                      isReasoningEffort(value) ? value : null
                    )
                  }
                  value={form.reasoningEffort ?? ""}
                >
                  <SelectTrigger
                    aria-describedby="ai-model-reasoning-hint"
                    id="ai-model-reasoning"
                  >
                    <SelectValue>
                      {form.reasoningEffort ? (
                        t(reasoningLabels[form.reasoningEffort])
                      ) : (
                        <span className="text-muted-foreground">
                          {t("aiModels.reasoningDefault")}
                        </span>
                      )}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {reasoningEfforts.map((effort) => (
                      <SelectItem key={effort} value={effort}>
                        {t(reasoningLabels[effort])}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.reasoningEffort && isPricedType(form.type) ? (
                  <Button
                    aria-label={t("aiModels.reasoningClear")}
                    className="absolute top-1/2 right-8 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => updateField("reasoningEffort", null)}
                    size="icon-xs"
                    type="button"
                    variant="ghost"
                  >
                    <X aria-hidden="true" />
                  </Button>
                ) : null}
              </div>
              <p
                className="text-xs leading-5 text-muted-foreground"
                id="ai-model-reasoning-hint"
              >
                {t("aiModels.reasoningHint")}
              </p>
              {/* Advice only: the provider decides what a model accepts, and a wrong choice shows up as failed replies. */}
              {form.type === AiModelType.Chat ? (
                <p
                  className="text-xs leading-5 text-warning-foreground"
                  role="note"
                >
                  {t("aiModels.reasoningWarning")}
                </p>
              ) : null}
            </div>
          </div>

          <section
            aria-labelledby="ai-model-pricing-title"
            className="space-y-3"
          >
            <div>
              <h3
                className="text-sm font-semibold text-foreground"
                id="ai-model-pricing-title"
              >
                {t("aiModels.pricingSection")}
              </h3>
              <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                {t("aiModels.pricingHint")}
              </p>
            </div>
            <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1.5">
                <FieldLabel
                  htmlFor="ai-model-input-price"
                  required={isPricedType(form.type)}
                >
                  {t("aiModels.inputPrice")}
                </FieldLabel>
                <Input
                  autoComplete="off"
                  className="tabular-nums"
                  id="ai-model-input-price"
                  inputMode="decimal"
                  onChange={(event) =>
                    updateField("inputPrice", event.target.value)
                  }
                  placeholder="2.5"
                  required={isPricedType(form.type)}
                  value={form.inputPrice}
                />
              </div>
              <div className="space-y-1.5">
                <FieldLabel htmlFor="ai-model-cached-price">
                  {t("aiModels.cachedInputPrice")}
                </FieldLabel>
                <Input
                  autoComplete="off"
                  className="tabular-nums"
                  id="ai-model-cached-price"
                  inputMode="decimal"
                  onChange={(event) =>
                    updateField("cachedInputPrice", event.target.value)
                  }
                  placeholder="0.25"
                  value={form.cachedInputPrice}
                />
              </div>
              <div className="space-y-1.5">
                <FieldLabel
                  htmlFor="ai-model-output-price"
                  required={isPricedType(form.type)}
                >
                  {t("aiModels.outputPrice")}
                </FieldLabel>
                <Input
                  autoComplete="off"
                  className="tabular-nums"
                  id="ai-model-output-price"
                  inputMode="decimal"
                  onChange={(event) =>
                    updateField("outputPrice", event.target.value)
                  }
                  placeholder="15"
                  required={isPricedType(form.type)}
                  value={form.outputPrice}
                />
              </div>
              <div className="space-y-1.5">
                <FieldLabel htmlFor="ai-model-cache-write-price">
                  {t("aiModels.cacheWritePrice")}
                </FieldLabel>
                <Input
                  aria-describedby="ai-model-cache-write-hint"
                  autoComplete="off"
                  className="tabular-nums"
                  id="ai-model-cache-write-price"
                  inputMode="decimal"
                  onChange={(event) =>
                    updateField("cacheWritePrice", event.target.value)
                  }
                  placeholder="3.125"
                  value={form.cacheWritePrice}
                />
                <p
                  className="text-xs leading-5 text-muted-foreground"
                  id="ai-model-cache-write-hint"
                >
                  {t("aiModels.cacheWriteHint")}
                </p>
              </div>
            </div>
            {/* A voice conversation is billed for the audio it hears and speaks. */}
            {form.type === AiModelType.RealtimeAudio ? (
              <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-1.5">
                  <FieldLabel htmlFor="ai-model-audio-input-price" required>
                    {t("aiModels.audioInputPrice")}
                  </FieldLabel>
                  <Input
                    autoComplete="off"
                    className="tabular-nums"
                    id="ai-model-audio-input-price"
                    inputMode="decimal"
                    onChange={(event) =>
                      updateField("audioInputPrice", event.target.value)
                    }
                    placeholder="10"
                    required
                    value={form.audioInputPrice}
                  />
                </div>
                <div className="space-y-1.5">
                  <FieldLabel htmlFor="ai-model-audio-output-price" required>
                    {t("aiModels.audioOutputPrice")}
                  </FieldLabel>
                  <Input
                    autoComplete="off"
                    className="tabular-nums"
                    id="ai-model-audio-output-price"
                    inputMode="decimal"
                    onChange={(event) =>
                      updateField("audioOutputPrice", event.target.value)
                    }
                    placeholder="20"
                    required
                    value={form.audioOutputPrice}
                  />
                </div>
                <p className="text-xs leading-5 text-muted-foreground sm:col-span-2">
                  {t("aiModels.audioPriceHint")}
                </p>
              </div>
            ) : null}
          </section>

          <section
            aria-labelledby="ai-model-status-title"
            className="space-y-3"
          >
            <h3
              className="text-sm font-semibold text-foreground"
              id="ai-model-status-title"
            >
              {t("aiModels.statusSection")}
            </h3>
            <div className="grid items-end gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <FieldLabel htmlFor="ai-model-type">
                  {t("aiModels.typeLabel")}
                </FieldLabel>
                <Select
                  value={form.type}
                  onValueChange={(value) => {
                    if (
                      Object.values(AiModelType).includes(value as AiModelType)
                    )
                      changeType(value as AiModelType)
                  }}
                >
                  <SelectTrigger id="ai-model-type">
                    <SelectValue>{typeLabels[form.type]}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(AiModelType).map((type) => (
                      <SelectItem key={type} value={type}>
                        {typeLabels[type]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <BooleanField
                checked={form.isDefault}
                id="ai-model-default"
                label={t("aiModels.isDefault")}
                onCheckedChange={(checked) => updateField("isDefault", checked)}
              />
              {isAgentModelType(form.type) ? (
                <BooleanField
                  checked={form.isVisibleToAdmins}
                  id="ai-model-admins"
                  label={t("aiModels.visibleToAdmins")}
                  onCheckedChange={(checked) =>
                    updateField("isVisibleToAdmins", checked)
                  }
                />
              ) : null}
              {/* Phase 18: the thinking summary is the metadata key the API reads; the switch edits the JSON below. */}
              {form.type === AiModelType.Chat ? (
                <BooleanField
                  checked={readMetadataFlag(form.metadata, reasoningSummaryKey)}
                  disabled={
                    writeMetadataFlag(
                      form.metadata,
                      reasoningSummaryKey,
                      true
                    ) === null
                  }
                  id="ai-model-reasoning-summary"
                  label={t("aiModels.reasoningSummary")}
                  onCheckedChange={(checked) => {
                    const next = writeMetadataFlag(
                      form.metadata,
                      reasoningSummaryKey,
                      checked
                    )
                    if (next !== null) updateField("metadata", next)
                  }}
                />
              ) : null}
              <BooleanField
                checked={form.isEnabled}
                disabled={mode === "edit"}
                id="ai-model-enabled"
                label={
                  mode === "edit"
                    ? t("aiModels.enabledManagedSeparately")
                    : t("aiModels.isEnabled")
                }
                onCheckedChange={(checked) => updateField("isEnabled", checked)}
              />
            </div>
            {form.type === AiModelType.Chat ? (
              <p className="text-xs leading-5 text-muted-foreground">
                {t("aiModels.reasoningSummaryHint")}
              </p>
            ) : null}
            {form.type === AiModelType.Embedding ? (
              <p className="text-xs leading-5 text-muted-foreground">
                {t("aiModels.embeddingSystemHint")}
              </p>
            ) : null}
          </section>

          <section className="space-y-3">
            <Button
              aria-controls="ai-model-advanced"
              aria-expanded={showAdvanced}
              className="h-auto gap-1.5 px-0 text-sm font-semibold text-foreground hover:bg-transparent"
              onClick={() => setShowAdvanced((open) => !open)}
              type="button"
              variant="ghost"
            >
              {t("aiModels.advancedOptions")}
              <ChevronDown
                aria-hidden="true"
                className={`size-4 text-muted-foreground transition-transform ${showAdvanced ? "rotate-180" : ""}`}
              />
            </Button>
            {showAdvanced ? (
              <div className="space-y-1.5" id="ai-model-advanced">
                <Label htmlFor="ai-model-metadata">
                  {t("aiModels.metadata")}
                </Label>
                <Textarea
                  aria-describedby="ai-model-metadata-hint"
                  className="font-mono text-xs"
                  id="ai-model-metadata"
                  onChange={(event) =>
                    updateField("metadata", event.target.value)
                  }
                  placeholder="{}"
                  spellCheck={false}
                  value={form.metadata}
                />
                <p
                  className="text-xs leading-5 text-muted-foreground"
                  id="ai-model-metadata-hint"
                >
                  {t("aiModels.metadataHint")}
                </p>
              </div>
            ) : null}
          </section>

          <DialogFooter>
            <Button
              onClick={() => onOpenChange(false)}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            {canSave ? (
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={
                  isSaving ||
                  isLoading ||
                  isError ||
                  (mode === "edit" && !deployment)
                }
                type="submit"
              >
                {isSaving ? (
                  <RefreshCw aria-hidden="true" className="animate-spin" />
                ) : null}
                {mode === "create" ? t("aiModels.add") : t("common.save")}
              </Button>
            ) : null}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
