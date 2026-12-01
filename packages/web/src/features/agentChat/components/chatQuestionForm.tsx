"use client"

import { useId, useState, type SubmitEvent } from "react"
import { MessageCircleQuestion, Send } from "lucide-react"
import {
  AgentQuestionType,
  type AgentPendingQuestion,
  type AgentQuestionField,
} from "@trungpq15/lumora-ai-sdk"
import {
  Button,
  Checkbox,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  emptyQuestionValue,
  OTHER,
  pick,
  submitQuestionForm,
  type QuestionValue,
} from "@trungpq15/lumora-core-web/features/agentChat/model/questionForm"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const inputTypes: Partial<Record<AgentQuestionType, string>> = {
  [AgentQuestionType.Number]: "number",
  [AgentQuestionType.Date]: "date",
  [AgentQuestionType.Time]: "time",
  [AgentQuestionType.DateTime]: "datetime-local",
}

/**
 * Phase 16: the agent's questions as one form, each field the input its question needs (text, number, date and time,
 * yes or no, a choice with "Other"). One Submit answers them all; the agent continues from the answers.
 */
export function ChatQuestionForm({
  pending,
  disabled,
  compact = false,
  onSubmit,
}: Readonly<{
  pending: AgentPendingQuestion
  disabled: boolean
  /** The floating chat has little height, so its form scrolls sooner. */
  compact?: boolean
  onSubmit: (message: string, answers: Record<string, string>) => void
}>) {
  const { t } = useLocale()
  const id = useId()
  const [values, setValues] = useState<Record<string, QuestionValue>>({})
  const [showMissing, setShowMissing] = useState(false)
  const labels = { yes: t("chat.question.yes"), no: t("chat.question.no") }
  const result = submitQuestionForm(pending.questions, values, labels)
  const set = (field: AgentQuestionField, next: QuestionValue) =>
    setValues((current) => ({ ...current, [field.id]: next }))
  const single =
    pending.questions.length === 1 &&
    pending.question === pending.questions[0]?.question

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (result.missing.length) {
      setShowMissing(true)
      // Bring the first unanswered field into view inside the scrolling form.
      event.currentTarget
        .querySelector<HTMLElement>(
          `[data-field="${CSS.escape(result.missing[0]!)}"]`
        )
        ?.scrollIntoView({ block: "nearest", behavior: "smooth" })
      return
    }
    if (result.message) onSubmit(result.message, result.answers)
  }

  return (
    <form
      aria-labelledby={`${id}-title`}
      className="space-y-3 rounded-xl border border-primary/30 bg-card p-3"
      data-testid="chat-question-form"
      onSubmit={submit}
    >
      <p
        className="flex items-start gap-2 text-sm font-medium"
        id={`${id}-title`}
      >
        <MessageCircleQuestion
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-primary"
        />
        {pending.question}
      </p>
      {/* A long form scrolls inside itself, so the conversation above and Submit below stay on screen. */}
      <fieldset
        className={`${compact ? "max-h-[min(40dvh,16rem)]" : "max-h-[min(50dvh,28rem)]"} space-y-3 overflow-y-auto overscroll-contain px-0.5 pb-1 [scrollbar-gutter:stable] [scrollbar-width:thin]`}
        data-testid="chat-question-fields"
        disabled={disabled}
        tabIndex={-1}
      >
        {pending.questions.map((field) => {
          const fieldId = `${id}-${field.id}`
          const value = values[field.id] ?? emptyQuestionValue
          const invalid = showMissing && result.missing.includes(field.id)
          const label = single ? null : (
            <Label htmlFor={fieldId}>
              {field.question}
              {field.required ? (
                <span aria-hidden="true" className="text-destructive">
                  {" "}
                  *
                </span>
              ) : null}
            </Label>
          )
          return (
            <div className="space-y-1.5" data-field={field.id} key={field.id}>
              {field.type === AgentQuestionType.Choice ||
              field.type === AgentQuestionType.YesNo ? (
                <div
                  className="space-y-1.5"
                  role="group"
                  aria-labelledby={single ? `${id}-title` : `${fieldId}-label`}
                >
                  {single ? null : (
                    <p className="text-sm font-medium" id={`${fieldId}-label`}>
                      {field.question}
                      {field.required ? (
                        <span aria-hidden="true" className="text-destructive">
                          {" "}
                          *
                        </span>
                      ) : null}
                    </p>
                  )}
                  <RadioGroup
                    aria-invalid={invalid || undefined}
                    className="gap-1.5"
                    onValueChange={(option) => {
                      if (typeof option === "string")
                        set(field, pick(field, value, option))
                    }}
                    value={value.picked[0] ?? ""}
                  >
                    {(field.type === AgentQuestionType.YesNo
                      ? [
                          ["yes", labels.yes],
                          ["no", labels.no],
                        ]
                      : [
                          ...(field.options ?? []).map((option) => [
                            option,
                            option,
                          ]),
                          ...(field.allowOther
                            ? [[OTHER, t("chat.question.other")]]
                            : []),
                        ]
                    ).map(([option, text]) => (
                      <label
                        className="flex cursor-pointer items-center gap-2 rounded-md border border-border px-3 py-2 text-sm has-data-checked:border-primary has-data-checked:bg-primary/5"
                        key={option}
                      >
                        <RadioGroupItem value={option} />
                        {text}
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              ) : field.type === AgentQuestionType.MultiChoice ? (
                <div
                  className="space-y-1.5"
                  role="group"
                  aria-labelledby={`${fieldId}-label`}
                >
                  <p className="text-sm font-medium" id={`${fieldId}-label`}>
                    {field.question}
                    {field.required ? (
                      <span aria-hidden="true" className="text-destructive">
                        {" "}
                        *
                      </span>
                    ) : null}
                  </p>
                  {[
                    ...(field.options ?? []).map((option) => [option, option]),
                    ...(field.allowOther
                      ? [[OTHER, t("chat.question.other")]]
                      : []),
                  ].map(([option, text]) => (
                    <label
                      className="flex cursor-pointer items-center gap-2 rounded-md border border-border px-3 py-2 text-sm"
                      key={option}
                    >
                      <Checkbox
                        checked={value.picked.includes(option)}
                        onCheckedChange={() =>
                          set(field, pick(field, value, option))
                        }
                      />
                      {text}
                    </label>
                  ))}
                </div>
              ) : (
                <>
                  {label}
                  {field.type === AgentQuestionType.LongText ? (
                    <Textarea
                      aria-invalid={invalid || undefined}
                      aria-label={single ? field.question : undefined}
                      id={fieldId}
                      maxLength={1000}
                      onChange={(event) =>
                        set(field, { ...value, text: event.target.value })
                      }
                      placeholder={field.placeholder ?? undefined}
                      rows={3}
                      value={value.text}
                    />
                  ) : (
                    <Input
                      aria-invalid={invalid || undefined}
                      aria-label={single ? field.question : undefined}
                      id={fieldId}
                      maxLength={1000}
                      onChange={(event) =>
                        set(field, { ...value, text: event.target.value })
                      }
                      placeholder={field.placeholder ?? undefined}
                      type={inputTypes[field.type] ?? "text"}
                      value={value.text}
                    />
                  )}
                </>
              )}
              {value.picked.includes(OTHER) ? (
                <Input
                  aria-label={`${field.question}: ${t("chat.question.other")}`}
                  autoFocus
                  maxLength={1000}
                  onChange={(event) =>
                    set(field, { ...value, other: event.target.value })
                  }
                  placeholder={t("chat.question.otherPlaceholder")}
                  value={value.other}
                />
              ) : null}
              {invalid ? (
                <p className="text-xs text-destructive" role="alert">
                  {t("chat.question.required")}
                </p>
              ) : null}
            </div>
          )
        })}
      </fieldset>
      <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
        <p className="text-xs text-muted-foreground">
          {pending.questions.length > 3
            ? t("chat.question.count").replace(
                "{count}",
                String(pending.questions.length)
              )
            : null}
        </p>
        <Button disabled={disabled || !result.message} type="submit">
          <Send aria-hidden="true" />
          {t("chat.question.submit")}
        </Button>
      </div>
    </form>
  )
}
