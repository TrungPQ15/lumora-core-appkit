"use client"

import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react"
import {
  OntologyIssueSeverity,
  type OntologyValidation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

/** Validation result: a summary line, then each issue with its path so authors can find the definition. */
export function OntologyIssueList({
  validation,
}: Readonly<{ validation: OntologyValidation }>) {
  const { t } = useLocale()
  const errors = validation.issues.filter(
    (issue) => issue.severity === OntologyIssueSeverity.Error
  ).length
  return (
    <div className="space-y-2">
      <p
        className={`flex items-center gap-2 text-sm ${errors > 0 ? "text-destructive" : "text-foreground"}`}
        role="status"
      >
        {errors > 0 ? (
          <XCircle aria-hidden="true" className="size-4 shrink-0" />
        ) : (
          <CheckCircle2
            aria-hidden="true"
            className="size-4 shrink-0 text-success"
          />
        )}
        {errors > 0
          ? fillMessage(t("ontology.issuesErrors"), { count: errors })
          : t("ontology.issuesNone")}
      </p>
      {validation.issues.length > 0 ? (
        <ul className="max-h-72 space-y-1 overflow-auto rounded-md border border-border p-2 text-xs">
          {validation.issues.map((issue, index) => (
            <li
              className="flex items-start gap-2"
              key={`${issue.path}-${issue.code}-${index}`}
            >
              {issue.severity === OntologyIssueSeverity.Error ? (
                <XCircle
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-destructive"
                />
              ) : (
                <AlertTriangle
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-warning"
                />
              )}
              <span className="sr-only">
                {t(
                  issue.severity === OntologyIssueSeverity.Error
                    ? "ontology.severity.error"
                    : "ontology.severity.warning"
                )}
                :{" "}
              </span>
              <span className="min-w-0">
                <code className="break-all font-mono text-[11px] text-muted-foreground">
                  {issue.path}
                </code>
                <span className="block text-foreground">{issue.message}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
