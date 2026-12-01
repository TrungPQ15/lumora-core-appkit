"use client"

import { useEffect } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import { Checkbox } from "@trungpq15/lumora-core-web/components/controls"
import {
  useGetOntologyPackQuery,
  useGetOntologyVersionQuery,
} from "@trungpq15/lumora-core-web/features/ontologyManagement"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type AgentActionTypesFieldProps = Readonly<{
  packId: string
  /** The version the agent reads; null follows the latest published one. */
  versionId: string | null
  /** Allowed action types; null allows every action type of that version. */
  value: readonly string[] | null
  disabled: boolean
  onChange: (value: string[] | null) => void
}>

/** Which of that version's action types the agent may propose with actions.propose. */
export function AgentActionTypesField({
  packId,
  versionId,
  value,
  disabled,
  onChange,
}: AgentActionTypesFieldProps) {
  const { t } = useLocale()
  const packQuery = useGetOntologyPackQuery(packId)
  const target =
    versionId ??
    packQuery.data?.versions
      .filter((item) => item.status === "Published")
      .sort((a, b) => b.number - a.number)[0]?.id
  const versionQuery = useGetOntologyVersionQuery(
    target ? { packId, versionId: target } : skipToken
  )
  // Only the chosen version's data counts: while another one loads, the previous list must not be offered or applied.
  const loaded = versionQuery.currentData
  const actions = loaded?.definitions.actionTypes ?? []
  const loading = packQuery.isLoading || versionQuery.isFetching
  const all = value === null
  const prefix = `agent-action-types-${packId}`
  // Names the chosen version does not have (after a version change) could not be saved and have no checkbox to clear.
  const unknown =
    loaded && value
      ? value.filter(
          (name) => !actions.some((action) => action.apiName === name)
        )
      : []

  useEffect(() => {
    if (!disabled && value && unknown.length > 0)
      onChange(value.filter((name) => !unknown.includes(name)))
  })

  function toggle(apiName: string, checked: boolean) {
    const current = value ?? []
    const next = checked
      ? [...new Set([...current, apiName])]
      : current.filter((name) => name !== apiName)
    // Keep the pack's order so the request is stable.
    onChange(
      actions
        .map((action) => action.apiName)
        .filter((name) => next.includes(name))
    )
  }

  const error = packQuery.error ?? versionQuery.error
  if (error) {
    return (
      <p className="text-xs text-destructive" role="alert">
        {getApiErrorMessage(error, t("agents.actionTypesLoadFailed"))}
      </p>
    )
  }
  if (actions.length === 0) return null
  return (
    <fieldset aria-describedby={`${prefix}-hint`} className="space-y-2">
      <legend className="text-xs font-medium text-foreground">
        {t("agents.actionTypes")}
      </legend>
      <p
        className="text-[11px] leading-4 text-muted-foreground"
        id={`${prefix}-hint`}
      >
        {t("agents.actionTypesHint")}
      </p>
      <label
        className="flex items-center gap-2 text-xs text-foreground"
        htmlFor={`${prefix}-all`}
      >
        <Checkbox
          checked={all}
          disabled={disabled || loading}
          id={`${prefix}-all`}
          onCheckedChange={(checked) =>
            onChange(
              checked === true ? null : actions.map((action) => action.apiName)
            )
          }
        />
        {t("agents.actionTypesAll")}
      </label>
      {all ? null : (
        <div className="grid gap-2 sm:grid-cols-2">
          {actions.map((action) => {
            const id = `${prefix}-${action.apiName}`
            return (
              <label
                className="flex min-w-0 items-start gap-2 rounded-md border border-border p-2"
                htmlFor={id}
                key={action.apiName}
              >
                <Checkbox
                  checked={value.includes(action.apiName)}
                  disabled={disabled}
                  id={id}
                  onCheckedChange={(checked) =>
                    toggle(action.apiName, checked === true)
                  }
                />
                <span className="min-w-0">
                  <span className="block text-xs text-foreground">
                    {action.displayName}
                  </span>
                  <code className="block truncate font-mono text-[11px] text-muted-foreground">
                    {action.apiName}
                  </code>
                </span>
              </label>
            )
          })}
        </div>
      )}
    </fieldset>
  )
}
