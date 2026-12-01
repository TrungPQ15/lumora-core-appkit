import {
  OntologyActionConfirmation,
  OntologyActionRuleKind,
  OntologyAutomationEffectKind,
  OntologyAutomationTriggerKind,
  OntologyBackingSourceKind,
  OntologyBaseType,
  OntologyDefinitionKind,
  type OntologyDefinitionBody,
  type OntologyDefinitions,
} from "@trungpq15/lumora-ai-sdk"

export const maxOntologyFileBytes = 2 * 1024 * 1024

export const baseTypes: readonly OntologyBaseType[] =
  Object.values(OntologyBaseType)

/** Kinds edited as JSON in this phase; object, value and link types have forms. */
export const jsonEditedKinds: readonly OntologyDefinitionKind[] = [
  OntologyDefinitionKind.ActionType,
  OntologyDefinitionKind.Function,
  OntologyDefinitionKind.Datasource,
  OntologyDefinitionKind.Interface,
  OntologyDefinitionKind.Automation,
]

/** The API name a definition is stored under: its own, or the bound object type for a datasource. */
export function definitionApiName(
  kind: OntologyDefinitionKind,
  body: OntologyDefinitionBody
): string {
  return kind === OntologyDefinitionKind.Datasource
    ? (body as { objectType: string }).objectType
    : (body as { apiName: string }).apiName
}

export function definitionsOfKind(
  definitions: OntologyDefinitions,
  kind: OntologyDefinitionKind
): OntologyDefinitionBody[] {
  switch (kind) {
    case OntologyDefinitionKind.ValueType:
      return definitions.valueTypes
    case OntologyDefinitionKind.ObjectType:
      return definitions.objectTypes
    case OntologyDefinitionKind.LinkType:
      return definitions.linkTypes
    case OntologyDefinitionKind.ActionType:
      return definitions.actionTypes
    case OntologyDefinitionKind.Function:
      return definitions.functions
    case OntologyDefinitionKind.Datasource:
      return definitions.datasources
    case OntologyDefinitionKind.Interface:
      return definitions.interfaces ?? []
    case OntologyDefinitionKind.Automation:
      return definitions.automations ?? []
  }
}

/** Starting points for the JSON editor; they validate once the names refer to real definitions. */
export function definitionTemplate(
  kind: OntologyDefinitionKind,
  objectType = "objectType"
): OntologyDefinitionBody {
  switch (kind) {
    case OntologyDefinitionKind.ActionType:
      return {
        apiName: "newAction",
        displayName: "New action",
        description: null,
        confirmation: OntologyActionConfirmation.UserConfirms,
        parameters: [{ apiName: "target", displayName: "Target", objectType }],
        rules: [
          { kind: OntologyActionRuleKind.ModifyObject, objectType, values: {} },
        ],
      }
    case OntologyDefinitionKind.Function:
      return {
        apiName: "pack.new_function",
        displayName: "New function",
        description: null,
        implementationKey: "knowledge.search",
        parameters: [{ apiName: "query", baseType: OntologyBaseType.String }],
      }
    case OntologyDefinitionKind.Datasource:
      return {
        objectType,
        kind: OntologyBackingSourceKind.File,
        source: "workbook.xlsx",
        sheet: "Sheet1",
        headerRow: 1,
        primaryKeyField: "ID",
        mappings: [{ sourceField: "ID", property: "id" }],
      }
    case OntologyDefinitionKind.Interface:
      return {
        apiName: "newInterface",
        displayName: "New interface",
        description: null,
        properties: [
          {
            apiName: "name",
            displayName: "Name",
            baseType: OntologyBaseType.String,
            isRequired: true,
          },
        ],
      }
    case OntologyDefinitionKind.Automation:
      return {
        apiName: "newAutomation",
        displayName: "New automation",
        description: null,
        enabled: true,
        trigger: {
          kind: OntologyAutomationTriggerKind.Schedule,
          cron: "0 8 * * 1",
        },
        effect: {
          kind: OntologyAutomationEffectKind.Notify,
          message: "Weekly review is due.",
          notifyRoles: ["Owner"],
        },
      }
    default:
      return {
        apiName: "newType",
        displayName: "New type",
        baseType: OntologyBaseType.String,
      } as OntologyDefinitionBody
  }
}

export function formatJson(value: unknown): string {
  return JSON.stringify(value, null, 2)
}

/** Parses JSON typed by the user; returns null when it is not a JSON object. */
export function parseJsonObject(text: string): Record<string, unknown> | null {
  try {
    const value: unknown = JSON.parse(text)
    return value !== null && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : null
  } catch {
    return null
  }
}

export type OntologyFileErrorCode =
  "ONTOLOGY_FILE_TOO_LARGE" | "ONTOLOGY_FILE_INVALID"

export class OntologyFileError extends Error {
  readonly code: OntologyFileErrorCode

  constructor(code: OntologyFileErrorCode) {
    super(code)
    this.code = code
  }
}

/** Reads an ontology or mapping file chosen by the user. */
export async function readJsonFile(
  file: File
): Promise<Record<string, unknown>> {
  if (file.size > maxOntologyFileBytes)
    throw new OntologyFileError("ONTOLOGY_FILE_TOO_LARGE")
  const value = parseJsonObject(await file.text())
  if (!value) throw new OntologyFileError("ONTOLOGY_FILE_INVALID")
  return value
}

export function exportFileName(apiName: string, number: number): string {
  return `${apiName}.v${number}.ontology.json`
}

/** Starts a browser download of a JSON document. */
export function downloadJson(fileName: string, value: unknown): void {
  const url = URL.createObjectURL(
    new Blob([formatJson(value)], { type: "application/json" })
  )
  const link = document.createElement("a")
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}

/** Splits a textarea of allowed values (one per line) into distinct non-empty values. */
export function parseLines(text: string): string[] {
  return [
    ...new Set(
      text
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
    ),
  ]
}

/** What the agent effect form produces (Phase 16): run an agent with inputs, or send an event to its open session. */
export type AgentEffectDraft =
  | Readonly<{
      kind: OntologyAutomationEffectKind.RunAgent
      agent: string
      inputs: Readonly<Record<string, string>>
    }>
  | Readonly<{
      kind: OntologyAutomationEffectKind.SendSessionEvent
      agent: string
      message: string
      session: string
    }>

/**
 * The automation JSON with its effect replaced by the agent effect; the trigger and the rest stay as typed. Blank input
 * values are left out (an optional input that is not given). Null when the text is not a JSON object.
 */
export function withAgentEffect(
  text: string,
  draft: AgentEffectDraft
): string | null {
  const body = parseJsonObject(text)
  if (!body) return null
  const effect =
    draft.kind === OntologyAutomationEffectKind.RunAgent
      ? {
          kind: draft.kind,
          agent: draft.agent,
          parameters: Object.fromEntries(
            Object.entries(draft.inputs)
              .map(([name, value]) => [name, value.trim()])
              .filter(([, value]) => value)
          ),
        }
      : {
          kind: draft.kind,
          agent: draft.agent,
          message: draft.message.trim(),
          ...(draft.session.trim() ? { session: draft.session.trim() } : {}),
        }
  return formatJson({ ...body, effect })
}
