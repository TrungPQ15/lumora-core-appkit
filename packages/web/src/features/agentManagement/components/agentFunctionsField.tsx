"use client"

import { RefreshCw } from "lucide-react"
import {
  Button,
  Checkbox,
} from "@trungpq15/lumora-core-web/components/controls"
import { useListOntologyFunctionsQuery } from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import {
  OntologyFunctionApiName,
  type OntologyFunction,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentContracts"
import { functionLabels } from "@trungpq15/lumora-core-web/features/agentManagement/model/agentFunctionLabels"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

// Functions a new agent does not get unless the author selects them: they change data or how the agent behaves, cost extra
// and send queries outside (web search), or keep personal details (memory). Same list as the API's defaults.
const optInFunctions: ReadonlySet<string> = new Set([
  OntologyFunctionApiName.ActionsPropose,
  OntologyFunctionApiName.ClarificationRequest,
  OntologyFunctionApiName.WebSearch,
  OntologyFunctionApiName.MemoryUpdate,
])

type AgentFunctionsFieldProps = Readonly<{
  /** The user's edits; null until the user changes something, so saving keeps the stored selection. */
  selection: string[] | null
  /** The agent's stored selection; undefined for a new agent, which defaults to every function except opt-in ones. */
  storedSelection: readonly string[] | undefined
  isNewAgent: boolean
  disabled: boolean
  onChange: (selection: string[]) => void
}>

/** LumoraOntology functions the agent may call, chosen from the backend catalog. */
export function AgentFunctionsField({
  selection,
  storedSelection,
  isNewAgent,
  disabled,
  onChange,
}: AgentFunctionsFieldProps) {
  const { t } = useLocale()
  const catalogQuery = useListOntologyFunctionsQuery()
  const catalog = catalogQuery.data ?? []
  const effective =
    selection ??
    storedSelection ??
    (isNewAgent
      ? catalog
          .map((item) => item.apiName)
          .filter((name) => !optInFunctions.has(name))
      : [])
  // Tools the agent has but the tenant no longer offers: shown so they can be removed, never added back.
  const notOffered = catalogQuery.isSuccess
    ? (storedSelection ?? []).filter(
        (name) => !catalog.some((item) => item.apiName === name)
      )
    : []
  const order = [...catalog.map((item) => item.apiName), ...notOffered]

  function toggle(apiName: string, checked: boolean) {
    const next = checked
      ? [...new Set([...effective, apiName])]
      : effective.filter((name) => name !== apiName)
    // Keep catalog order so the request is stable.
    onChange(order.filter((name) => next.includes(name)))
  }

  return (
    <section
      aria-labelledby="agent-functions-heading"
      className="space-y-4 rounded-xl border border-border bg-card p-5 sm:p-6"
    >
      <div>
        <h3
          className="text-base font-semibold text-foreground"
          id="agent-functions-heading"
        >
          {t("agents.functions")}
        </h3>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">
          {t("agents.functionsDescription")}
        </p>
      </div>
      {catalogQuery.isLoading ? (
        <div
          className="flex items-center gap-2 text-xs text-muted-foreground"
          role="status"
        >
          <RefreshCw aria-hidden="true" className="size-3.5 animate-spin" />
          {t("agents.functionsLoading")}
        </div>
      ) : null}
      {catalogQuery.isError ? (
        <div
          className="flex items-center justify-between gap-3 text-xs text-destructive"
          role="alert"
        >
          <span>
            {getApiErrorMessage(
              catalogQuery.error,
              t("agents.functionsLoadFailed")
            )}
          </span>
          <Button
            disabled={catalogQuery.isFetching}
            onClick={() => {
              void catalogQuery.refetch()
            }}
            size="sm"
            type="button"
            variant="outline"
          >
            {t("agents.retry")}
          </Button>
        </div>
      ) : null}
      {catalog.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {catalog.map((item) => (
            <FunctionOption
              checked={effective.includes(item.apiName)}
              disabled={disabled}
              item={item}
              key={item.apiName}
              onToggle={toggle}
            />
          ))}
          {notOffered.map((apiName) => (
            <FunctionOption
              checked={effective.includes(apiName)}
              disabled={disabled || !effective.includes(apiName)}
              item={
                {
                  apiName,
                  displayName: apiName,
                  description: "",
                  kind: "AppExecuted",
                } as OntologyFunction
              }
              key={apiName}
              notOffered
              onToggle={toggle}
            />
          ))}
        </div>
      ) : null}
      {catalogQuery.isSuccess && effective.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          {t("agents.functionsNone")}
        </p>
      ) : null}
    </section>
  )
}

function FunctionOption({
  item,
  checked,
  disabled,
  notOffered = false,
  onToggle,
}: Readonly<{
  item: OntologyFunction
  notOffered?: boolean
  checked: boolean
  disabled: boolean
  onToggle: (apiName: string, checked: boolean) => void
}>) {
  const { t } = useLocale()
  const labels = functionLabels[item.apiName]
  const id = `agent-function-${item.apiName.replace(/\./g, "-")}`
  return (
    <label
      className="flex min-w-0 items-start gap-3 rounded-lg border border-border p-3.5 has-data-checked:border-primary has-data-checked:bg-primary/5"
      htmlFor={id}
    >
      <Checkbox
        aria-describedby={`${id}-description`}
        checked={checked}
        disabled={disabled}
        id={id}
        onCheckedChange={(value) => onToggle(item.apiName, value === true)}
      />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-foreground">
          {labels ? t(labels.name) : item.displayName}
          {notOffered ? (
            <span className="ml-1 font-normal text-warning-foreground">
              ({t("agents.functionNotOffered")})
            </span>
          ) : null}
        </span>
        <code className="mt-0.5 block truncate font-mono text-[11px] text-muted-foreground">
          {item.apiName}
        </code>
        {labels || item.description ? (
          <span
            className="mt-1.5 block text-xs leading-5 text-muted-foreground"
            id={`${id}-description`}
          >
            {labels ? t(labels.description) : item.description}
          </span>
        ) : null}
      </span>
    </label>
  )
}
