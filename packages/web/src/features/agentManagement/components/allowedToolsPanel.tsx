"use client"

import { ShieldCheck, Trash2 } from "lucide-react"
import { Button } from "@trungpq15/lumora-core-web/components/controls"
import {
  useListAllowedToolsQuery,
  useRemoveAllowedToolMutation,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** Phase 19, Settings › Account: connector tools the person chose to always allow; removing one makes the agent ask again. */
export function AllowedToolsPanel() {
  const { t } = useLocale()
  const grants = useListAllowedToolsQuery()
  const [remove, removeState] = useRemoveAllowedToolMutation()
  const items = grants.data ?? []

  async function forget(id: string) {
    try {
      await remove(id).unwrap()
      notify.success(t("allowedTools.removed"))
    } catch (error) {
      notify.error(getApiErrorMessage(error, t("allowedTools.failed")))
    }
  }

  return (
    <section
      aria-labelledby="allowed-tools-title"
      className="rounded-xl border border-border bg-card"
    >
      <header className="flex items-start gap-3 border-b border-border/70 px-5 py-4">
        <ShieldCheck
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
        />
        <div className="min-w-0">
          <h3
            className="text-sm font-semibold text-foreground"
            id="allowed-tools-title"
          >
            {t("allowedTools.title")}
          </h3>
          <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
            {t("allowedTools.description")}
          </p>
        </div>
      </header>
      {grants.isError ? (
        <p className="px-5 py-4 text-sm text-destructive" role="alert">
          {getApiErrorMessage(grants.error, t("allowedTools.failed"))}
        </p>
      ) : items.length === 0 ? (
        <p className="px-5 py-4 text-sm text-muted-foreground">
          {grants.isLoading ? "…" : t("allowedTools.empty")}
        </p>
      ) : (
        <ul className="divide-y divide-border/70 px-5">
          {items.map((grant) => (
            <li
              className="flex items-center justify-between gap-3 py-2.5"
              key={grant.id}
            >
              <p className="min-w-0 truncate text-sm">
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                  {grant.toolName}
                </code>
                <span className="ml-1.5 text-xs text-muted-foreground">
                  · {grant.connectorName}
                </span>
              </p>
              <Button
                aria-label={`${t("allowedTools.remove")}: ${grant.toolName}`}
                className="text-muted-foreground hover:text-destructive"
                disabled={removeState.isLoading}
                onClick={() => void forget(grant.id)}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
