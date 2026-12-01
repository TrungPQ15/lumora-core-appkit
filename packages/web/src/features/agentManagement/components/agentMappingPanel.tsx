"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import {
  Badge,
  Button,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Spinner,
} from "@trungpq15/lumora-core-web/components/controls"
import { getContractAwareErrorMessage } from "@trungpq15/lumora-core-web/shared/api/contractQuery"
import { useLumoraProduct } from "@trungpq15/lumora-core-web/features/product"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import {
  useAgentFunctionMappingsQuery,
  useUpdateAgentFunctionMappingMutation,
} from "../api/agentMappingApi"
import {
  isAssignableCandidate,
  mappedFunctions,
  sortCandidates,
  unmappedFunctions,
  type AgentFunctionCandidate,
  type AgentFunctionMapping,
} from "../model/agentMappingContracts"

const unassigned = "__none__"

type Notice = Readonly<{ error: boolean; message: string }>

/**
 * Lets an administrator bind product functions (keys from the backend catalog) to agents, e.g. which agent
 * runs the speaking exam. Only mapped functions are listed; new ones are added with a key and an agent select.
 */
export function AgentMappingPanel() {
  const { t } = useLocale()
  const query = useAgentFunctionMappingsQuery()
  const data = query.currentData
  const [adding, setAdding] = useState(false)
  const mapped = data ? mappedFunctions(data.functions) : []
  const available = data ? unmappedFunctions(data.functions) : []
  return (
    <section
      aria-labelledby="agent-mapping-title"
      className="overflow-hidden rounded-lg border border-border bg-card"
      data-agent-mapping="true"
    >
      <header className="flex items-center gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-sm font-semibold" id="agent-mapping-title">
            {t("settings.agentMapping.title")}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t("settings.agentMapping.scope")}
          </p>
        </div>
      </header>
      <div className="space-y-4 p-4 sm:p-5">
        {query.isLoading ? (
          <p className="flex items-center gap-2 text-xs" role="status">
            <Spinner className="size-4" />
            {t("common.loading")}
          </p>
        ) : null}
        {query.isError ? (
          <div className="space-y-2">
            <p className="text-xs text-destructive" role="alert">
              {getContractAwareErrorMessage(
                query.error,
                t("settings.agentMapping.loadFailed")
              )}
            </p>
            <Button
              disabled={query.isFetching}
              onClick={() => {
                void query.refetch()
              }}
              size="sm"
              variant="outline"
            >
              {t("dashboard.retry")}
            </Button>
          </div>
        ) : null}
        {data ? (
          <>
            {mapped.length ? (
              <ul className="divide-y divide-border/70">
                {mapped.map((mapping) => (
                  <li className="py-4 first:pt-0 last:pb-0" key={mapping.key}>
                    <AgentMappingRow
                      busy={query.isFetching}
                      candidates={data.candidates}
                      key={mapping.key}
                      mapping={mapping}
                      onReload={() => {
                        void query.refetch()
                      }}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground">
                {t("settings.agentMapping.empty")}
              </p>
            )}
            {adding && available.length ? (
              <AddAgentMapping
                candidates={data.candidates}
                functions={available}
                onDone={() => setAdding(false)}
              />
            ) : null}
            {!adding ? (
              <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-4">
                <Button
                  data-agent-mapping-add
                  disabled={!available.length || !data.candidates.length}
                  onClick={() => setAdding(true)}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  <Plus />
                  {t("settings.agentMapping.add")}
                </Button>
                {!available.length ? (
                  <p className="text-xs text-muted-foreground">
                    {t("settings.agentMapping.allMapped")}
                  </p>
                ) : null}
              </div>
            ) : null}
            {data.candidates.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                {t("settings.agentMapping.noAgents")}
              </p>
            ) : null}
          </>
        ) : null}
      </div>
    </section>
  )
}

/** Agent functions Lumora Core declares itself; their labels are Core messages. */
const coreAgentFunctions = ["contentTranslator"]

/**
 * Function keys come from the API; the product supplies the labels of the ones it knows
 * (`LumoraProduct.agentFunctions`). Unknown keys show as they are.
 */
function useAgentFunctionText() {
  const { t } = useLocale()
  // Core's own functions (2026-11-28: the content translator) come before the product's.
  const known = [
    ...coreAgentFunctions,
    ...(useLumoraProduct().agentFunctions ?? []),
  ]
  const isKnown = (key: string) => known.includes(key)
  const text = (
    kind: "function" | "functionHint" | "unassignedHint",
    key: string
  ) => t(`settings.agentMapping.${kind}.${key}` as MessageKey)
  return {
    label: (key: string) => (isKnown(key) ? text("function", key) : key),
    hint: (key: string) => (isKnown(key) ? text("functionHint", key) : null),
    unassignedHint: (key: string) =>
      isKnown(key)
        ? text("unassignedHint", key)
        : t("settings.agentMapping.unassignedHint.generic"),
  }
}

/** Select value meaning "use the agent's default model". */
const defaultModel = "default"

/** One of the agent's enabled models for a function; the agent's default model is the first choice. */
function FunctionModelSelect({
  id,
  candidate,
  value,
  disabled,
  onChange,
}: Readonly<{
  id: string
  candidate: AgentFunctionCandidate | undefined
  value: string
  disabled: boolean
  onChange: (value: string) => void
}>) {
  const { t } = useLocale()
  const models = candidate?.models ?? []
  const fallback = models.find((model) => model.isDefault)
  // The line under the row names the model in use, so the choice stays short enough to read.
  const label =
    value === defaultModel
      ? t("settings.agentMapping.defaultModel")
      : (models.find((model) => model.id === value)?.displayName ?? value)
  return (
    <div className="min-w-0 space-y-1.5">
      <Label htmlFor={id}>{t("settings.agentMapping.model")}</Label>
      <Select
        disabled={disabled || !candidate}
        onValueChange={(next) => {
          if (next !== null) onChange(next)
        }}
        value={value}
      >
        <SelectTrigger className="w-full" id={id}>
          <SelectValue>{label}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={defaultModel}>
            {t("settings.agentMapping.defaultModel")}
            {fallback ? (
              <span className="ml-2 text-xs text-muted-foreground">
                {fallback.displayName}
              </span>
            ) : null}
          </SelectItem>
          {models.map((model) => (
            <SelectItem key={model.id} value={model.id}>
              {model.displayName}
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                {model.deploymentName}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function AgentMappingRow({
  mapping,
  candidates,
  busy,
  onReload,
}: {
  mapping: AgentFunctionMapping
  candidates: readonly AgentFunctionCandidate[]
  busy: boolean
  onReload: () => void
}) {
  const { t } = useLocale()
  const [update, updateState] = useUpdateAgentFunctionMappingMutation()
  const [draft, setDraft] = useState<Readonly<{
    base: string
    value: string
    model: string
  }> | null>(null)
  const [notice, setNotice] = useState<Notice | null>(null)
  const [conflict, setConflict] = useState(false)
  const functionText = useAgentFunctionText()
  const hint = functionText.hint(mapping.key)
  const options = sortCandidates(candidates, mapping.requiredMode)
  const current = mapping.agentId ?? unassigned
  const currentModel = mapping.modelDeploymentId ?? defaultModel
  const base = `${current}|${currentModel}`
  // A draft made against an older assignment is dropped once the server value changes.
  const selected = draft !== null && draft.base === base ? draft.value : current
  const selectedModel =
    draft !== null && draft.base === base ? draft.model : currentModel
  const [removing, setRemoving] = useState(false)
  const dirty = selected !== current || selectedModel !== currentModel
  const selectedName =
    selected === unassigned
      ? t("settings.agentMapping.none")
      : (candidates.find((candidate) => candidate.id === selected)?.name ??
        mapping.agentName ??
        selected)
  const fieldId = `agent-mapping-${mapping.key}`
  const status =
    mapping.agentId === null
      ? "unassigned"
      : mapping.usable
        ? "active"
        : "unusable"

  async function save(agentId = selected === unassigned ? null : selected) {
    setNotice(null)
    try {
      await update({
        key: mapping.key,
        agentId,
        expectedVersion: mapping.version,
        modelDeploymentId:
          agentId === null || selectedModel === defaultModel
            ? null
            : selectedModel,
      }).unwrap()
      notify.success(t("settings.agentMapping.saved"))
    } catch (error) {
      const isConflict =
        typeof error === "object" &&
        error !== null &&
        "status" in error &&
        error.status === 409
      setConflict(isConflict)
      setNotice({
        error: true,
        message: isConflict
          ? t("settings.agentMapping.conflict")
          : getContractAwareErrorMessage(
              error,
              t("settings.agentMapping.saveFailed")
            ),
      })
    }
  }

  return (
    <div
      className="grid gap-3 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-8"
      data-agent-function={mapping.key}
      data-mapping-status={status}
    >
      <div className="min-w-0 space-y-1.5">
        <p className="text-sm font-medium" title={mapping.key}>
          {functionText.label(mapping.key)}
        </p>
        {hint ? (
          <p className="text-xs leading-5 text-muted-foreground">{hint}</p>
        ) : null}
        <div className="flex flex-wrap gap-1.5">
          <Badge variant={status === "active" ? "success" : "warning"}>
            {t(`settings.agentMapping.status.${status}`)}
          </Badge>
          <Badge variant="outline">
            {t("settings.agentMapping.requires")}: {mapping.requiredMode}
          </Badge>
        </div>
      </div>
      <div className="min-w-0 space-y-2">
        <div className="grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
          <div className="min-w-0 space-y-1.5">
            <Label htmlFor={fieldId}>{t("settings.agentMapping.agent")}</Label>
            <Select
              disabled={updateState.isLoading}
              onValueChange={(value) => {
                if (value === null) return
                setDraft({
                  base,
                  value,
                  model: value === current ? currentModel : defaultModel,
                })
                setNotice(null)
                setConflict(false)
              }}
              value={selected}
            >
              <SelectTrigger className="w-full" id={fieldId}>
                <SelectValue>{selectedName}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {options.map((candidate) => {
                  const assignable = isAssignableCandidate(
                    candidate,
                    mapping.requiredMode
                  )
                  return (
                    <SelectItem
                      disabled={!assignable && candidate.id !== current}
                      key={candidate.id}
                      value={candidate.id}
                    >
                      {candidate.name}
                      <span className="ml-2 text-xs text-muted-foreground">
                        {candidate.interactionMode ??
                          t("settings.agentMapping.noBinding")}
                        {candidate.ready
                          ? ""
                          : ` · ${t("settings.agentMapping.notReady")}`}
                      </span>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
          <FunctionModelSelect
            candidate={candidates.find(
              (candidate) => candidate.id === selected
            )}
            disabled={updateState.isLoading || selected === unassigned}
            id={`${fieldId}-model`}
            onChange={(model) => {
              setDraft({ base, value: selected, model })
              setNotice(null)
              setConflict(false)
            }}
            value={selectedModel}
          />
          {removing ? (
            <span className="flex gap-1">
              <Button
                data-agent-mapping-confirm-remove
                disabled={busy || updateState.isLoading}
                onClick={() => {
                  setRemoving(false)
                  void save(null)
                }}
                type="button"
                variant="destructive"
              >
                {t("settings.agentMapping.confirmRemove")}
              </Button>
              <Button
                onClick={() => setRemoving(false)}
                type="button"
                variant="ghost"
              >
                {t("common.cancel")}
              </Button>
            </span>
          ) : (
            <Button
              aria-label={t("settings.agentMapping.remove")}
              data-agent-mapping-remove
              disabled={busy || updateState.isLoading}
              onClick={() => setRemoving(true)}
              size="icon"
              title={t("settings.agentMapping.remove")}
              type="button"
              variant="ghost"
            >
              <Trash2 />
            </Button>
          )}
        </div>
        {/* Save appears only when something changed, so an untouched page has no row of greyed-out buttons. */}
        {dirty ? (
          <div className="flex gap-2">
            <Button
              disabled={conflict || busy || updateState.isLoading}
              loading={updateState.isLoading}
              onClick={() => {
                void save()
              }}
              size="sm"
              type="button"
            >
              {t("common.save")}
            </Button>
            <Button
              disabled={updateState.isLoading}
              onClick={() => {
                setDraft(null)
                setNotice(null)
                setConflict(false)
              }}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
          </div>
        ) : null}
        {mapping.agentId !== null && mapping.modelName ? (
          <p className="text-xs text-muted-foreground" data-agent-mapping-model>
            {t("settings.agentMapping.modelInUse").replace(
              "{model}",
              mapping.modelName
            )}
          </p>
        ) : null}
        {mapping.agentId !== null && !mapping.usable ? (
          <p className="text-xs text-warning" role="status">
            {t("settings.agentMapping.unusableHint")}
          </p>
        ) : null}
        {mapping.agentId === null ? (
          <p className="text-xs text-muted-foreground">
            {functionText.unassignedHint(mapping.key)}
          </p>
        ) : null}
        {notice ? (
          <div className="flex flex-wrap items-center gap-2">
            <p
              className={
                notice.error
                  ? "text-xs text-destructive"
                  : "text-xs text-success"
              }
              role={notice.error ? "alert" : "status"}
            >
              {notice.message}
            </p>
            {conflict ? (
              <Button
                onClick={onReload}
                size="sm"
                type="button"
                variant="outline"
              >
                {t("settings.agentMapping.reload")}
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}

function AddAgentMapping({
  functions,
  candidates,
  onDone,
}: {
  functions: readonly AgentFunctionMapping[]
  candidates: readonly AgentFunctionCandidate[]
  onDone: () => void
}) {
  const { t } = useLocale()
  const functionText = useAgentFunctionText()
  const [update, updateState] = useUpdateAgentFunctionMappingMutation()
  const [key, setKey] = useState(functions[0]?.key ?? "")
  const [agentId, setAgentId] = useState<string | null>(null)
  const [model, setModel] = useState(defaultModel)
  const [error, setError] = useState<string | null>(null)
  const mapping = functions.find((item) => item.key === key) ?? null
  const options = mapping
    ? sortCandidates(candidates, mapping.requiredMode)
    : []
  const chosen =
    agentId &&
    mapping &&
    options.some(
      (item) =>
        item.id === agentId && isAssignableCandidate(item, mapping.requiredMode)
    )
      ? agentId
      : null

  async function add() {
    if (!mapping || !chosen) return
    setError(null)
    try {
      await update({
        key: mapping.key,
        agentId: chosen,
        expectedVersion: mapping.version,
        modelDeploymentId: model === defaultModel ? null : model,
      }).unwrap()
      onDone()
    } catch (failure) {
      const isConflict =
        typeof failure === "object" &&
        failure !== null &&
        "status" in failure &&
        failure.status === 409
      setError(
        isConflict
          ? t("settings.agentMapping.conflict")
          : getContractAwareErrorMessage(
              failure,
              t("settings.agentMapping.saveFailed")
            )
      )
    }
  }

  return (
    <div
      className="space-y-3 rounded-md border border-primary/30 bg-primary/5 p-4"
      data-agent-mapping-new
    >
      <p className="text-sm font-medium">
        {t("settings.agentMapping.addTitle")}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="agent-mapping-new-key">
            {t("settings.agentMapping.key")}
          </Label>
          <Select
            onValueChange={(value) => {
              if (value === null) return
              setKey(value)
              setAgentId(null)
              setModel(defaultModel)
            }}
            value={key}
          >
            <SelectTrigger className="w-full" id="agent-mapping-new-key">
              <SelectValue>
                {key
                  ? functionText.label(key)
                  : t("settings.agentMapping.chooseKey")}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {functions.map((item) => (
                <SelectItem key={item.key} value={item.key}>
                  {functionText.label(item.key)}
                  <span className="ml-2 font-mono text-xs text-muted-foreground">
                    {item.key}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {mapping && functionText.hint(mapping.key) ? (
            <p className="text-xs leading-5 text-muted-foreground">
              {functionText.hint(mapping.key)}
            </p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="agent-mapping-new-agent">
            {t("settings.agentMapping.agent")}
          </Label>
          <Select
            disabled={!mapping}
            onValueChange={(value) => {
              if (value !== null) {
                setAgentId(value)
                setModel(defaultModel)
              }
            }}
            value={chosen ?? ""}
          >
            <SelectTrigger className="w-full" id="agent-mapping-new-agent">
              <SelectValue>
                {chosen
                  ? options.find((item) => item.id === chosen)?.name
                  : t("settings.agentMapping.chooseAgent")}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {options.map((candidate) => (
                <SelectItem
                  disabled={
                    !mapping ||
                    !isAssignableCandidate(candidate, mapping.requiredMode)
                  }
                  key={candidate.id}
                  value={candidate.id}
                >
                  {candidate.name}
                  <span className="ml-2 text-xs text-muted-foreground">
                    {candidate.interactionMode ??
                      t("settings.agentMapping.noBinding")}
                    {candidate.ready
                      ? ""
                      : ` · ${t("settings.agentMapping.notReady")}`}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {mapping ? (
            <p className="text-xs text-muted-foreground">
              {t("settings.agentMapping.requires")}: {mapping.requiredMode}
            </p>
          ) : null}
        </div>
        <div className="sm:col-span-2 sm:max-w-[50%] sm:pr-1.5">
          <FunctionModelSelect
            candidate={options.find((item) => item.id === chosen)}
            disabled={!chosen}
            id="agent-mapping-new-model"
            onChange={setModel}
            value={model}
          />
        </div>
      </div>
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <div className="flex gap-2">
        <Button
          data-agent-mapping-save-new
          disabled={!chosen || updateState.isLoading}
          loading={updateState.isLoading}
          onClick={() => {
            void add()
          }}
          size="sm"
          type="button"
        >
          {t("settings.agentMapping.addConfirm")}
        </Button>
        <Button onClick={onDone} size="sm" type="button" variant="outline">
          {t("common.cancel")}
        </Button>
      </div>
    </div>
  )
}
