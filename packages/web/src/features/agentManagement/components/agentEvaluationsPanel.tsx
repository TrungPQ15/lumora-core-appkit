"use client"

import {
  anyPending,
  pollWhilePending,
} from "@trungpq15/lumora-core-web/shared/api/pendingPolling"
import {
  pillTabClass,
  pillTabListClass,
} from "@trungpq15/lumora-core-web/shared/components/pillTabs"
import type { AgentInputDefinition } from "@trungpq15/lumora-ai-sdk"
import {
  AgentInputFields,
  inputValuesFromText,
} from "@trungpq15/lumora-core-web/features/agentManagement/components/agentSessionPreview"

import { useId, useState, type SubmitEvent } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  Play,
  Plus,
  RefreshCw,
  Settings2,
  ThumbsDown,
  ThumbsUp,
  Trash2,
} from "lucide-react"
import {
  Badge,
  Button,
  Checkbox,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useAddEvaluationCaseMutation,
  useCreateEvaluationSuiteMutation,
  useGetFeedbackSummaryQuery,
  useListMyNotHelpfulAnswersQuery,
  useUpdateEvaluationSuiteMutation,
  useDeleteEvaluationCaseMutation,
  useGetEvaluationRunQuery,
  useListEvaluationModelsQuery,
  useListEvaluationRunsQuery,
  useListEvaluationSuitesQuery,
  usePromoteEvaluationRunMutation,
  useSaveEvaluationScheduleMutation,
  useStartEvaluationRunMutation,
  agentEvaluationsApi,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentEvaluationsApi"
import type { EvaluationSuite } from "@trungpq15/lumora-ai-sdk"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const evaluationFunctions = [
  "knowledge.search",
  "objects.query",
  "skills.load",
] as const

/**
 * An agent's evaluation suites (Phase 8; reorganised 2026-11-20 because the panel was hard to follow): a short
 * "how it works", a suite picker with its settings, then the suite's cases and its runs on two sub-tabs.
 */
// A run still being worked on: its list and results are asked for again until it ends.
const pendingRunStatuses: ReadonlySet<string> = new Set(["Queued", "Running"])

export function AgentEvaluationsPanel({
  agent,
}: Readonly<{
  agent: Readonly<{
    id: string
    name: string
    sessionInputs?: readonly AgentInputDefinition[] | null
  }>
}>) {
  const { t } = useLocale()
  const suites = useListEvaluationSuitesQuery(agent.id)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const selected =
    suites.data?.find((suite) => suite.id === selectedId) ??
    suites.data?.[0] ??
    null

  return (
    <div className="space-y-6">
      <section
        aria-label={t("agents.evaluations.howTitle")}
        className="grid gap-3 rounded-md border border-border bg-muted/30 p-4 md:grid-cols-3"
      >
        {(
          [
            "agents.evaluations.how1",
            "agents.evaluations.how2",
            "agents.evaluations.how3",
          ] as const
        ).map((key, index) => (
          <div className="flex gap-3" key={key}>
            <span
              aria-hidden="true"
              className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
            >
              {index + 1}
            </span>
            <p className="text-sm leading-6 text-foreground">{t(key)}</p>
          </div>
        ))}
      </section>

      <FeedbackSummary agentId={agent.id} />

      {suites.isError ? (
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(suites.error, t("agents.evaluations.failed"))}
        </p>
      ) : null}

      <div className="flex flex-wrap items-end gap-2">
        {suites.data && suites.data.length > 0 ? (
          <div className="min-w-0 space-y-1.5">
            <Label htmlFor="evaluation-suite">
              {t("agents.evaluations.suite")}
            </Label>
            <Select
              onValueChange={(value) => {
                if (typeof value === "string") setSelectedId(value)
              }}
              value={selected?.id ?? ""}
            >
              <SelectTrigger
                className="h-10 w-72 max-w-full"
                id="evaluation-suite"
              >
                <SelectValue>
                  {selected
                    ? fillMessage(t("agents.evaluations.suiteOption"), {
                        name: selected.name,
                        count: selected.cases.length,
                      })
                    : null}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {suites.data.map((suite) => (
                  <SelectItem key={suite.id} value={suite.id}>
                    {fillMessage(t("agents.evaluations.suiteOption"), {
                      name: suite.name,
                      count: suite.cases.length,
                    })}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}
        {selected ? (
          <Button
            className="h-10"
            onClick={() => setSettingsOpen(true)}
            type="button"
            variant="outline"
          >
            <Settings2 aria-hidden="true" />
            {t("agents.evaluations.settings")}
          </Button>
        ) : null}
        <Button
          className="h-10"
          onClick={() => setCreating(true)}
          type="button"
          variant={suites.data?.length ? "outline" : "default"}
        >
          <Plus aria-hidden="true" />
          {t("agents.evaluations.newSuite")}
        </Button>
      </div>

      {suites.data && suites.data.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {t("agents.evaluations.noSuites")}
        </p>
      ) : null}
      {selected ? (
        <SuiteDetail
          agentId={agent.id}
          inputs={agent.sessionInputs ?? []}
          key={selected.id}
          suite={selected}
        />
      ) : null}

      {creating ? (
        <SuiteDialog
          agentId={agent.id}
          onClose={() => setCreating(false)}
          onSaved={(suite) => {
            setSelectedId(suite.id)
            setCreating(false)
          }}
          suite={null}
        />
      ) : null}
      {settingsOpen && selected ? (
        <SuiteDialog
          agentId={agent.id}
          onClose={() => setSettingsOpen(false)}
          onSaved={() => setSettingsOpen(false)}
          suite={selected}
        />
      ) : null}
    </div>
  )
}

/** Create a suite, or rename it and change its pass score. */
function SuiteDialog({
  agentId,
  suite,
  onClose,
  onSaved,
}: Readonly<{
  agentId: string
  suite: EvaluationSuite | null
  onClose: () => void
  onSaved: (suite: EvaluationSuite) => void
}>) {
  const { t } = useLocale()
  const id = useId()
  const [name, setName] = useState(suite?.name ?? "")
  const [passScore, setPassScore] = useState(String(suite?.passScore ?? 0.7))
  const [error, setError] = useState("")
  const [create, creating] = useCreateEvaluationSuiteMutation()
  const [update, updating] = useUpdateEvaluationSuiteMutation()
  const parsed = Number(passScore)
  const validScore =
    Number.isFinite(parsed) &&
    parsed >= 0.1 &&
    parsed <= 1 &&
    Math.round(parsed * 100) === parsed * 100

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    try {
      const saved = suite
        ? await update({
            agentId,
            suiteId: suite.id,
            name: name.trim(),
            description: suite.description,
            passScore: parsed,
          }).unwrap()
        : await create({ agentId, name: name.trim() }).unwrap()
      if (!suite && parsed !== 0.7)
        await update({
          agentId,
          suiteId: saved.id,
          name: saved.name,
          description: null,
          passScore: parsed,
        }).unwrap()
      onSaved(saved)
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("agents.evaluations.failed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {t(
              suite
                ? "agents.evaluations.settings"
                : "agents.evaluations.newSuite"
            )}
          </DialogTitle>
          <DialogDescription>
            {t("agents.evaluations.suiteHint")}
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={submit}>
          <div className="space-y-1.5">
            <Label htmlFor={`${id}-name`}>
              {t("agents.evaluations.suiteName")}
            </Label>
            <Input
              id={`${id}-name`}
              maxLength={200}
              onChange={(event) => setName(event.target.value)}
              placeholder={t("agents.evaluations.suiteNamePlaceholder")}
              value={name}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`${id}-pass`}>
              {t("agents.evaluations.passScore")}
            </Label>
            <Input
              aria-describedby={`${id}-pass-hint`}
              aria-invalid={!validScore}
              className="w-28 tabular-nums"
              id={`${id}-pass`}
              inputMode="decimal"
              max={1}
              min={0.1}
              onChange={(event) => setPassScore(event.target.value)}
              step={0.05}
              type="number"
              value={passScore}
            />
            <p
              className="text-xs leading-5 text-muted-foreground"
              id={`${id}-pass-hint`}
            >
              {t("agents.evaluations.passScoreHint")}
            </p>
          </div>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <DialogFooter>
            <Button onClick={onClose} type="button" variant="outline">
              {t("common.cancel")}
            </Button>
            <Button
              disabled={
                !name.trim() ||
                !validScore ||
                creating.isLoading ||
                updating.isLoading
              }
              type="submit"
            >
              {t("common.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

type SuiteView = "cases" | "runs"

function SuiteDetail({
  agentId,
  suite,
  inputs,
}: Readonly<{
  agentId: string
  suite: EvaluationSuite
  inputs: readonly AgentInputDefinition[]
}>) {
  const { t } = useLocale()
  const [view, setView] = useState<SuiteView>("cases")
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState("")
  const [deleteCase] = useDeleteEvaluationCaseMutation()
  const casePages = useClientPagination(suite.cases, 10)
  const models = useListEvaluationModelsQuery(agentId)
  // Models chosen for runs and the run whose results are open; a case's play button runs only that case.
  const [chosen, setChosen] = useState<string[]>([])
  const [openRun, setOpenRun] = useState<string | null>(null)
  const [start, starting] = useStartEvaluationRunMutation()
  const defaultModel =
    models.data?.find((model) => model.isDefault) ?? models.data?.[0]
  const runModels = chosen.length
    ? chosen
    : defaultModel
      ? [defaultModel.aiModelDeploymentId]
      : []

  async function runCase(caseId: string) {
    setError("")
    try {
      const created = await start({
        agentId,
        suiteId: suite.id,
        modelDeploymentIds: runModels,
        caseIds: [caseId],
      }).unwrap()
      setOpenRun(created.id)
      setView("runs")
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("agents.evaluations.failed")))
    }
  }

  const tabs: ReadonlyArray<Readonly<{ id: SuiteView; label: string }>> = [
    {
      id: "cases",
      label: fillMessage(t("agents.evaluations.casesTab"), {
        count: suite.cases.length,
      }),
    },
    { id: "runs", label: t("agents.evaluations.runsTab") },
  ]

  return (
    <div className="space-y-5">
      <div aria-label={suite.name} className={pillTabListClass} role="tablist">
        {tabs.map((tab) => (
          <Button
            aria-selected={view === tab.id}
            className={`${pillTabClass(view === tab.id)} h-full rounded-md`}
            key={tab.id}
            onClick={() => setView(tab.id)}
            role="tab"
            type="button"
            variant="ghost"
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {view === "cases" ? (
        <section className="space-y-4" role="tabpanel">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              {t("agents.evaluations.casesHint")}
            </p>
            <Button onClick={() => setAdding(true)} type="button">
              <Plus aria-hidden="true" />
              {t("agents.evaluations.addCase")}
            </Button>
          </div>
          {suite.cases.length === 0 ? (
            <p className="rounded-md border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              {t("agents.evaluations.noCases")}
            </p>
          ) : (
            <div className="overflow-hidden rounded-md border border-border">
              <ol className="divide-y divide-border">
                {casePages.pageItems.map((item, pageIndex) => {
                  const index = casePages.offset + pageIndex
                  return (
                    <li
                      className="flex items-start justify-between gap-3 px-4 py-3"
                      key={item.id}
                    >
                      <div className="min-w-0 space-y-1.5">
                        <p className="text-sm text-foreground">
                          <span className="mr-1 text-muted-foreground">
                            {index + 1}.
                          </span>
                          {item.question}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {item.expectedFunctions.map((name) => (
                            <Badge key={name} variant="secondary">
                              <code className="font-mono">{name}</code>
                            </Badge>
                          ))}
                          {item.expectedPhrases.map((phrase) => (
                            <Badge key={phrase} variant="outline">
                              “{phrase}”
                            </Badge>
                          ))}
                          {item.rubric ? (
                            <Badge variant="outline">
                              {t("agents.evaluations.rubric")}
                            </Badge>
                          ) : null}
                          {item.sourceRunId ? (
                            <Badge variant="outline">
                              {t("agents.evaluations.fromRun")}
                            </Badge>
                          ) : null}
                        </div>
                      </div>
                      <span className="flex shrink-0 gap-1">
                        <Button
                          aria-label={fillMessage(
                            t("agents.evaluations.runCase"),
                            { number: index + 1 }
                          )}
                          disabled={
                            starting.isLoading || runModels.length === 0
                          }
                          onClick={() => void runCase(item.id)}
                          size="icon-sm"
                          title={fillMessage(t("agents.evaluations.runCase"), {
                            number: index + 1,
                          })}
                          type="button"
                          variant="ghost"
                        >
                          <Play aria-hidden="true" />
                        </Button>
                        <Button
                          aria-label={fillMessage(
                            t("agents.evaluations.deleteCase"),
                            { number: index + 1 }
                          )}
                          onClick={() =>
                            void deleteCase({
                              agentId,
                              suiteId: suite.id,
                              caseId: item.id,
                            })
                          }
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                        >
                          <Trash2 aria-hidden="true" />
                        </Button>
                      </span>
                    </li>
                  )
                })}
              </ol>
              <TablePagination
                currentPage={casePages.page}
                onPageChange={casePages.setPage}
                onPageSizeChange={casePages.setPageSize}
                pageSize={casePages.pageSize}
                totalItems={casePages.totalItems}
              />
            </div>
          )}
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <NotHelpfulAnswers
            agentId={agentId}
            onError={setError}
            suiteId={suite.id}
          />
        </section>
      ) : (
        <div role="tabpanel">
          <Runs
            agentId={agentId}
            chosen={chosen}
            onChosen={setChosen}
            onOpenRun={setOpenRun}
            openRun={openRun}
            suite={suite}
          />
        </div>
      )}

      {adding ? (
        <CaseDialog
          agentId={agentId}
          inputs={inputs}
          onClose={() => setAdding(false)}
          suiteId={suite.id}
        />
      ) : null}
    </div>
  )
}

/** A new case: the question, and how its answer is graded (functions it must call, phrases it must contain, a rubric). */
function CaseDialog({
  agentId,
  suiteId,
  inputs,
  onClose,
}: Readonly<{
  agentId: string
  suiteId: string
  inputs: readonly AgentInputDefinition[]
  onClose: () => void
}>) {
  const { t } = useLocale()
  const id = useId()
  const [question, setQuestion] = useState("")
  const [functions, setFunctions] = useState<string[]>([])
  const [phrases, setPhrases] = useState("")
  const [rubric, setRubric] = useState("")
  const [inputText, setInputText] = useState<Record<string, string>>({})
  const [error, setError] = useState("")
  const [addCase, adding] = useAddEvaluationCaseMutation()

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    try {
      await addCase({
        agentId,
        suiteId,
        body: {
          question: question.trim(),
          expectedFunctions:
            functions as (typeof evaluationFunctions)[number][],
          expectedPhrases: phrases
            .split(",")
            .map((phrase) => phrase.trim())
            .filter(Boolean),
          rubric: rubric.trim() || null,
          ...(inputs.length
            ? { inputs: inputValuesFromText(inputs, inputText) }
            : {}),
        },
      }).unwrap()
      onClose()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("agents.evaluations.failed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("agents.evaluations.addCase")}</DialogTitle>
          <DialogDescription>
            {t("agents.evaluations.caseHint")}
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-5" onSubmit={submit}>
          <div className="space-y-1.5">
            <Label htmlFor={`${id}-question`}>
              {t("agents.evaluations.question")}
            </Label>
            <Textarea
              id={`${id}-question`}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder={t("agents.evaluations.questionPlaceholder")}
              rows={3}
              value={question}
            />
          </div>
          {inputs.length ? (
            <AgentInputFields
              disabled={adding.isLoading}
              idPrefix={`${id}-input`}
              inputs={inputs}
              onChange={(name, value) =>
                setInputText((current) => ({ ...current, [name]: value }))
              }
              values={inputText}
            />
          ) : null}
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-foreground">
              {t("agents.evaluations.expectedFunctions")}
            </legend>
            <p className="text-xs leading-5 text-muted-foreground">
              {t("agents.evaluations.functionsHint")}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {evaluationFunctions.map((name) => (
                <label className="flex items-center gap-2 text-sm" key={name}>
                  <Checkbox
                    checked={functions.includes(name)}
                    onCheckedChange={(checked) =>
                      setFunctions((current) =>
                        checked
                          ? [...current, name]
                          : current.filter((item) => item !== name)
                      )
                    }
                  />
                  <code className="font-mono text-xs">{name}</code>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="space-y-1.5">
            <Label htmlFor={`${id}-phrases`}>
              {t("agents.evaluations.phrases")}
            </Label>
            <Input
              aria-describedby={`${id}-phrases-hint`}
              id={`${id}-phrases`}
              onChange={(event) => setPhrases(event.target.value)}
              placeholder={t("agents.evaluations.phrasesPlaceholder")}
              value={phrases}
            />
            <p
              className="text-xs leading-5 text-muted-foreground"
              id={`${id}-phrases-hint`}
            >
              {t("agents.evaluations.phrasesHint")}
            </p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`${id}-rubric`}>
              {t("agents.evaluations.rubric")}
            </Label>
            <Textarea
              aria-describedby={`${id}-rubric-hint`}
              id={`${id}-rubric`}
              onChange={(event) => setRubric(event.target.value)}
              placeholder={t("agents.evaluations.rubricPlaceholder")}
              rows={2}
              value={rubric}
            />
            <p
              className="text-xs leading-5 text-muted-foreground"
              id={`${id}-rubric-hint`}
            >
              {t("agents.evaluations.rubricHint")}
            </p>
          </div>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <DialogFooter>
            <Button onClick={onClose} type="button" variant="outline">
              {t("common.cancel")}
            </Button>
            <Button
              disabled={adding.isLoading || !question.trim()}
              type="submit"
            >
              <Plus aria-hidden="true" />
              {t("agents.evaluations.addCase")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function Runs({
  agentId,
  suite,
  chosen,
  onChosen: setChosen,
  openRun,
  onOpenRun: setOpenRun,
}: Readonly<{
  agentId: string
  suite: EvaluationSuite
  chosen: string[]
  onChosen: (update: (current: string[]) => string[]) => void
  openRun: string | null
  onOpenRun: (runId: string | null) => void
}>) {
  const { t, locale } = useLocale()
  const id = useId()
  const models = useListEvaluationModelsQuery(agentId)
  // Asks again only while a run is queued or running.
  const cachedRuns =
    agentEvaluationsApi.endpoints.listEvaluationRuns.useQueryState({
      agentId,
      suiteId: suite.id,
    })
  const runs = useListEvaluationRunsQuery(
    { agentId, suiteId: suite.id },
    {
      ...pollWhilePending(
        anyPending(cachedRuns.data, pendingRunStatuses),
        5_000
      ),
      refetchOnFocus: true,
    }
  )
  const [compare, setCompare] = useState<string[]>([])
  const [cron, setCron] = useState(suite.scheduleCron ?? "")
  const [error, setError] = useState("")
  const [start, starting] = useStartEvaluationRunMutation()
  const [schedule, scheduling] = useSaveEvaluationScheduleMutation()

  async function saveSchedule(clear: boolean) {
    setError("")
    try {
      const saved = await schedule({
        agentId,
        suiteId: suite.id,
        cron: clear ? null : cron.trim(),
        modelDeploymentIds: clear ? [] : chosen,
      }).unwrap()
      setCron(saved.scheduleCron ?? "")
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("agents.evaluations.failed")))
    }
  }
  const modelName = (modelId: string) =>
    models.data?.find((model) => model.aiModelDeploymentId === modelId)
      ?.displayName ?? modelId.slice(0, 8)

  async function run() {
    setError("")
    try {
      const created = await start({
        agentId,
        suiteId: suite.id,
        modelDeploymentIds: chosen,
      }).unwrap()
      setOpenRun(created.id)
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("agents.evaluations.failed")))
    }
  }

  return (
    <section aria-labelledby={`${id}-runs`} className="space-y-2">
      <h3 className="text-sm font-semibold text-foreground" id={`${id}-runs`}>
        {t("agents.evaluations.runs")}
      </h3>
      <fieldset className="flex flex-wrap items-center gap-4">
        <legend className="mb-1 text-xs text-muted-foreground">
          {t("agents.evaluations.models")}
        </legend>
        {(models.data ?? []).map((model) => (
          <label
            className="flex items-center gap-2 text-xs"
            key={model.aiModelDeploymentId}
          >
            <Checkbox
              checked={chosen.includes(model.aiModelDeploymentId)}
              onCheckedChange={(checked) =>
                setChosen((current) =>
                  checked
                    ? [...current, model.aiModelDeploymentId].slice(0, 4)
                    : current.filter(
                        (item) => item !== model.aiModelDeploymentId
                      )
                )
              }
            />
            {model.displayName}
          </label>
        ))}
        <Button
          disabled={
            starting.isLoading ||
            chosen.length === 0 ||
            suite.cases.length === 0
          }
          onClick={run}
          size="sm"
          type="button"
        >
          <Play aria-hidden="true" />
          {t("agents.evaluations.run")}
        </Button>
      </fieldset>
      <div className="flex flex-wrap items-end gap-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-cron`}>
            {t("agents.evaluations.schedule")}
          </Label>
          <Input
            className="w-44 font-mono"
            id={`${id}-cron`}
            onChange={(event) => setCron(event.target.value)}
            placeholder="0 6 * * 1"
            value={cron}
          />
        </div>
        <Button
          disabled={scheduling.isLoading || !cron.trim() || chosen.length === 0}
          onClick={() => void saveSchedule(false)}
          size="sm"
          type="button"
          variant="outline"
        >
          {t("agents.evaluations.saveSchedule")}
        </Button>
        {suite.scheduleCron ? (
          <Button
            disabled={scheduling.isLoading}
            onClick={() => void saveSchedule(true)}
            size="sm"
            type="button"
            variant="ghost"
          >
            {t("agents.evaluations.clearSchedule")}
          </Button>
        ) : null}
      </div>
      <p className="text-xs text-muted-foreground">
        {suite.scheduleCron && suite.nextScheduledRunAt
          ? fillMessage(t("agents.evaluations.scheduled"), {
              cron: suite.scheduleCron,
              time: new Date(suite.nextScheduledRunAt).toLocaleString(locale),
            })
          : t("agents.evaluations.scheduleHint")}
      </p>
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {(runs.data ?? []).length === 0 ? (
        <p className="text-xs text-muted-foreground">
          {t("agents.evaluations.noRuns")}
        </p>
      ) : (
        <ul className="divide-y rounded-md border">
          {runs.data!.map((item) => (
            <li
              className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
              key={item.id}
            >
              <span className="flex items-center gap-2 text-xs">
                <Checkbox
                  aria-label={fillMessage(t("agents.evaluations.compareRun"), {
                    time: new Date(item.createdAt).toLocaleString(locale),
                  })}
                  checked={compare.includes(item.id)}
                  disabled={item.status !== "Completed"}
                  onCheckedChange={(checked) =>
                    setCompare((current) =>
                      checked
                        ? [
                            ...current.filter((run) => run !== item.id),
                            item.id,
                          ].slice(-2)
                        : current.filter((run) => run !== item.id)
                    )
                  }
                />
                <time dateTime={item.createdAt}>
                  {new Date(item.createdAt).toLocaleString(locale)}
                </time>
                <span className="ml-2 text-muted-foreground">
                  {item.modelDeploymentIds.map(modelName).join(", ")}
                </span>
              </span>
              <span className="flex items-center gap-2 text-xs">
                <Badge
                  variant={
                    item.status === "Completed"
                      ? "default"
                      : item.status === "Failed"
                        ? "destructive"
                        : "secondary"
                  }
                >
                  {item.status === "Running" || item.status === "Queued" ? (
                    <RefreshCw
                      aria-hidden="true"
                      className="size-3 animate-spin"
                    />
                  ) : null}
                  {t(`agents.evaluations.status.${item.status}`)}
                </Badge>
                {item.status === "Completed"
                  ? fillMessage(t("agents.evaluations.passed"), {
                      passed: item.passedCount,
                      total: item.caseCount,
                    })
                  : null}
                {item.averageScore !== null ? (
                  <span className="text-muted-foreground">
                    · {Math.round(item.averageScore * 100)}%
                  </span>
                ) : null}
                <Button
                  onClick={() =>
                    setOpenRun(openRun === item.id ? null : item.id)
                  }
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  {t(
                    openRun === item.id
                      ? "agents.evaluations.hideResults"
                      : "agents.evaluations.showResults"
                  )}
                </Button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {openRun ? (
        <RunResults
          agentId={agentId}
          modelName={modelName}
          runId={openRun}
          suite={suite}
        />
      ) : null}
      {compare.length === 2 ? (
        <RunComparison
          agentId={agentId}
          first={compare[0]}
          modelName={modelName}
          second={compare[1]}
          suite={suite}
        />
      ) : null}
    </section>
  )
}

/** Two completed runs side by side, per case and model: score and pass in each, and the change. */
function RunComparison({
  agentId,
  first,
  second,
  suite,
  modelName,
}: Readonly<{
  agentId: string
  first: string
  second: string
  suite: EvaluationSuite
  modelName: (id: string) => string
}>) {
  const { t } = useLocale()
  const a = useGetEvaluationRunQuery({ agentId, runId: first })
  const b = useGetEvaluationRunQuery({ agentId, runId: second })
  if (!a.data?.results || !b.data?.results)
    return (
      <p className="text-xs text-muted-foreground" role="status">
        {t("agents.evaluations.waiting")}
      </p>
    )
  const [older, newer] =
    new Date(a.data.createdAt) <= new Date(b.data.createdAt)
      ? [a.data, b.data]
      : [b.data, a.data]
  const keys = [
    ...new Set(
      [...older.results!, ...newer.results!].map(
        (result) => `${result.caseId}|${result.modelDeploymentId}`
      )
    ),
  ]
  const find = (run: typeof older, key: string) =>
    run.results!.find(
      (result) => `${result.caseId}|${result.modelDeploymentId}` === key
    )
  const percent = (value?: number) =>
    value === undefined ? "—" : `${Math.round(value * 100)}%`
  return (
    <section
      aria-label={t("agents.evaluations.comparison")}
      className="space-y-1"
    >
      <h4 className="text-xs font-semibold text-foreground">
        {t("agents.evaluations.comparison")}
      </h4>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("agents.evaluations.question")}</TableHead>
              <TableHead>{t("agents.evaluations.model")}</TableHead>
              <TableHead>{t("agents.evaluations.before")}</TableHead>
              <TableHead>{t("agents.evaluations.after")}</TableHead>
              <TableHead>{t("agents.evaluations.change")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {keys.map((key) => {
              const [caseId, modelId] = key.split("|")
              const before = find(older, key)
              const after = find(newer, key)
              const delta = before && after ? after.score - before.score : null
              return (
                <TableRow key={key}>
                  <TableCell className="max-w-48 text-xs">
                    {suite.cases.find((item) => item.id === caseId)?.question ??
                      "—"}
                  </TableCell>
                  <TableCell className="text-xs">
                    {modelName(modelId)}
                  </TableCell>
                  <TableCell className="text-xs">
                    {percent(before?.score)}{" "}
                    {before ? (before.passed ? "✓" : "✗") : ""}
                  </TableCell>
                  <TableCell className="text-xs">
                    {percent(after?.score)}{" "}
                    {after ? (after.passed ? "✓" : "✗") : ""}
                  </TableCell>
                  <TableCell
                    className={`text-xs ${delta === null || delta === 0 ? "text-muted-foreground" : delta > 0 ? "text-success" : "text-destructive"}`}
                  >
                    {delta === null
                      ? "—"
                      : `${delta > 0 ? "+" : ""}${Math.round(delta * 100)}`}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </section>
  )
}

function RunResults({
  agentId,
  runId,
  suite,
  modelName,
}: Readonly<{
  agentId: string
  runId: string
  suite: EvaluationSuite
  modelName: (id: string) => string
}>) {
  const { t } = useLocale()
  const runArg = runId ? { agentId, runId } : skipToken
  const cachedRun =
    agentEvaluationsApi.endpoints.getEvaluationRun.useQueryState(runArg)
  const query = useGetEvaluationRunQuery(
    runArg,
    pollWhilePending(
      cachedRun.data ? pendingRunStatuses.has(cachedRun.data.status) : false,
      5_000
    )
  )
  const results = query.data?.results ?? []
  if (results.length === 0)
    return (
      <p className="text-xs text-muted-foreground" role="status">
        {t("agents.evaluations.waiting")}
      </p>
    )
  const question = (caseId: string) =>
    suite.cases.find((item) => item.id === caseId)?.question ?? "—"
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("agents.evaluations.question")}</TableHead>
            <TableHead>{t("agents.evaluations.model")}</TableHead>
            <TableHead>{t("agents.evaluations.result")}</TableHead>
            <TableHead>{t("agents.evaluations.checks")}</TableHead>
            <TableHead>{t("agents.evaluations.answer")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {results.map((result) => (
            <TableRow key={result.id}>
              <TableCell className="max-w-48 text-xs">
                {question(result.caseId)}
              </TableCell>
              <TableCell className="text-xs">
                {modelName(result.modelDeploymentId)}
              </TableCell>
              <TableCell className="text-xs">
                <Badge variant={result.passed ? "default" : "destructive"}>
                  {t(
                    result.passed
                      ? "agents.evaluations.pass"
                      : "agents.evaluations.fail"
                  )}
                </Badge>
                <span className="ml-1">{Math.round(result.score * 100)}%</span>
                {result.errorCode ? (
                  <span className="block text-destructive">
                    {result.errorCode}
                  </span>
                ) : null}
              </TableCell>
              <TableCell className="text-xs">
                <ul className="space-y-0.5">
                  {result.checks.map((check, index) => (
                    <li
                      className={
                        check.passed ? "text-foreground" : "text-destructive"
                      }
                      key={index}
                    >
                      {check.passed ? "✓" : "✗"}{" "}
                      {check.kind === "rubric"
                        ? t("agents.evaluations.rubric")
                        : check.expected}
                      {check.kind === "rubric" && check.detail
                        ? ` (${check.detail})`
                        : ""}
                    </li>
                  ))}
                </ul>
                {result.graderReason ? (
                  <p className="mt-1 text-muted-foreground">
                    {result.graderReason}
                  </p>
                ) : null}
              </TableCell>
              <TableCell className="max-w-80 whitespace-pre-wrap text-xs text-muted-foreground">
                {result.answer.length > 400
                  ? `${result.answer.slice(0, 399)}…`
                  : result.answer}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

/** Phase 17: how the agent's answers were rated in chats. Counts only: nobody sees whose chat or what was said. */
function FeedbackSummary({ agentId }: Readonly<{ agentId: string }>) {
  const { t } = useLocale()
  const summary = useGetFeedbackSummaryQuery(agentId)
  if (!summary.data) return null
  const data = summary.data
  const rate = (value: number | null) =>
    value === null ? "–" : `${Math.round(value * 100)}%`
  return (
    <section
      aria-label={t("agents.evaluations.feedback")}
      className="space-y-1 rounded-md border p-3"
    >
      <h3 className="text-sm font-semibold text-foreground">
        {t("agents.evaluations.feedback")}
      </h3>
      {data.helpful + data.notHelpful === 0 ? (
        <p className="text-xs text-muted-foreground">
          {t("agents.evaluations.feedbackNone")}
        </p>
      ) : (
        <>
          <p className="flex flex-wrap items-center gap-3 text-sm">
            <span className="flex items-center gap-1">
              <ThumbsUp aria-hidden="true" className="size-3.5" />
              {data.helpful}
            </span>
            <span className="flex items-center gap-1">
              <ThumbsDown aria-hidden="true" className="size-3.5" />
              {data.notHelpful}
            </span>
            <span className="text-muted-foreground">
              {fillMessage(t("agents.evaluations.feedbackRate"), {
                rate: rate(data.helpfulRate),
              })}
            </span>
          </p>
          <p className="text-xs text-muted-foreground">
            {fillMessage(t("agents.evaluations.feedbackRecent"), {
              days: data.recentDays,
              helpful: data.recentHelpful,
              notHelpful: data.recentNotHelpful,
              rate: rate(data.recentHelpfulRate),
            })}
          </p>
        </>
      )}
      <p className="text-xs text-muted-foreground">
        {t("agents.evaluations.feedbackPrivacy")}
      </p>
    </section>
  )
}

/** Phase 17: the caller's own answers rated not helpful, each addable to the suite as a case (personal data removed). */
function NotHelpfulAnswers({
  agentId,
  suiteId,
  onError,
}: Readonly<{
  agentId: string
  suiteId: string
  onError: (message: string) => void
}>) {
  const { t } = useLocale()
  const answers = useListMyNotHelpfulAnswersQuery(agentId)
  const [promote, promoting] = usePromoteEvaluationRunMutation()
  const [added, setAdded] = useState<string[]>([])
  const items = answers.data ?? []

  async function add(runId: string) {
    onError("")
    try {
      await promote({ agentId, suiteId, runId }).unwrap()
      setAdded((current) => [...current, runId])
    } catch (failure: unknown) {
      onError(getApiErrorMessage(failure, t("agents.evaluations.failed")))
    }
  }

  return (
    <div className="space-y-2">
      <h4 className="text-xs font-semibold text-foreground">
        {t("agents.evaluations.myNotHelpful")}
      </h4>
      {items.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          {t("agents.evaluations.noRatedAnswers")}
        </p>
      ) : (
        <ul className="space-y-2">
          {items.slice(0, 10).map((item) => (
            <li
              className="flex items-start justify-between gap-2 rounded-md border p-2"
              key={item.messageId}
            >
              <div className="min-w-0 space-y-1 text-xs">
                <p className="text-foreground">{item.question}</p>
                <p className="line-clamp-2 text-muted-foreground">
                  {item.answer}
                </p>
              </div>
              <Button
                disabled={
                  !item.runId ||
                  promoting.isLoading ||
                  added.includes(item.runId)
                }
                onClick={() => item.runId && void add(item.runId)}
                size="sm"
                type="button"
                variant="outline"
              >
                {added.includes(item.runId ?? "")
                  ? t("agents.evaluations.added")
                  : t("agents.evaluations.addAsCase")}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
