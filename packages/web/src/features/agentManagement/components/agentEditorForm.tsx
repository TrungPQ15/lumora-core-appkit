"use client"

import {
  anyPending,
  pollWhilePending,
} from "@trungpq15/lumora-core-web/shared/api/pendingPolling"
import { useState, type SubmitEvent } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import { CloudUpload, RefreshCw } from "lucide-react"
import {
  Badge,
  Button,
  Checkbox,
  Input,
  Label,
  MarkdownEditor,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import {
  agentManagementApi,
  useCreateAgentMutation,
  useListAgentCategoriesQuery,
  useListAgentKnowledgeFilesQuery,
  useUpdateAgentMutation,
  useUploadAgentKnowledgeFileMutation,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import {
  AgentKnowledgeFileStatus,
  AgentStatus,
  AgentVisibility,
  type AgentId,
  type AgentOntologyScopeRequest,
  type AgentRequest,
  type AgentResponse,
  type AgentSessionSetup,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentContracts"
import {
  cleanSessionSetup,
  emptySessionSetup,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentSessionSetupForm"
import { AgentChatDisplayField } from "@trungpq15/lumora-core-web/features/agentManagement/components/agentChatDisplayField"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  AiModelType,
  useListAiModelDeploymentsQuery,
} from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement"
import { AssistantMarkdown } from "@trungpq15/lumora-core-web/features/agentChat"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  DEFAULT_INSTRUCTIONS_TEMPLATE,
  INSTRUCTIONS_MAX_LENGTH,
  readPolicyVersion,
} from "@trungpq15/lumora-ai-ui"
import { AgentFunctionsField } from "./agentFunctionsField"
import { AgentConnectorsField } from "@trungpq15/lumora-core-web/features/agentManagement/components/agentConnectorsPanel"
import { AgentKnowledgeFileList } from "./agentKnowledgeFileList"
import { FilePicker } from "@trungpq15/lumora-core-web/shared/components/filePicker"
import {
  FormSection,
  SectionCard,
} from "@trungpq15/lumora-core-web/shared/components/formSection"
import { AgentOntologyField } from "./agentOntologyField"
import { AgentSessionPreview } from "./agentSessionPreview"
import { AgentSessionSetupField } from "./agentSessionSetupField"

// The Select needs a value for "no category"; the request sends null.
const noCategory = "none"
// The voice radio group's "no voice" choice; the request then sends no voice model.
const noVoice = "none"

/** A realtime model the agent uses for voice conversations, not for text chat (2026-12-19). */
function isVoiceModel(deployment: Readonly<{ type: string }>): boolean {
  return deployment.type === AiModelType.RealtimeAudio
}
// File types agent knowledge accepts; the API decides the type from the extension and checks the bytes (2026-12-16).
const knowledgeFileAccept = ".pdf,.docx,.pptx,.md,.markdown,.txt,.json"

export const visibilityLabels: Record<AgentVisibility, MessageKey> = {
  [AgentVisibility.Private]: "agents.visibility.private",
  [AgentVisibility.Public]: "agents.visibility.public",
}

/**
 * The agent's configuration as a page section (since 2026-11-20 on its own page, which gives the instructions and the
 * session setup room): the main column holds what the agent says and does, the side column its catalog settings.
 */
/** The part of the agent shown: its general settings, functions and ontology, session setup or knowledge files. */
export type AgentEditorSection = "general" | "tools" | "session" | "knowledge"

export type AgentEditorFormProps = Readonly<{
  section: AgentEditorSection
  agentId: AgentId | null
  agent: AgentResponse | undefined
  canSave: boolean
  canManageKnowledge: boolean
  isLoading: boolean
  isError: boolean
  error: unknown
  onClose: () => void
  onSaved: (agent?: AgentResponse) => void
}>

const pendingKnowledgeStatuses: ReadonlySet<string> = new Set([
  AgentKnowledgeFileStatus.Uploaded,
  AgentKnowledgeFileStatus.QueuedForIngestion,
  AgentKnowledgeFileStatus.Ingesting,
])

export function AgentEditorForm({
  section,
  agentId,
  agent,
  canSave,
  canManageKnowledge,
  isLoading,
  isError,
  error,
  onClose,
  onSaved,
}: AgentEditorFormProps) {
  const { t } = useLocale()
  const session = useAuthSession()
  const canViewModels = hasPermission(session, PermissionCode.AiModelView)
  const [agentName, setAgentName] = useState(() => agent?.name ?? "")
  const [description, setDescription] = useState(() => agent?.description ?? "")
  const [instructions, setInstructions] = useState(
    () => agent?.instructions ?? ""
  )
  const policyVersion = readPolicyVersion(instructions)
  const categoriesQuery = useListAgentCategoriesQuery()
  const categories = categoriesQuery.data ?? []
  const [categoryId, setCategoryId] = useState<string | null>(
    () => agent?.categoryId ?? null
  )
  // A category deleted while the editor was open shows as no category.
  const selectedCategory =
    categories.find((item) => item.id === categoryId) ?? null
  const [visibility, setVisibility] = useState<AgentVisibility>(
    () => agent?.visibility ?? AgentVisibility.Private
  )
  // Null until the user changes it, so saving keeps the stored selection (or the server default on create).
  const [functionSelection, setFunctionSelection] = useState<string[] | null>(
    null
  )
  const [ontologySelection, setOntologySelection] =
    useState<AgentOntologyScopeRequest | null>(null)
  // Null until the user changes the session setup, so saving keeps the stored one.
  const [sessionSetup, setSessionSetup] = useState<AgentSessionSetup | null>(
    null
  )
  // One list of the catalog's models, grouped here: chat models (one of them the default) and at most one voice model.
  const modelDeploymentsQuery = useListAiModelDeploymentsQuery(
    { enabledOnly: true, visibleToAdminsOnly: true },
    { skip: !canSave || !canViewModels }
  )
  const modelChoices = (modelDeploymentsQuery.data ?? []).filter(
    (deployment) => deployment.type === AiModelType.Chat
  )
  const voiceChoices = (modelDeploymentsQuery.data ?? []).filter(isVoiceModel)
  const [selectedDeploymentIds, setSelectedDeploymentIds] = useState<string[]>(
    () =>
      agent?.deploymentModels
        .filter(
          (deployment) => deployment.isEnabled && !isVoiceModel(deployment)
        )
        .map((deployment) => deployment.aiModelDeploymentId) ?? []
  )
  const [voiceDeploymentId, setVoiceDeploymentId] = useState(
    () =>
      agent?.deploymentModels.find(
        (deployment) => deployment.isEnabled && isVoiceModel(deployment)
      )?.aiModelDeploymentId ?? noVoice
  )
  const [defaultDeploymentId, setDefaultDeploymentId] = useState(
    () =>
      agent?.deploymentModels.find(
        (deployment) => deployment.isEnabled && deployment.isDefault
      )?.aiModelDeploymentId ?? ""
  )
  const [createAgent, createState] = useCreateAgentMutation()
  const [updateAgent, updateState] = useUpdateAgentMutation()
  const [uploadAgentKnowledgeFile, knowledgeUploadState] =
    useUploadAgentKnowledgeFileMutation()
  // Asks again only while a file is still being ingested.
  const knowledgeArg = canManageKnowledge ? (agentId ?? skipToken) : skipToken
  const cachedKnowledge =
    agentManagementApi.endpoints.listAgentKnowledgeFiles.useQueryState(
      knowledgeArg
    )
  const knowledgeFilesQuery = useListAgentKnowledgeFilesQuery(
    knowledgeArg,
    pollWhilePending(
      anyPending(cachedKnowledge.data, pendingKnowledgeStatuses),
      5_000
    )
  )
  const [knowledgeFile, setKnowledgeFile] = useState<File | null>(null)
  const [fileInputKey, setFileInputKey] = useState(0)
  const [knowledgeNotice, setKnowledgeNotice] = useState("")
  const isSaving = createState.isLoading || updateState.isLoading
  const canUploadKnowledge =
    canManageKnowledge &&
    agentId !== null &&
    (agent?.status === AgentStatus.Ready ||
      agent?.status === AgentStatus.Published)

  // Agent managers without model-catalog access keep the agent's current deployments.
  const keepsCurrentModels = agentId !== null && !canViewModels
  const currentModels = agent?.deploymentModels ?? []
  const availableModelIds = new Set(
    keepsCurrentModels
      ? currentModels
          .filter((deployment) => !isVoiceModel(deployment))
          .map((deployment) => deployment.aiModelDeploymentId)
      : modelChoices.map((deployment) => deployment.id)
  )
  const availableVoiceIds = new Set(
    keepsCurrentModels
      ? currentModels
          .filter(isVoiceModel)
          .map((deployment) => deployment.aiModelDeploymentId)
      : voiceChoices.map((deployment) => deployment.id)
  )
  // A voice model disabled or hidden since it was chosen reads as no voice, like a chat model that left the catalog.
  const activeVoiceDeploymentId = availableVoiceIds.has(voiceDeploymentId)
    ? voiceDeploymentId
    : noVoice
  const activeSelectedDeploymentIds = selectedDeploymentIds.filter((id) =>
    availableModelIds.has(id)
  )
  const activeDefaultDeploymentId = activeSelectedDeploymentIds.includes(
    defaultDeploymentId
  )
    ? defaultDeploymentId
    : (activeSelectedDeploymentIds[0] ?? "")

  function toggleDeployment(deploymentId: string, checked: boolean) {
    const nextIds = checked
      ? [...new Set([...activeSelectedDeploymentIds, deploymentId])]
      : activeSelectedDeploymentIds.filter(
          (selectedId) => selectedId !== deploymentId
        )
    setSelectedDeploymentIds(nextIds)
    if (checked && !activeDefaultDeploymentId)
      setDefaultDeploymentId(deploymentId)
    if (!checked && activeDefaultDeploymentId === deploymentId)
      setDefaultDeploymentId(nextIds[0] ?? "")
  }

  function selectDefaultDeployment(deploymentId: string | null) {
    if (!deploymentId) return
    setDefaultDeploymentId(deploymentId)
    setSelectedDeploymentIds((current) => {
      const availableCurrent = current.filter((id) => availableModelIds.has(id))
      return availableCurrent.includes(deploymentId)
        ? availableCurrent
        : [...availableCurrent, deploymentId]
    })
  }

  async function saveAgent(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (
      activeSelectedDeploymentIds.length === 0 ||
      !activeSelectedDeploymentIds.includes(activeDefaultDeploymentId)
    ) {
      setNotice(t("agents.selectDefaultModel"))
      return
    }

    const request: AgentRequest = {
      name: agentName.trim(),
      description: description.trim() || null,
      categoryId: selectedCategory?.id ?? null,
      instructions: instructions.trim() || null,
      visibility,
      ...(functionSelection === null ? {} : { functions: functionSelection }),
      ...(ontologySelection === null ? {} : { ontology: ontologySelection }),
      ...(sessionSetup === null
        ? {}
        : { sessionSetup: cleanSessionSetup(sessionSetup) }),
      deploymentModels: [
        ...activeSelectedDeploymentIds.map((aiModelDeploymentId) => ({
          aiModelDeploymentId,
          isDefault: aiModelDeploymentId === activeDefaultDeploymentId,
          temperature:
            agent?.deploymentModels.find(
              (model) => model.aiModelDeploymentId === aiModelDeploymentId
            )?.temperature ?? null,
          maxTokens:
            agent?.deploymentModels.find(
              (model) => model.aiModelDeploymentId === aiModelDeploymentId
            )?.maxTokens ?? null,
        })),
        // The voice model is never the default and takes no chat settings.
        ...(activeVoiceDeploymentId === noVoice
          ? []
          : [
              {
                aiModelDeploymentId: activeVoiceDeploymentId,
                isDefault: false,
                temperature: null,
                maxTokens: null,
              },
            ]),
      ],
    }

    try {
      if (agentId !== null) {
        await updateAgent({ agentId, ...request }).unwrap()
        onSaved()
      } else {
        const createdAgent = await createAgent(request).unwrap()
        onSaved(createdAgent)
      }
    } catch (saveError: unknown) {
      setNotice(getApiErrorMessage(saveError, t("agents.saveFailed")))
    }
  }

  async function uploadKnowledgeFile() {
    if (
      agentId === null ||
      !knowledgeFile ||
      !canUploadKnowledge ||
      knowledgeUploadState.isLoading
    )
      return

    setKnowledgeNotice("")
    try {
      await uploadAgentKnowledgeFile({ agentId, file: knowledgeFile }).unwrap()
      setKnowledgeNotice(t("agents.fileUploadQueued"))
      setKnowledgeFile(null)
      setFileInputKey((current) => current + 1)
    } catch (uploadError: unknown) {
      setKnowledgeNotice(
        getApiErrorMessage(uploadError, t("agents.fileUploadFailed"))
      )
    }
  }

  const [notice, setNotice] = useState("")

  return (
    <>
      {isLoading ? (
        <div
          className="flex items-center gap-2 text-xs text-muted-foreground"
          role="status"
        >
          <RefreshCw aria-hidden="true" className="size-3.5 animate-spin" />
          {t("agents.loading")}
        </div>
      ) : null}
      {isError ? (
        <p className="text-xs text-destructive" role="alert">
          {getApiErrorMessage(error, t("agents.loadFailed"))}
        </p>
      ) : null}
      {notice ? (
        <p className="text-xs text-destructive" role="alert">
          {notice}
        </p>
      ) : null}
      <form className="space-y-4" onSubmit={saveAgent}>
        {section === "general" ? (
          <SectionCard>
            <FormSection
              description={t("agents.page.identityHint")}
              id="agent-section-identity"
              title={t("agents.page.identity")}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="agent-editor-name">{t("agents.name")}</Label>
                  <Input
                    disabled={!canSave}
                    id="agent-editor-name"
                    maxLength={120}
                    onChange={(event) => setAgentName(event.target.value)}
                    required
                    value={agentName}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="agent-editor-category">
                    {t("agents.category")}
                  </Label>
                  <Select
                    disabled={!canSave}
                    value={selectedCategory?.id ?? noCategory}
                    onValueChange={(value) =>
                      setCategoryId(value === noCategory ? null : String(value))
                    }
                  >
                    <SelectTrigger
                      className="w-full"
                      id="agent-editor-category"
                    >
                      <SelectValue>
                        {selectedCategory?.name ?? (
                          <span className="text-muted-foreground">
                            {t("agents.categoryNone")}
                          </span>
                        )}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={noCategory}>
                        {t("agents.categoryNone")}
                      </SelectItem>
                      {categories.map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="agent-editor-description">
                  {t("agents.agentDescription")}
                </Label>
                <Textarea
                  aria-describedby="agent-editor-description-hint"
                  disabled={!canSave}
                  id="agent-editor-description"
                  maxLength={1000}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder={t("agents.agentDescriptionPlaceholder")}
                  value={description}
                />
                <p
                  className="text-xs leading-5 text-muted-foreground"
                  id="agent-editor-description-hint"
                >
                  {t("agents.agentDescriptionHint")}
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="agent-editor-visibility">
                  {t("agents.visibility")}
                </Label>
                <Select
                  disabled={!canSave}
                  value={visibility}
                  onValueChange={(value) => {
                    if (
                      Object.values(AgentVisibility).includes(
                        value as AgentVisibility
                      )
                    )
                      setVisibility(value as AgentVisibility)
                  }}
                >
                  <SelectTrigger
                    aria-describedby="agent-editor-visibility-hint"
                    className="w-full sm:max-w-sm"
                    id="agent-editor-visibility"
                  >
                    <SelectValue>{t(visibilityLabels[visibility])}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(AgentVisibility).map((value) => (
                      <SelectItem key={value} value={value}>
                        {t(visibilityLabels[value])}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p
                  className="text-xs leading-5 text-muted-foreground"
                  id="agent-editor-visibility-hint"
                >
                  {t("agents.visibilityDescription")}
                </p>
              </div>
            </FormSection>
            <FormSection
              description={t("agents.selectedModelsDescription")}
              id="agent-section-models"
              title={t("agents.selectedModels")}
            >
              {canSave && !canViewModels ? (
                <p className="text-sm text-muted-foreground">
                  {t("agents.modelPermissionRequired")}
                </p>
              ) : null}
              {!canSave || keepsCurrentModels ? (
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {/* Models the agent no longer uses stay stored as disabled rows; only the ones in use are listed. */}
                  {currentModels
                    .filter((deployment) => deployment.isEnabled)
                    .map((deployment) => (
                      <li
                        className="flex items-center gap-2"
                        key={deployment.aiModelDeploymentId}
                      >
                        {deployment.deploymentName}
                        {isVoiceModel(deployment) ? (
                          <Badge variant="outline">
                            {t("agents.voiceModel")}
                          </Badge>
                        ) : null}
                        {deployment.isDefault ? (
                          <Badge variant="outline">
                            {t("agents.defaultModel")}
                          </Badge>
                        ) : null}
                      </li>
                    ))}
                </ul>
              ) : null}
              {modelDeploymentsQuery.isLoading ? (
                <div
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                  role="status"
                >
                  <RefreshCw
                    aria-hidden="true"
                    className="size-3.5 animate-spin"
                  />
                  {t("agents.loadingModels")}
                </div>
              ) : null}
              {modelDeploymentsQuery.isError ? (
                <div
                  className="flex items-center justify-between gap-3 text-xs text-destructive"
                  role="alert"
                >
                  <span>
                    {getApiErrorMessage(
                      modelDeploymentsQuery.error,
                      t("agents.modelsLoadFailed")
                    )}
                  </span>
                  <Button
                    disabled={modelDeploymentsQuery.isFetching}
                    onClick={() => {
                      void modelDeploymentsQuery.refetch()
                    }}
                    size="sm"
                    type="button"
                    variant="outline"
                  >
                    {t("agents.retry")}
                  </Button>
                </div>
              ) : null}
              {modelDeploymentsQuery.isSuccess ? (
                <div
                  aria-labelledby="agent-models-chat"
                  className="space-y-3"
                  role="group"
                >
                  <div>
                    <h4
                      className="text-sm font-medium text-foreground"
                      id="agent-models-chat"
                    >
                      {t("agents.chatModels")}
                    </h4>
                    <p className="text-xs leading-5 text-muted-foreground">
                      {t("agents.chatModelsHint")}
                    </p>
                  </div>
                  {modelChoices.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      {t("agents.noAvailableModels")}
                    </p>
                  ) : null}
                  {modelChoices.length > 0 ? (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {modelChoices.map((deployment) => (
                        <label
                          className="flex min-w-0 items-start gap-3 rounded-lg border border-border p-3 has-data-checked:border-primary has-data-checked:bg-primary/5"
                          htmlFor={`agent-model-${deployment.id}`}
                          key={deployment.id}
                        >
                          <Checkbox
                            checked={activeSelectedDeploymentIds.includes(
                              deployment.id
                            )}
                            disabled={!canSave}
                            id={`agent-model-${deployment.id}`}
                            onCheckedChange={(checked) =>
                              toggleDeployment(deployment.id, checked === true)
                            }
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-foreground">
                              {deployment.displayName}
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                              {deployment.modelName} ·{" "}
                              {deployment.deploymentName}
                            </span>
                          </span>
                        </label>
                      ))}
                    </div>
                  ) : null}
                  {activeSelectedDeploymentIds.length > 0 ? (
                    <div className="space-y-1.5 sm:max-w-sm">
                      <Label htmlFor="agent-default-deployment">
                        {t("agents.defaultModel")}
                      </Label>
                      <Select
                        disabled={!canSave}
                        value={activeDefaultDeploymentId}
                        onValueChange={selectDefaultDeployment}
                      >
                        <SelectTrigger
                          className="w-full"
                          id="agent-default-deployment"
                        >
                          <SelectValue
                            placeholder={t("agents.defaultModelPlaceholder")}
                          >
                            {(() => {
                              const chosen = modelChoices.find(
                                (deployment) =>
                                  deployment.id === activeDefaultDeploymentId
                              )
                              return chosen
                                ? `${chosen.displayName} · ${chosen.deploymentName}`
                                : null
                            })()}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {modelChoices
                            .filter((deployment) =>
                              activeSelectedDeploymentIds.includes(
                                deployment.id
                              )
                            )
                            .map((deployment) => (
                              <SelectItem
                                key={deployment.id}
                                value={deployment.id}
                              >
                                {deployment.displayName} ·{" "}
                                {deployment.deploymentName}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ) : null}
                </div>
              ) : null}
              {modelDeploymentsQuery.isSuccess ? (
                <div
                  aria-labelledby="agent-models-voice"
                  className="space-y-3 border-t border-border pt-4"
                  role="group"
                >
                  <div>
                    <h4
                      className="text-sm font-medium text-foreground"
                      id="agent-models-voice"
                    >
                      {t("agents.voiceModel")}
                    </h4>
                    <p className="text-xs leading-5 text-muted-foreground">
                      {t("agents.voiceModelHint")}
                    </p>
                  </div>
                  {voiceChoices.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      {t("agents.noVoiceModels")}
                    </p>
                  ) : (
                    <RadioGroup
                      aria-labelledby="agent-models-voice"
                      className="grid gap-2 sm:grid-cols-2"
                      disabled={!canSave}
                      onValueChange={(value) => {
                        if (typeof value === "string")
                          setVoiceDeploymentId(value)
                      }}
                      value={activeVoiceDeploymentId}
                    >
                      {[
                        {
                          id: noVoice,
                          title: t("agents.noVoiceModel"),
                          detail: t("agents.noVoiceModelHint"),
                        },
                        ...voiceChoices.map((deployment) => ({
                          id: deployment.id,
                          title: deployment.displayName,
                          detail: `${deployment.modelName} · ${deployment.deploymentName}`,
                        })),
                      ].map((choice) => (
                        <label
                          className="flex min-w-0 cursor-pointer items-start gap-3 rounded-lg border border-border p-3 has-data-checked:border-primary has-data-checked:bg-primary/5"
                          key={choice.id}
                        >
                          <RadioGroupItem
                            className="mt-0.5"
                            value={choice.id}
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-foreground">
                              {choice.title}
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                              {choice.detail}
                            </span>
                          </span>
                        </label>
                      ))}
                    </RadioGroup>
                  )}
                </div>
              ) : null}
            </FormSection>
            <FormSection
              description={t("agents.page.chatHint")}
              id="agent-section-chat"
              title={t("agents.page.chat")}
            >
              <AgentChatDisplayField
                disabled={!canSave}
                hideFunctionCalls={
                  (sessionSetup ?? agent?.sessionSetup)?.hideFunctionCalls ??
                  false
                }
                onChange={(hideFunctionCalls) =>
                  setSessionSetup({
                    ...emptySessionSetup,
                    ...(sessionSetup ?? agent?.sessionSetup ?? {}),
                    hideFunctionCalls,
                  })
                }
              />
            </FormSection>
            <FormSection
              description={t("agents.page.instructionsHint")}
              id="agent-section-instructions"
              stacked
              title={t("agents.instructions")}
            >
              <div className="space-y-1.5">
                <Label className="sr-only" htmlFor="agent-editor-instructions">
                  {t("agents.instructions")}
                </Label>
                {policyVersion ? (
                  <Badge variant="muted">
                    {t("agents.instructionsPolicy")}: {policyVersion}
                  </Badge>
                ) : null}
                <MarkdownEditor
                  actions={
                    canSave && instructions.trim().length === 0 ? (
                      <Button
                        onClick={() =>
                          setInstructions(DEFAULT_INSTRUCTIONS_TEMPLATE)
                        }
                        size="sm"
                        type="button"
                        variant="ghost"
                      >
                        {t("agents.instructionsTemplate")}
                      </Button>
                    ) : null
                  }
                  defaultView="split"
                  disabled={!canSave}
                  id="agent-editor-instructions"
                  maxLength={INSTRUCTIONS_MAX_LENGTH}
                  onChange={setInstructions}
                  renderPreview={(markdown) => (
                    <AssistantMarkdown content={markdown} />
                  )}
                  value={instructions}
                />
              </div>
            </FormSection>
          </SectionCard>
        ) : null}
        {section === "tools" ? (
          <div className="space-y-4">
            <AgentFunctionsField
              disabled={!canSave}
              isNewAgent={agentId === null}
              onChange={setFunctionSelection}
              selection={functionSelection}
              storedSelection={agent?.functions}
            />
            <AgentOntologyField
              canBrowse={hasPermission(session, PermissionCode.OntologyView)}
              disabled={!canSave}
              onChange={setOntologySelection}
              onEnableQuery={() =>
                setFunctionSelection([
                  ...new Set([
                    ...(functionSelection ?? agent?.functions ?? []),
                    "objects.query",
                  ]),
                ])
              }
              queryEnabled={
                agentId === null && functionSelection === null
                  ? undefined
                  : (functionSelection ?? agent?.functions ?? []).includes(
                      "objects.query"
                    )
              }
              selection={ontologySelection}
              stored={agent?.ontology}
            />
            {/* Phase 18: connectors live in the session setup (frozen with each version); edited here with the other tools. */}
            <AgentConnectorsField
              disabled={!canSave}
              value={(sessionSetup ?? agent?.sessionSetup)?.connectors ?? []}
              onChange={(connectors) =>
                setSessionSetup({
                  ...emptySessionSetup,
                  ...(sessionSetup ?? agent?.sessionSetup ?? {}),
                  connectors,
                })
              }
              onPersonalChange={(personalPlugins) =>
                setSessionSetup({
                  ...emptySessionSetup,
                  ...(sessionSetup ?? agent?.sessionSetup ?? {}),
                  personalPlugins,
                })
              }
              personal={
                (sessionSetup ?? agent?.sessionSetup)?.personalPlugins ?? false
              }
            />
          </div>
        ) : null}
        {section === "session" ? (
          <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(320px,400px)]">
            <AgentSessionSetupField
              disabled={!canSave}
              onChange={setSessionSetup}
              stored={agent?.sessionSetup}
              value={sessionSetup}
            />
            <div className="min-w-0 xl:sticky xl:top-20">
              {agentId !== null && canSave ? (
                <AgentSessionPreview
                  agentId={agentId}
                  inputs={agent?.sessionSetup?.inputs ?? []}
                />
              ) : null}
            </div>
          </div>
        ) : null}
        {section === "knowledge" ? (
          agentId !== null && canManageKnowledge ? (
            <SectionCard>
              <FormSection
                description={t("agents.knowledgeDescription")}
                id="agent-section-knowledge"
                title={t("agents.knowledgeFiles")}
              >
                {canUploadKnowledge ? (
                  <div className="space-y-1.5">
                    <Label htmlFor="agent-knowledge-file">
                      {t("agents.fileName")}
                    </Label>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <div className="min-w-0 flex-1">
                        <FilePicker
                          accept={knowledgeFileAccept}
                          file={knowledgeFile}
                          id="agent-knowledge-file"
                          key={fileInputKey}
                          onChange={setKnowledgeFile}
                        />
                      </div>
                      <Button
                        disabled={
                          !knowledgeFile || knowledgeUploadState.isLoading
                        }
                        onClick={() => {
                          void uploadKnowledgeFile()
                        }}
                        type="button"
                        variant="outline"
                      >
                        {knowledgeUploadState.isLoading ? (
                          <RefreshCw
                            aria-hidden="true"
                            className="animate-spin"
                          />
                        ) : (
                          <CloudUpload aria-hidden="true" />
                        )}
                        {t("agents.uploadFiles")}
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {t("agents.fileTypes")}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {t("agents.knowledgeArchived")}
                  </p>
                )}
                {knowledgeNotice ? (
                  <p className="text-xs text-muted-foreground" role="status">
                    {knowledgeNotice}
                  </p>
                ) : null}
                {knowledgeFilesQuery.isLoading ? (
                  <div
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                    role="status"
                  >
                    <RefreshCw
                      aria-hidden="true"
                      className="size-3.5 animate-spin"
                    />
                    {t("chat.loadingAgents")}
                  </div>
                ) : null}
                {knowledgeFilesQuery.isError ? (
                  <p className="text-xs text-destructive" role="alert">
                    {getApiErrorMessage(
                      knowledgeFilesQuery.error,
                      t("agents.fileListFailed")
                    )}
                  </p>
                ) : null}
                {knowledgeFilesQuery.data?.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    {t("agents.noFiles")}
                  </p>
                ) : null}
                {knowledgeFilesQuery.data &&
                knowledgeFilesQuery.data.length > 0 ? (
                  <AgentKnowledgeFileList
                    agentId={agentId}
                    files={knowledgeFilesQuery.data}
                  />
                ) : null}
              </FormSection>
            </SectionCard>
          ) : null
        ) : null}
        {/* Knowledge files upload on their own; the other sections share one Save. */}
        {section !== "knowledge" ? (
          <div className="sticky bottom-4 z-10 mr-16 ml-auto flex w-fit gap-2 rounded-xl border border-border bg-card p-2 shadow-lg">
            <Button onClick={onClose} type="button" variant="outline">
              {t("common.cancel")}
            </Button>
            {canSave ? (
              <Button
                disabled={
                  (!canViewModels && !keepsCurrentModels) ||
                  isSaving ||
                  isLoading ||
                  isError ||
                  modelDeploymentsQuery.isLoading ||
                  modelDeploymentsQuery.isError ||
                  activeSelectedDeploymentIds.length === 0 ||
                  !activeSelectedDeploymentIds.includes(
                    activeDefaultDeploymentId
                  )
                }
                type="submit"
              >
                {isSaving ? (
                  <RefreshCw aria-hidden="true" className="animate-spin" />
                ) : null}
                {t("common.save")}
              </Button>
            ) : null}
          </div>
        ) : null}
      </form>
    </>
  )
}
