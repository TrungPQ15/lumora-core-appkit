"use client"

import { Play } from "lucide-react"
import type {
  AgentInputDefinition,
  AgentSessionInputValues,
} from "@trungpq15/lumora-ai-sdk"
import { Button } from "@trungpq15/lumora-core-web/components/controls"
import { AgentInputFields } from "@trungpq15/lumora-core-web/features/agentManagement/components/agentSessionPreview"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** True when a required input of a new session has no value yet. */
export function missingRequiredInput(
  inputs: readonly AgentInputDefinition[],
  values: Readonly<Record<string, string>>
): boolean {
  return inputs.some((input) => input.required && !values[input.name]?.trim())
}

/**
 * The agent's inputs for a new conversation (Phase 16). The values are sent with the first message; an agent with an
 * initial message can also be started without typing one.
 */
export function ChatSessionInputs({
  inputs,
  values,
  disabled,
  initialMessage,
  onChange,
  onStart,
}: Readonly<{
  inputs: readonly AgentInputDefinition[]
  values: Readonly<Record<string, string>>
  disabled: boolean
  initialMessage: string | null | undefined
  onChange: (name: string, value: string) => void
  onStart: (message: string) => void
}>) {
  const { t } = useLocale()
  return (
    <section
      aria-labelledby="chat-session-inputs"
      className="space-y-3 rounded-2xl border border-border bg-card p-3"
    >
      <div>
        <h3
          className="text-sm font-semibold text-foreground"
          id="chat-session-inputs"
        >
          {t("chat.session.inputsTitle")}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          {t("chat.session.inputsHint")}
        </p>
      </div>
      <AgentInputFields
        disabled={disabled}
        idPrefix="chat-session-input"
        inputs={inputs}
        onChange={onChange}
        values={values}
      />
      {initialMessage ? (
        <Button
          disabled={disabled || missingRequiredInput(inputs, values)}
          onClick={() => onStart(initialMessage)}
          size="sm"
          type="button"
        >
          <Play aria-hidden="true" />
          {t("chat.session.start")}
        </Button>
      ) : null}
    </section>
  )
}

/** The input values an existing conversation started with, shown above the composer. */
export function ChatSessionInputsSummary({
  inputs,
  values,
}: Readonly<{
  inputs: readonly AgentInputDefinition[]
  values: AgentSessionInputValues | null | undefined
}>) {
  const { t } = useLocale()
  const entries = Object.entries(values ?? {})
  if (!entries.length) return null
  const label = (name: string) =>
    inputs.find((input) => input.name === name)?.label ?? name
  return (
    <p className="truncate text-xs text-muted-foreground">
      <span className="font-medium text-foreground">
        {t("chat.session.inputs")}:
      </span>{" "}
      {entries
        .map(
          ([name, value]) =>
            `${label(name)}: ${typeof value === "string" ? value : JSON.stringify(value)}`
        )
        .join(" · ")}
    </p>
  )
}
