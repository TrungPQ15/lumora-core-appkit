"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import {
  AgentInputType,
  AgentOutputType,
  AgentVariableOperator,
  type AgentInputDefinition,
  type AgentOutputField,
  type AgentObjectScopeEntry,
  type AgentSessionSetup,
  type AgentVariableDefinition,
  type AgentVariableFilter,
} from "@trungpq15/lumora-ai-sdk"
import {
  Button,
  Checkbox,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  emptySessionSetup,
  formatFilterValue,
  newInputName,
  newOutputField,
  newVariable,
  parseFilterValue,
  parseNameList,
  setupPlaceholders,
  valuelessOperators,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentSessionSetupForm"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  ConversationStartersEditor,
  SkillsEditor,
} from "./agentConversationFields"

type AgentSessionSetupFieldProps = Readonly<{
  /** The user's edits; null until the user changes something, so saving keeps the stored setup. */
  value: AgentSessionSetup | null
  stored: AgentSessionSetup | null | undefined
  disabled: boolean
  onChange: (setup: AgentSessionSetup) => void
}>

const inputTypeLabels: Record<AgentInputType, MessageKey> = {
  [AgentInputType.Text]: "agents.session.type.text",
  [AgentInputType.Number]: "agents.session.type.number",
  [AgentInputType.Date]: "agents.session.type.date",
  [AgentInputType.Boolean]: "agents.session.type.boolean",
  [AgentInputType.Object]: "agents.session.type.object",
}

const outputTypeLabels: Record<AgentOutputType, MessageKey> = {
  [AgentOutputType.Text]: "agents.session.type.text",
  [AgentOutputType.Number]: "agents.session.type.number",
  [AgentOutputType.Boolean]: "agents.session.type.boolean",
  [AgentOutputType.Enum]: "agents.session.type.enum",
}

const operatorLabels: Record<AgentVariableOperator, string> = {
  [AgentVariableOperator.Equals]: "=",
  [AgentVariableOperator.NotEquals]: "≠",
  [AgentVariableOperator.GreaterThan]: ">",
  [AgentVariableOperator.GreaterOrEqual]: "≥",
  [AgentVariableOperator.LessThan]: "<",
  [AgentVariableOperator.LessOrEqual]: "≤",
  [AgentVariableOperator.Contains]: "contains",
  [AgentVariableOperator.In]: "in",
  [AgentVariableOperator.IsNull]: "is empty",
  [AgentVariableOperator.IsNotNull]: "is not empty",
}

/**
 * Session setup (Phase 16, after Palantir's Agent Builder): inputs a session starts with, variables that read objects
 * before the model is called, an initial message and the object types the agent may read.
 */
export function AgentSessionSetupField({
  value,
  stored,
  disabled,
  onChange,
}: AgentSessionSetupFieldProps) {
  const { t } = useLocale()
  const setup = value ?? stored ?? emptySessionSetup
  const inputs = setup.inputs ?? []
  const variables = setup.variables ?? []
  const placeholders = setupPlaceholders(setup)

  const update = (patch: Partial<AgentSessionSetup>) =>
    onChange({ ...setup, ...patch })
  const setInput = (index: number, patch: Partial<AgentInputDefinition>) =>
    update({
      inputs: inputs.map((input, position) =>
        position === index ? { ...input, ...patch } : input
      ),
    })
  const setVariable = (
    index: number,
    patch: Partial<AgentVariableDefinition>
  ) =>
    update({
      variables: variables.map((variable, position) =>
        position === index ? { ...variable, ...patch } : variable
      ),
    })

  return (
    <section
      aria-labelledby="agent-session-setup"
      className="rounded-xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="pb-4">
        <h3
          className="text-base font-semibold text-foreground"
          id="agent-session-setup"
        >
          {t("agents.session.title")}
        </h3>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          {t("agents.session.description")}
        </p>
      </div>
      {/* Each part is its own block with a divider and even spacing (2026-11-20: the parts ran into each other). */}
      <div className="divide-y divide-border border-t border-border [&>*]:py-5 [&>*:last-child]:pb-0">
        <div className="space-y-2">
          <Label
            className="text-sm font-semibold"
            htmlFor="agent-initial-message"
          >
            {t("agents.session.initialMessage")}
          </Label>
          <Textarea
            disabled={disabled}
            id="agent-initial-message"
            maxLength={4000}
            onChange={(event) => update({ initialMessage: event.target.value })}
            placeholder={t("agents.session.initialMessageHint")}
            rows={2}
            value={setup.initialMessage ?? ""}
          />
        </div>

        <ConversationStartersEditor
          disabled={disabled}
          onChange={update}
          placeholder={setup.inputPlaceholder}
          prompts={setup.starterPrompts}
        />

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-foreground">
              {t("agents.session.inputs")}
            </h4>
            <Button
              disabled={disabled || inputs.length >= 10}
              onClick={() =>
                update({
                  inputs: [
                    ...inputs,
                    {
                      name: newInputName(inputs.map((input) => input.name)),
                      label: "",
                      type: AgentInputType.Text,
                      required: false,
                    },
                  ],
                })
              }
              size="sm"
              type="button"
              variant="outline"
            >
              <Plus aria-hidden="true" />
              {t("agents.session.addInput")}
            </Button>
          </div>
          {inputs.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("agents.session.noInputs")}
            </p>
          ) : null}
          {inputs.map((input, index) => (
            <div
              className="grid gap-2 rounded-md bg-muted/40 p-2 sm:grid-cols-[1fr_1.4fr_1fr_auto_auto]"
              key={index}
            >
              <Input
                aria-label={t("agents.session.inputName")}
                disabled={disabled}
                onChange={(event) =>
                  setInput(index, { name: event.target.value })
                }
                placeholder={t("agents.session.inputName")}
                value={input.name}
              />
              <Input
                aria-label={t("agents.session.inputLabel")}
                disabled={disabled}
                onChange={(event) =>
                  setInput(index, { label: event.target.value })
                }
                placeholder={t("agents.session.inputLabel")}
                value={input.label}
              />
              <Select
                disabled={disabled}
                onValueChange={(type) => {
                  if (type) setInput(index, { type: type as AgentInputType })
                }}
                value={input.type}
              >
                <SelectTrigger aria-label={t("agents.session.inputType")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(AgentInputType).map((type) => (
                    <SelectItem key={type} value={type}>
                      {t(inputTypeLabels[type])}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <label className="flex items-center gap-1.5 text-xs text-foreground">
                <Checkbox
                  checked={input.required}
                  disabled={disabled}
                  onCheckedChange={(checked) =>
                    setInput(index, { required: checked === true })
                  }
                />
                {t("agents.session.required")}
              </label>
              <Button
                aria-label={`${t("agents.session.remove")} ${input.name}`}
                disabled={disabled}
                onClick={() =>
                  update({
                    inputs: inputs.filter((_, position) => position !== index),
                  })
                }
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Trash2 aria-hidden="true" />
              </Button>
              {input.type === AgentInputType.Object ? (
                <Input
                  aria-label={t("agents.session.objectType")}
                  className="sm:col-span-2"
                  disabled={disabled}
                  onChange={(event) =>
                    setInput(index, { objectType: event.target.value })
                  }
                  placeholder={t("agents.session.objectType")}
                  value={input.objectType ?? ""}
                />
              ) : null}
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-foreground">
              {t("agents.session.variables")}
            </h4>
            <div className="flex flex-wrap gap-2">
              <Button
                disabled={disabled || variables.length >= 8}
                onClick={() =>
                  update({
                    variables: [...variables, newVariable("query", variables)],
                  })
                }
                size="sm"
                type="button"
                variant="outline"
              >
                <Plus aria-hidden="true" />
                {t("agents.session.addQuery")}
              </Button>
              <Button
                disabled={
                  disabled || variables.length >= 8 || variables.length === 0
                }
                onClick={() =>
                  update({
                    variables: [...variables, newVariable("link", variables)],
                  })
                }
                size="sm"
                type="button"
                variant="outline"
              >
                <Plus aria-hidden="true" />
                {t("agents.session.addLink")}
              </Button>
            </div>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            {t("agents.session.variablesHint")}
          </p>
          {variables.map((variable, index) => (
            <VariableRow
              disabled={disabled}
              earlier={variables.slice(0, index).map((item) => item.name)}
              key={index}
              onChange={(patch) => setVariable(index, patch)}
              onRemove={() =>
                update({
                  variables: variables.filter(
                    (_, position) => position !== index
                  ),
                })
              }
              variable={variable}
            />
          ))}
        </div>

        <ObjectScopeEditor
          disabled={disabled}
          onChange={(objectScope) => update({ objectScope })}
          scope={setup.objectScope ?? null}
        />

        <OutputEditor
          disabled={disabled}
          fields={setup.output ?? null}
          onChange={(output) => update({ output })}
        />

        <SkillsEditor
          disabled={disabled}
          onChange={(skills) => update({ skills })}
          skills={setup.skills}
        />

        {placeholders.length > 0 ? (
          <p className="text-xs leading-5 text-muted-foreground">
            {t("agents.session.placeholders")}{" "}
            <span className="font-mono text-foreground">
              {placeholders.join("  ")}
            </span>
          </p>
        ) : null}
      </div>
    </section>
  )
}

function VariableRow({
  variable,
  earlier,
  disabled,
  onChange,
  onRemove,
}: Readonly<{
  variable: AgentVariableDefinition
  earlier: readonly string[]
  disabled: boolean
  onChange: (patch: Partial<AgentVariableDefinition>) => void
  onRemove: () => void
}>) {
  const { t } = useLocale()
  const isLink =
    variable.fromVariable !== null && variable.fromVariable !== undefined
  const filters = variable.filters ?? []
  const setFilter = (index: number, patch: Partial<AgentVariableFilter>) =>
    onChange({
      filters: filters.map((filter, position) =>
        position === index ? { ...filter, ...patch } : filter
      ),
    })

  return (
    <div className="space-y-2 rounded-md bg-muted/40 p-2">
      <div className="grid gap-2 sm:grid-cols-[1fr_1.4fr_5rem_auto_auto]">
        <Input
          aria-label={t("agents.session.variableName")}
          disabled={disabled}
          onChange={(event) => onChange({ name: event.target.value })}
          placeholder={t("agents.session.variableName")}
          value={variable.name}
        />
        {isLink ? (
          <div className="grid grid-cols-2 gap-2">
            <Select
              disabled={disabled}
              onValueChange={(from) => {
                if (from) onChange({ fromVariable: from })
              }}
              value={variable.fromVariable ?? ""}
            >
              <SelectTrigger aria-label={t("agents.session.fromVariable")}>
                <SelectValue placeholder={t("agents.session.fromVariable")} />
              </SelectTrigger>
              <SelectContent>
                {earlier.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              aria-label={t("agents.session.link")}
              disabled={disabled}
              onChange={(event) => onChange({ link: event.target.value })}
              placeholder={t("agents.session.link")}
              value={variable.link ?? ""}
            />
          </div>
        ) : (
          <Input
            aria-label={t("agents.session.objectType")}
            disabled={disabled}
            onChange={(event) => onChange({ objectType: event.target.value })}
            placeholder={t("agents.session.objectType")}
            value={variable.objectType ?? ""}
          />
        )}
        <Input
          aria-label={t("agents.session.limit")}
          disabled={disabled}
          max={50}
          min={1}
          onChange={(event) =>
            onChange({
              limit: event.target.value ? Number(event.target.value) : null,
            })
          }
          type="number"
          value={variable.limit ?? ""}
        />
        <label
          className="flex items-center gap-1.5 text-xs text-foreground"
          title={t("agents.session.hiddenHint")}
        >
          <Checkbox
            checked={variable.hidden}
            disabled={disabled}
            onCheckedChange={(checked) =>
              onChange({ hidden: checked === true })
            }
          />
          {t("agents.session.hidden")}
        </label>
        <Button
          aria-label={`${t("agents.session.remove")} ${variable.name}`}
          disabled={disabled}
          onClick={onRemove}
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
      {!isLink ? (
        <div className="space-y-2">
          {filters.map((filter, index) => (
            <div
              className="grid gap-2 sm:grid-cols-[1fr_8rem_1.4fr_auto]"
              key={index}
            >
              <Input
                aria-label={t("agents.session.property")}
                disabled={disabled}
                onChange={(event) =>
                  setFilter(index, { property: event.target.value })
                }
                placeholder={t("agents.session.property")}
                value={filter.property}
              />
              <Select
                disabled={disabled}
                onValueChange={(operator) => {
                  if (operator)
                    setFilter(index, {
                      operator: operator as AgentVariableOperator,
                    })
                }}
                value={filter.operator}
              >
                <SelectTrigger aria-label={t("agents.session.operator")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(AgentVariableOperator).map((operator) => (
                    <SelectItem key={operator} value={operator}>
                      {operatorLabels[operator]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                aria-label={t("agents.session.value")}
                disabled={disabled || valuelessOperators.has(filter.operator)}
                onChange={(event) =>
                  setFilter(index, {
                    value: parseFilterValue(event.target.value),
                  })
                }
                placeholder={t("agents.session.valueHint")}
                value={formatFilterValue(filter.value)}
              />
              <Button
                aria-label={t("agents.session.removeFilter")}
                disabled={disabled}
                onClick={() =>
                  onChange({
                    filters: filters.filter(
                      (_, position) => position !== index
                    ),
                  })
                }
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          ))}
          <Button
            disabled={disabled || filters.length >= 10}
            onClick={() =>
              onChange({
                filters: [
                  ...filters,
                  {
                    property: "",
                    operator: AgentVariableOperator.Equals,
                    value: null,
                  },
                ],
              })
            }
            size="sm"
            type="button"
            variant="ghost"
          >
            <Plus aria-hidden="true" />
            {t("agents.session.addFilter")}
          </Button>
        </div>
      ) : null}
      <NameListInput
        disabled={disabled}
        label={t("agents.session.properties")}
        onChange={(properties) => onChange({ properties })}
        placeholder={t("agents.session.propertiesHint")}
        value={variable.properties}
      />
    </div>
  )
}

function ObjectScopeEditor({
  scope,
  disabled,
  onChange,
}: Readonly<{
  scope: readonly AgentObjectScopeEntry[] | null
  disabled: boolean
  onChange: (scope: AgentObjectScopeEntry[] | null) => void
}>) {
  const { t } = useLocale()
  const entries = scope ?? []
  const setEntry = (index: number, patch: Partial<AgentObjectScopeEntry>) =>
    onChange(
      entries.map((entry, position) =>
        position === index ? { ...entry, ...patch } : entry
      )
    )

  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Checkbox
          checked={scope !== null}
          disabled={disabled}
          onCheckedChange={(checked) =>
            onChange(checked === true ? [{ objectType: "" }] : null)
          }
        />
        {t("agents.session.limitScope")}
      </label>
      <p className="text-sm leading-6 text-muted-foreground">
        {t("agents.session.scopeHint")}
      </p>
      {scope !== null ? (
        <>
          {entries.map((entry, index) => (
            <div
              className="grid gap-2 sm:grid-cols-[1fr_1.6fr_auto]"
              key={index}
            >
              <Input
                aria-label={t("agents.session.objectType")}
                disabled={disabled}
                onChange={(event) =>
                  setEntry(index, { objectType: event.target.value })
                }
                placeholder={t("agents.session.objectType")}
                value={entry.objectType}
              />
              <NameListInput
                disabled={disabled}
                label={t("agents.session.properties")}
                onChange={(properties) => setEntry(index, { properties })}
                placeholder={t("agents.session.propertiesHint")}
                value={entry.properties}
              />
              <Button
                aria-label={`${t("agents.session.remove")} ${entry.objectType}`}
                disabled={disabled}
                onClick={() =>
                  onChange(entries.filter((_, position) => position !== index))
                }
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          ))}
          <Button
            disabled={disabled}
            onClick={() => onChange([...entries, { objectType: "" }])}
            size="sm"
            type="button"
            variant="ghost"
          >
            <Plus aria-hidden="true" />
            {t("agents.session.addObjectType")}
          </Button>
        </>
      ) : null}
    </div>
  )
}

/** Phase 16 (P3): when fields are listed, a session ends once the agent returns them (it needs an initial message). */
function OutputEditor({
  fields,
  disabled,
  onChange,
}: Readonly<{
  fields: readonly AgentOutputField[] | null
  disabled: boolean
  onChange: (fields: AgentOutputField[] | null) => void
}>) {
  const { t } = useLocale()
  const entries = fields ?? []
  const setField = (index: number, patch: Partial<AgentOutputField>) =>
    onChange(
      entries.map((field, position) =>
        position === index ? { ...field, ...patch } : field
      )
    )

  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Checkbox
          checked={fields !== null && entries.length > 0}
          disabled={disabled}
          onCheckedChange={(checked) =>
            onChange(checked === true ? [newOutputField([])] : null)
          }
        />
        {t("agents.session.endsWithOutput")}
      </label>
      <p className="text-sm leading-6 text-muted-foreground">
        {t("agents.session.outputHint")}
      </p>
      {entries.length > 0 ? (
        <>
          {entries.map((field, index) => (
            <div
              className="grid gap-2 rounded-md bg-muted/40 p-2 sm:grid-cols-[1fr_8rem_1.4fr_auto_auto]"
              key={index}
            >
              <Input
                aria-label={t("agents.session.outputName")}
                disabled={disabled}
                onChange={(event) =>
                  setField(index, { name: event.target.value })
                }
                placeholder={t("agents.session.outputName")}
                value={field.name}
              />
              <Select
                disabled={disabled}
                onValueChange={(type) => {
                  if (type) setField(index, { type: type as AgentOutputType })
                }}
                value={field.type}
              >
                <SelectTrigger aria-label={t("agents.session.inputType")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(AgentOutputType).map((type) => (
                    <SelectItem key={type} value={type}>
                      {t(outputTypeLabels[type])}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                aria-label={t("agents.session.outputDescription")}
                disabled={disabled}
                maxLength={500}
                onChange={(event) =>
                  setField(index, { description: event.target.value })
                }
                placeholder={t("agents.session.outputDescription")}
                value={field.description ?? ""}
              />
              <label className="flex items-center gap-1.5 text-xs text-foreground">
                <Checkbox
                  checked={field.required}
                  disabled={disabled}
                  onCheckedChange={(checked) =>
                    setField(index, { required: checked === true })
                  }
                />
                {t("agents.session.required")}
              </label>
              <Button
                aria-label={`${t("agents.session.remove")} ${field.name}`}
                disabled={disabled}
                onClick={() => {
                  const rest = entries.filter(
                    (_, position) => position !== index
                  )
                  onChange(rest.length ? rest : null)
                }}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Trash2 aria-hidden="true" />
              </Button>
              {field.type === AgentOutputType.Enum ? (
                <div className="sm:col-span-3">
                  <NameListInput
                    disabled={disabled}
                    label={t("agents.session.outputValues")}
                    onChange={(values) => setField(index, { values })}
                    placeholder={t("agents.session.outputValues")}
                    value={field.values}
                  />
                </div>
              ) : null}
            </div>
          ))}
          <Button
            disabled={disabled || entries.length >= 20}
            onClick={() => onChange([...entries, newOutputField(entries)])}
            size="sm"
            type="button"
            variant="ghost"
          >
            <Plus aria-hidden="true" />
            {t("agents.session.addOutputField")}
          </Button>
        </>
      ) : null}
    </div>
  )
}

/** Comma-separated names; keeps the typed text (commas, spaces) and reports the parsed list. */
function NameListInput({
  value,
  label,
  placeholder,
  disabled,
  onChange,
}: Readonly<{
  value: readonly string[] | null | undefined
  label: string
  placeholder: string
  disabled: boolean
  onChange: (names: string[] | null) => void
}>) {
  const [text, setText] = useState(() => (value ?? []).join(", "))
  return (
    <Input
      aria-label={label}
      disabled={disabled}
      onChange={(event) => {
        setText(event.target.value)
        onChange(parseNameList(event.target.value))
      }}
      placeholder={placeholder}
      value={text}
    />
  )
}
