import {
  AgentQuestionType,
  type AgentQuestionField,
} from "@trungpq15/lumora-ai-sdk"

/** The marker of "Other" among a choice field's selections. */
export const OTHER = "\u0000other"

/** What the person entered for one field: typed text, or the options they picked (with OTHER and its text). */
export type QuestionValue = Readonly<{
  text: string
  picked: readonly string[]
  other: string
}>

export const emptyQuestionValue: QuestionValue = {
  text: "",
  picked: [],
  other: "",
}

/** The answer to one field as text, or "" when it has none yet. */
export function answerOf(
  field: AgentQuestionField,
  value: QuestionValue | undefined,
  labels: Readonly<{ yes: string; no: string }>
): string {
  const entry = value ?? emptyQuestionValue
  switch (field.type) {
    case AgentQuestionType.YesNo:
      return entry.picked[0] === "yes"
        ? labels.yes
        : entry.picked[0] === "no"
          ? labels.no
          : ""
    case AgentQuestionType.Choice:
    case AgentQuestionType.MultiChoice: {
      const parts = entry.picked
        .map((item) => (item === OTHER ? entry.other.trim() : item))
        .filter(Boolean)
      return parts.join(", ")
    }
    default:
      return entry.text.trim()
  }
}

/**
 * The form's submission: answers by field id for the agent, a readable message for the conversation ("Question: answer"
 * per answered field), and the required fields still empty.
 */
export function submitQuestionForm(
  fields: readonly AgentQuestionField[],
  values: Readonly<Record<string, QuestionValue>>,
  labels: Readonly<{ yes: string; no: string }>
) {
  const answers: Record<string, string> = {}
  const lines: string[] = []
  const missing: string[] = []
  for (const field of fields) {
    const answer = answerOf(field, values[field.id], labels)
    if (answer) {
      answers[field.id] = answer
      lines.push(
        fields.length === 1
          ? answer
          : `${questionLabel(field.question)}: ${answer}`
      )
    } else if (field.required) {
      missing.push(field.id)
    }
  }
  return { answers, message: lines.join("\n"), missing }
}

/** A question as a label before its answer: "Which bike?" -> "Which bike" (no "?:" pile-up). */
export function questionLabel(question: string): string {
  return question.trim().replace(/[\s?:？：.。]+$/u, "") || question.trim()
}

/** Picking an option: one for a choice or yes/no field, toggled for a multi-choice field. */
export function pick(
  field: AgentQuestionField,
  value: QuestionValue | undefined,
  option: string
): QuestionValue {
  const entry = value ?? emptyQuestionValue
  if (field.type !== AgentQuestionType.MultiChoice)
    return { ...entry, picked: [option] }
  return {
    ...entry,
    picked: entry.picked.includes(option)
      ? entry.picked.filter((item) => item !== option)
      : [...entry.picked, option],
  }
}
