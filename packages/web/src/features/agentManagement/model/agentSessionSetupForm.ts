import {
  AgentInputType,
  AgentOutputType,
  AgentVariableOperator,
  type AgentOutputField,
  type AgentSessionSetup,
  type AgentSkillDefinition,
  type AgentVariableDefinition,
  type JsonValue,
} from "@trungpq15/lumora-ai-sdk"

/** Operators that take no value. */
export const valuelessOperators: ReadonlySet<AgentVariableOperator> = new Set([
  AgentVariableOperator.IsNull,
  AgentVariableOperator.IsNotNull,
])

export const emptySessionSetup: AgentSessionSetup = {
  inputs: [],
  variables: [],
  initialMessage: null,
  objectScope: null,
  output: null,
  inputPlaceholder: null,
  starterPrompts: null,
  skills: null,
  connectors: null,
  personalPlugins: false,
  hideFunctionCalls: false,
}

/** A new skill with a name the agent's other skills do not use. */
export function newSkill(existing: readonly string[]): AgentSkillDefinition {
  let index = existing.length + 1
  while (existing.includes(`skill-${index}`)) index++
  return { name: `skill-${index}`, description: "", content: "" }
}

export function newOutputField(
  existing: readonly AgentOutputField[]
): AgentOutputField {
  return {
    name: uniqueName(
      "field",
      existing.map((field) => field.name)
    ),
    type: AgentOutputType.Text,
    required: true,
  }
}

/**
 * A filter value as typed in the editor: `$input.name` stays text; JSON literals (numbers, true/false, quoted text,
 * lists) are parsed; anything else is text. Empty means no value.
 */
export function parseFilterValue(text: string): JsonValue | null {
  const value = text.trim()
  if (!value) return null
  if (value.startsWith("$input.")) return value
  try {
    return JSON.parse(value) as JsonValue
  } catch {
    return value
  }
}

/** The editor text of a stored filter value: text as is, other values as JSON. */
export function formatFilterValue(value: JsonValue | null | undefined): string {
  if (value === null || value === undefined) return ""
  return typeof value === "string" ? value : JSON.stringify(value)
}

/** "a, b ,c" -> ["a", "b", "c"]; empty -> null (every property). */
export function parseNameList(text: string): string[] | null {
  const names = text
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean)
  return names.length ? [...new Set(names)] : null
}

export function newVariable(
  kind: "query" | "link",
  existing: readonly AgentVariableDefinition[]
): AgentVariableDefinition {
  const name = uniqueName(
    "objects",
    existing.map((variable) => variable.name)
  )
  return kind === "query"
    ? { name, objectType: "", filters: [], limit: 20, hidden: false }
    : {
        name,
        fromVariable: existing.at(-1)?.name ?? "",
        link: "",
        limit: 20,
        hidden: false,
      }
}

export function newInputName(existing: readonly string[]): string {
  return uniqueName("input", existing)
}

function uniqueName(base: string, taken: readonly string[]): string {
  for (let index = 1; ; index++) {
    const name = `${base}${index}`
    if (!taken.includes(name)) return name
  }
}

/**
 * The setup to send: blank optional texts dropped, an object type only on Object inputs, and either query fields or
 * link fields on each variable. The API checks the rest and answers with the field that is wrong.
 */
export function cleanSessionSetup(setup: AgentSessionSetup): AgentSessionSetup {
  return {
    inputs: (setup.inputs ?? []).map((input) => ({
      name: input.name.trim(),
      label: input.label.trim(),
      type: input.type,
      required: input.required,
      objectType:
        input.type === AgentInputType.Object
          ? input.objectType?.trim() || null
          : null,
      description: input.description?.trim() || null,
    })),
    variables: (setup.variables ?? []).map((variable) => {
      const common = {
        name: variable.name.trim(),
        description: variable.description?.trim() || null,
        properties: variable.properties?.length ? variable.properties : null,
        limit: variable.limit ?? null,
        hidden: variable.hidden,
      }
      return variable.fromVariable !== null &&
        variable.fromVariable !== undefined
        ? {
            ...common,
            fromVariable: variable.fromVariable,
            link: variable.link?.trim() ?? "",
          }
        : {
            ...common,
            objectType: variable.objectType?.trim() ?? "",
            filters: (variable.filters ?? []).map((filter) => ({
              property: filter.property.trim(),
              operator: filter.operator,
              value: valuelessOperators.has(filter.operator)
                ? null
                : (filter.value ?? null),
            })),
            orderBy: variable.orderBy?.property.trim()
              ? variable.orderBy
              : null,
          }
    }),
    initialMessage: setup.initialMessage?.trim() || null,
    // Null keeps the session a conversation; fields make it end with a typed result.
    output: setup.output?.length
      ? setup.output.map((field) => ({
          name: field.name.trim(),
          type: field.type,
          required: field.required,
          description: field.description?.trim() || null,
          values:
            field.type === AgentOutputType.Enum ? (field.values ?? []) : null,
        }))
      : null,
    objectScope:
      setup.objectScope === null || setup.objectScope === undefined
        ? null
        : setup.objectScope
            .filter((entry) => entry.objectType.trim())
            .map((entry) => ({
              objectType: entry.objectType.trim(),
              properties: entry.properties?.length ? entry.properties : null,
            })),
    // Phase 17: blank starters are dropped; skills are sent as typed (the API names the field that is wrong).
    inputPlaceholder: setup.inputPlaceholder?.trim() || null,
    starterPrompts: (setup.starterPrompts ?? [])
      .map((prompt) => prompt.trim())
      .filter(Boolean).length
      ? (setup.starterPrompts ?? [])
          .map((prompt) => prompt.trim())
          .filter(Boolean)
      : null,
    skills: setup.skills?.length
      ? setup.skills.map((skill) => ({
          name: skill.name.trim(),
          description: skill.description.trim(),
          content: skill.content.trim(),
        }))
      : null,
    // Phase 18: the chosen MCP connectors (chosen on the Functions tab).
    connectors: setup.connectors?.length
      ? [...new Set(setup.connectors)]
      : null,
    personalPlugins: setup.personalPlugins ?? false,
    hideFunctionCalls: setup.hideFunctionCalls ?? false,
  }
}

/** Placeholders the instructions may use for this setup, for the editor's hint. */
export function setupPlaceholders(setup: AgentSessionSetup): string[] {
  return [
    ...(setup.inputs ?? []).map((input) => `{{input.${input.name}}}`),
    ...(setup.variables ?? [])
      .filter((variable) => !variable.hidden)
      .map((variable) => `{{var.${variable.name}}}`),
  ]
}
