"use client"

import { useState } from "react"
import { Play, RefreshCw } from "lucide-react"
import {
  AgentInputType,
  type AgentId,
  type AgentInputDefinition,
  type AgentSessionInputValues,
} from "@trungpq15/lumora-ai-sdk"
import {
  Badge,
  Button,
  Checkbox,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import { usePreviewAgentSessionMutation } from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** The input values a person typed, as the API takes them; blank fields are left out. */
export function inputValuesFromText(
  inputs: readonly AgentInputDefinition[],
  text: Readonly<Record<string, string>>
): AgentSessionInputValues {
  const values: AgentSessionInputValues = {}
  for (const input of inputs) {
    const raw = text[input.name]?.trim()
    if (!raw) continue
    values[input.name] =
      input.type === AgentInputType.Number && !Number.isNaN(Number(raw))
        ? Number(raw)
        : input.type === AgentInputType.Boolean
          ? raw === "true"
          : raw
  }
  return values
}

/** One field per agent input, typed by the input's kind. Shared by the preview and the chat's session start. */
export function AgentInputFields({
  inputs,
  values,
  disabled,
  idPrefix,
  onChange,
}: Readonly<{
  inputs: readonly AgentInputDefinition[]
  values: Readonly<Record<string, string>>
  disabled: boolean
  idPrefix: string
  onChange: (name: string, value: string) => void
}>) {
  const { t } = useLocale()
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {inputs.map((input) => {
        const id = `${idPrefix}-${input.name}`
        if (input.type === AgentInputType.Boolean) {
          return (
            <label
              className="flex items-center gap-2 text-sm text-foreground"
              htmlFor={id}
              key={input.name}
            >
              <Checkbox
                checked={values[input.name] === "true"}
                disabled={disabled}
                id={id}
                onCheckedChange={(checked) =>
                  onChange(input.name, checked === true ? "true" : "false")
                }
              />
              {input.label}
            </label>
          )
        }
        return (
          <div className="space-y-1.5" key={input.name}>
            <Label htmlFor={id}>
              {input.label}
              {input.required ? (
                <span aria-hidden="true" className="text-destructive">
                  {" "}
                  *
                </span>
              ) : null}
            </Label>
            <Input
              disabled={disabled}
              id={id}
              maxLength={200}
              onChange={(event) => onChange(input.name, event.target.value)}
              placeholder={
                input.type === AgentInputType.Object
                  ? t("agents.session.objectKeyHint")
                  : (input.description ?? undefined)
              }
              required={input.required}
              type={
                input.type === AgentInputType.Number
                  ? "number"
                  : input.type === AgentInputType.Date
                    ? "date"
                    : "text"
              }
              value={values[input.name] ?? ""}
            />
          </div>
        )
      })}
    </div>
  )
}

/**
 * Runs the saved agent's inputs and variables as a new session would (Agent Builder's Debug), without calling a model:
 * each variable's objects or error and the instructions the model would receive.
 */
export function AgentSessionPreview({
  agentId,
  inputs,
}: Readonly<{ agentId: AgentId; inputs: readonly AgentInputDefinition[] }>) {
  const { t } = useLocale()
  const [values, setValues] = useState<Record<string, string>>({})
  const [preview, state] = usePreviewAgentSessionMutation()

  return (
    <section
      aria-labelledby="agent-session-preview"
      className="space-y-3 rounded-xl border border-border bg-card p-5"
    >
      <div>
        <h3
          className="text-sm font-semibold text-foreground"
          id="agent-session-preview"
        >
          {t("agents.session.previewTitle")}
        </h3>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          {t("agents.session.previewDescription")}
        </p>
      </div>
      {inputs.length > 0 ? (
        <AgentInputFields
          disabled={state.isLoading}
          idPrefix="agent-preview-input"
          inputs={inputs}
          onChange={(name, value) =>
            setValues((current) => ({ ...current, [name]: value }))
          }
          values={values}
        />
      ) : null}
      <Button
        disabled={state.isLoading}
        onClick={() =>
          void preview({ agentId, inputs: inputValuesFromText(inputs, values) })
        }
        size="sm"
        type="button"
        variant="outline"
      >
        {state.isLoading ? (
          <RefreshCw aria-hidden="true" className="animate-spin" />
        ) : (
          <Play aria-hidden="true" />
        )}
        {t("agents.session.runPreview")}
      </Button>
      {state.isError ? (
        <p className="text-xs text-destructive" role="alert">
          {getApiErrorMessage(state.error, t("agents.session.previewFailed"))}
        </p>
      ) : null}
      {state.data ? (
        <div className="space-y-3" role="status">
          {state.data.variables.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              {t("agents.session.noVariables")}
            </p>
          ) : null}
          {state.data.variables.map((variable) => (
            <div
              className="space-y-1.5 rounded-md bg-muted/40 p-2"
              key={variable.name}
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-semibold text-foreground">
                  {variable.name}
                </span>
                {variable.objectType ? (
                  <span className="text-muted-foreground">
                    {variable.objectType}
                  </span>
                ) : null}
                {variable.error ? (
                  <Badge variant="destructive">
                    {t("agents.session.unavailable")}
                  </Badge>
                ) : (
                  <Badge variant="muted">
                    {variable.count}
                    {variable.truncated ? "+" : ""}{" "}
                    {t("agents.session.objects")}
                  </Badge>
                )}
                {variable.hidden ? (
                  <Badge variant="outline">{t("agents.session.hidden")}</Badge>
                ) : null}
              </div>
              {variable.error ? (
                <p className="text-xs text-destructive">{variable.error}</p>
              ) : null}
              {variable.notes.map((note) => (
                <p className="text-xs text-muted-foreground" key={note}>
                  {note}
                </p>
              ))}
              {variable.objects.length > 0 ? (
                <ul className="max-h-40 space-y-1 overflow-y-auto text-xs">
                  {variable.objects.map((row) => (
                    <li
                      className="truncate"
                      key={`${row.objectType ?? ""}:${row.primaryKey}`}
                    >
                      <span className="font-medium text-foreground">
                        {row.title ?? row.primaryKey}
                      </span>
                      <span className="text-muted-foreground">
                        {" "}
                        · {row.primaryKey}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <details className="rounded-md border border-border p-2">
            <summary className="cursor-pointer text-xs font-semibold text-foreground">
              {t("agents.session.instructionsPreview")}
            </summary>
            <pre className="mt-2 max-h-72 overflow-auto font-sans text-xs leading-5 whitespace-pre-wrap text-foreground">
              {[state.data.instructions, state.data.sessionSection]
                .filter(Boolean)
                .join("\n\n") || t("agents.session.noInstructions")}
            </pre>
          </details>
        </div>
      ) : null}
    </section>
  )
}
