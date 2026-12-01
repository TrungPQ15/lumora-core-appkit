import {
  OntologyActionConfirmation,
  OntologyBaseType,
  OntologyObjectEditOperation,
  type ActionParameter,
  type ActionParameters,
  type ActionType,
  type ObjectEdit,
} from "@trungpq15/lumora-ai-sdk"

export type ActionFieldKind =
  "object" | "choice" | "boolean" | "number" | "date" | "datetime" | "text"

/** How a parameter is entered in the action form. */
export function actionFieldKind(parameter: ActionParameter): ActionFieldKind {
  if (parameter.objectType) return "object"
  if (parameter.allowedValues?.length) return "choice"
  switch (parameter.baseType) {
    case OntologyBaseType.Boolean:
      return "boolean"
    case OntologyBaseType.Integer:
    case OntologyBaseType.Long:
    case OntologyBaseType.Decimal:
      return "number"
    case OntologyBaseType.Date:
      return "date"
    case OntologyBaseType.Timestamp:
      return "datetime"
    default:
      return "text"
  }
}

/** The action's object parameter that takes an object of this type (the object the form was opened from). */
export function subjectParameter(
  action: ActionType,
  objectType: string
): ActionParameter | undefined {
  return action.parameters.find(
    (parameter) => parameter.objectType === objectType
  )
}

export type ActionFormProblem = Readonly<{
  parameter: string
  reason: "required" | "number"
}>

/** Converts form text to request values; empty optional fields are left out. The server validates again. */
export function buildActionParameters(
  action: ActionType,
  values: Readonly<Record<string, string>>
): { parameters: ActionParameters; problems: ActionFormProblem[] } {
  const parameters: ActionParameters = {}
  const problems: ActionFormProblem[] = []
  for (const parameter of action.parameters) {
    const raw = (values[parameter.apiName] ?? "").trim()
    if (!raw) {
      if (parameter.isRequired)
        problems.push({ parameter: parameter.apiName, reason: "required" })
      continue
    }
    const kind = actionFieldKind(parameter)
    if (kind === "number") {
      const number = Number(raw)
      if (!Number.isFinite(number))
        problems.push({ parameter: parameter.apiName, reason: "number" })
      else parameters[parameter.apiName] = number
    } else if (kind === "boolean") {
      parameters[parameter.apiName] = raw === "true"
    } else {
      parameters[parameter.apiName] = raw
    }
  }
  return { parameters, problems }
}

/** Whether running the action waits for an owner of the ontology. */
export function needsApproval(
  action: Pick<ActionType, "confirmation">
): boolean {
  return action.confirmation === OntologyActionConfirmation.ApproverConfirms
}

function shown(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—"
  return typeof value === "object" ? JSON.stringify(value) : String(value)
}

/** One line per changed property, for example "status: Draft → Submitted". */
export function describeEdit(edit: ObjectEdit): string[] {
  const before = edit.before ?? {}
  const after = edit.after ?? {}
  if (edit.operation === OntologyObjectEditOperation.Created)
    return Object.entries(after).map(
      ([name, value]) => `${name}: ${shown(value)}`
    )
  if (edit.operation === OntologyObjectEditOperation.Deleted) return []
  return Object.keys(after).map(
    (name) => `${name}: ${shown(before[name])} → ${shown(after[name])}`
  )
}
