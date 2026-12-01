"use client"

import { useId, useState, type SubmitEvent } from "react"
import { RefreshCw } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import { useApplyOntologyActionMutation } from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import {
  OntologyActionOutcome,
  type ActionResult,
  type ActionType,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import {
  actionFieldKind,
  buildActionParameters,
  needsApproval,
  type ActionFormProblem,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyActions"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const unset = "__unset__"

/** Runs (or requests approval for) an action on an object; the object's own parameter is fixed. */
export function OntologyActionForm({
  packId,
  action,
  subject,
  onDone,
  onOpenChange,
}: Readonly<{
  packId: string
  action: ActionType
  subject: Readonly<{ parameter: string; key: string; label: string }> | null
  onDone: (result: ActionResult) => void
  onOpenChange: (open: boolean) => void
}>) {
  const { t } = useLocale()
  const id = useId()
  const [values, setValues] = useState<Record<string, string>>(() =>
    subject ? { [subject.parameter]: subject.key } : {}
  )
  const [problems, setProblems] = useState<ActionFormProblem[]>([])
  const [error, setError] = useState("")
  const [apply, state] = useApplyOntologyActionMutation()
  const approval = needsApproval(action)

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const built = buildActionParameters(action, values)
    setProblems(built.problems)
    if (built.problems.length) return
    setError("")
    try {
      onDone(
        await apply({
          packId,
          actionType: action.apiName,
          parameters: built.parameters,
        }).unwrap()
      )
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("ontology.actions.failed")))
    }
  }

  const problemOf = (name: string) =>
    problems.find((problem) => problem.parameter === name)

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!state.isLoading) onOpenChange(open)
      }}
      open
    >
      <DialogContent className="sm:max-w-lg">
        <form
          className="space-y-4"
          noValidate
          onSubmit={(event) => void submit(event)}
        >
          <DialogHeader>
            <DialogTitle>{action.displayName}</DialogTitle>
            <DialogDescription>
              {action.description ? `${action.description} ` : ""}
              {approval
                ? t("ontology.actions.approvalHint")
                : action.revertible
                  ? t("ontology.actions.revertibleHint")
                  : t("ontology.actions.finalHint")}
            </DialogDescription>
          </DialogHeader>
          {action.parameters.map((parameter) => {
            const fieldId = `${id}-${parameter.apiName}`
            const problem = problemOf(parameter.apiName)
            const describedBy = problem ? `${fieldId}-error` : undefined
            const value = values[parameter.apiName] ?? ""
            const set = (next: string) =>
              setValues((current) => ({
                ...current,
                [parameter.apiName]: next,
              }))
            const kind = actionFieldKind(parameter)
            const fixed = subject?.parameter === parameter.apiName
            return (
              <div className="flex flex-col gap-1.5" key={parameter.apiName}>
                <Label htmlFor={fieldId}>
                  {parameter.displayName}
                  {parameter.isRequired ? null : (
                    <span className="font-normal text-muted-foreground">
                      {" "}
                      {t("ontology.actions.optional")}
                    </span>
                  )}
                </Label>
                {fixed ? (
                  <Input id={fieldId} readOnly value={subject.label} />
                ) : kind === "choice" || kind === "boolean" ? (
                  <Select
                    onValueChange={(next) =>
                      set(!next || next === unset ? "" : String(next))
                    }
                    value={value || unset}
                  >
                    <SelectTrigger
                      aria-describedby={describedBy}
                      aria-invalid={problem ? true : undefined}
                      id={fieldId}
                    >
                      <SelectValue>
                        {value || t("ontology.actions.choose")}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={unset}>
                        {t("ontology.actions.choose")}
                      </SelectItem>
                      {(kind === "boolean"
                        ? ["true", "false"]
                        : (parameter.allowedValues ?? [])
                      ).map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : kind === "text" && !parameter.objectType ? (
                  <Textarea
                    aria-describedby={describedBy}
                    aria-invalid={problem ? true : undefined}
                    className="min-h-20"
                    id={fieldId}
                    maxLength={4000}
                    onChange={(event) => set(event.target.value)}
                    value={value}
                  />
                ) : (
                  <Input
                    aria-describedby={describedBy}
                    aria-invalid={problem ? true : undefined}
                    id={fieldId}
                    maxLength={200}
                    onChange={(event) => set(event.target.value)}
                    placeholder={
                      kind === "object"
                        ? fillMessage(t("ontology.actions.keyOf"), {
                            type: parameter.objectType ?? "",
                          })
                        : undefined
                    }
                    type={
                      kind === "number"
                        ? "number"
                        : kind === "date"
                          ? "date"
                          : kind === "datetime"
                            ? "datetime-local"
                            : "text"
                    }
                    value={value}
                  />
                )}
                {parameter.description ? (
                  <p className="text-xs text-muted-foreground">
                    {parameter.description}
                  </p>
                ) : null}
                {problem ? (
                  <p
                    className="text-xs text-destructive"
                    id={`${fieldId}-error`}
                  >
                    {t(
                      problem.reason === "required"
                        ? "ontology.actions.required"
                        : "ontology.actions.notNumber"
                    )}
                  </p>
                ) : null}
              </div>
            )
          })}
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={state.isLoading}
              onClick={() => onOpenChange(false)}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button disabled={state.isLoading} type="submit">
              {state.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {approval
                ? t("ontology.actions.request")
                : t("ontology.actions.run")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/** The notice after an action: applied, or waiting for an owner. */
export function actionResultMessage(
  result: ActionResult,
  t: (key: "ontology.actions.applied" | "ontology.actions.requested") => string
): string {
  return fillMessage(
    t(
      result.outcome === OntologyActionOutcome.Applied
        ? "ontology.actions.applied"
        : "ontology.actions.requested"
    ),
    { summary: result.summary }
  )
}
