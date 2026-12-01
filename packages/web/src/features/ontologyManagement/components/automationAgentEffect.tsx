"use client"

import { useId, useState } from "react"
import { Bot } from "lucide-react"
import { OntologyAutomationEffectKind } from "@trungpq15/lumora-ai-sdk"
import {
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import { useListChatAgentsQuery } from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"
import {
  parseJsonObject,
  withAgentEffect,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyEditing"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type AgentEffectKind =
  | OntologyAutomationEffectKind.RunAgent
  | OntologyAutomationEffectKind.SendSessionEvent

function initialDraft(text: string) {
  const effect = parseJsonObject(text)?.effect as
    Record<string, unknown> | undefined
  const kind =
    effect?.kind === OntologyAutomationEffectKind.SendSessionEvent
      ? OntologyAutomationEffectKind.SendSessionEvent
      : OntologyAutomationEffectKind.RunAgent
  const text_ = (value: unknown) => (typeof value === "string" ? value : "")
  const parameters =
    effect?.parameters && typeof effect.parameters === "object"
      ? (effect.parameters as Record<string, unknown>)
      : {}
  return {
    kind: kind as AgentEffectKind,
    agent: text_(effect?.agent),
    message: text_(effect?.message),
    session: text_(effect?.session),
    inputs: Object.fromEntries(
      Object.entries(parameters).map(([name, value]) => [name, text_(value)])
    ),
  }
}

/**
 * Phase 16: a form for the agent effects of an automation (Run agent, Send event to session). It writes the effect into
 * the automation's JSON; the API checks the result when the definition is saved.
 */
export function AutomationAgentEffect({
  text,
  onChange,
}: Readonly<{ text: string; onChange: (text: string) => void }>) {
  const { t } = useLocale()
  const id = useId()
  const agentsQuery = useListChatAgentsQuery()
  const [draft, setDraft] = useState(() => initialDraft(text))
  const [error, setError] = useState("")
  const agents = agentsQuery.data ?? []
  const agent = agents.find((item) => item.id === draft.agent)
  const ready =
    Boolean(draft.agent) &&
    (draft.kind === OntologyAutomationEffectKind.RunAgent ||
      draft.message.trim().length > 0)

  function apply() {
    const next = withAgentEffect(
      text,
      draft.kind === OntologyAutomationEffectKind.RunAgent
        ? { kind: draft.kind, agent: draft.agent, inputs: draft.inputs }
        : {
            kind: draft.kind,
            agent: draft.agent,
            message: draft.message,
            session: draft.session,
          }
    )
    if (next) {
      setError("")
      onChange(next)
    } else {
      setError(t("ontology.jsonInvalid"))
    }
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="space-y-3 rounded-md border border-border p-3"
      data-testid="automation-agent-effect"
    >
      <div>
        <h3
          className="flex items-center gap-2 text-sm font-semibold"
          id={`${id}-title`}
        >
          <Bot aria-hidden="true" className="size-4 text-primary" />
          {t("ontology.agentEffect.title")}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          {t("ontology.agentEffect.hint")}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-kind`}>
            {t("ontology.automations.effect")}
          </Label>
          <Select
            onValueChange={(kind) => {
              if (kind)
                setDraft((current) => ({
                  ...current,
                  kind: kind as AgentEffectKind,
                }))
            }}
            value={draft.kind}
          >
            <SelectTrigger id={`${id}-kind`}>
              <SelectValue>
                {t(`ontology.automations.effect.${draft.kind}`)}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={OntologyAutomationEffectKind.RunAgent}>
                {t("ontology.automations.effect.RunAgent")}
              </SelectItem>
              <SelectItem value={OntologyAutomationEffectKind.SendSessionEvent}>
                {t("ontology.automations.effect.SendSessionEvent")}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-agent`}>
            {t("ontology.agentEffect.agent")}
          </Label>
          <Select
            onValueChange={(value) => {
              if (value) setDraft((current) => ({ ...current, agent: value }))
            }}
            value={draft.agent}
          >
            <SelectTrigger id={`${id}-agent`}>
              <SelectValue placeholder={t("ontology.agentEffect.chooseAgent")}>
                {agent?.name ??
                  (draft.agent || t("ontology.agentEffect.chooseAgent"))}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {agents.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {draft.kind === OntologyAutomationEffectKind.RunAgent ? (
        agent ? (
          <div className="space-y-2">
            {!agent.initialMessage ? (
              <p className="text-xs text-destructive">
                {t("ontology.agentEffect.needsInitialMessage")}
              </p>
            ) : null}
            {(agent.sessionInputs ?? []).length === 0 ? (
              <p className="text-xs text-muted-foreground">
                {t("ontology.agentEffect.noInputs")}
              </p>
            ) : null}
            {(agent.sessionInputs ?? []).map((input) => (
              <div
                className="grid gap-1.5 sm:grid-cols-[10rem_1fr] sm:items-center"
                key={input.name}
              >
                <Label
                  htmlFor={`${id}-input-${input.name}`}
                >{`${input.label}${input.required ? " *" : ""}`}</Label>
                <Input
                  id={`${id}-input-${input.name}`}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      inputs: {
                        ...current.inputs,
                        [input.name]: event.target.value,
                      },
                    }))
                  }
                  placeholder={t("ontology.agentEffect.valueHint")}
                  value={draft.inputs[input.name] ?? ""}
                />
              </div>
            ))}
          </div>
        ) : null
      ) : (
        <div className="grid gap-3">
          <div className="space-y-1.5">
            <Label htmlFor={`${id}-message`}>
              {t("ontology.agentEffect.message")}
            </Label>
            <Textarea
              id={`${id}-message`}
              maxLength={500}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  message: event.target.value,
                }))
              }
              placeholder={t("ontology.agentEffect.messageHint")}
              rows={2}
              value={draft.message}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`${id}-session`}>
              {t("ontology.agentEffect.session")}
            </Label>
            <Input
              id={`${id}-session`}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  session: event.target.value,
                }))
              }
              placeholder={t("ontology.agentEffect.sessionHint")}
              value={draft.session}
            />
          </div>
        </div>
      )}
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <Button
        disabled={!ready}
        onClick={apply}
        size="sm"
        type="button"
        variant="outline"
      >
        {t("ontology.agentEffect.apply")}
      </Button>
    </section>
  )
}
