"use client"

import { Headset } from "lucide-react"
import {
  Button,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useSaveSupportRoutingMutation,
  useSupportAssigneesQuery,
  useSupportRoutingQuery,
} from "@trungpq15/lumora-core-web/features/helpCenter/api/helpCenterApi"
import {
  SupportOwnerSelect,
  type SupportOwnerChoice,
} from "@trungpq15/lumora-core-web/features/helpCenter/components/admin/supportOwnerSelect"
import {
  HelpCategory,
  type SupportRoutingRule,
} from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterContracts"
import { helpCategoryLabels } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterPresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/**
 * Settings > Platform > Help: for each topic, the person or department a new support request goes to. A topic without
 * one goes to everyone who handles support. A change is saved at once.
 */
export function SupportRoutingCard() {
  const { t } = useLocale()
  const routing = useSupportRoutingQuery()
  const assignees = useSupportAssigneesQuery()
  const [save, saveState] = useSaveSupportRoutingMutation()
  const rules = routing.currentData ?? []

  function change(category: HelpCategory, choice: SupportOwnerChoice) {
    const others = rules.filter((rule) => rule.category !== category)
    const next: SupportRoutingRule[] =
      choice.userId || choice.departmentId
        ? [...others, { category, ...choice }]
        : others
    save(next)
      .unwrap()
      .then(() => notify.success(t("helpRouting.saved")))
      .catch((reason: unknown) =>
        notify.error(getApiErrorMessage(reason, t("helpRouting.saveFailed")))
      )
  }

  return (
    <section
      aria-labelledby="support-routing-title"
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <header className="flex items-start gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground"
        >
          <Headset className="size-4" />
        </span>
        <div className="min-w-0">
          <h2
            className="text-sm font-semibold text-foreground"
            id="support-routing-title"
          >
            {t("helpRouting.title")}
          </h2>
          <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
            {t("helpRouting.description")}
          </p>
        </div>
      </header>
      {routing.isLoading || assignees.isLoading ? (
        <div aria-busy="true" className="space-y-3 p-4 sm:p-5" role="status">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
        </div>
      ) : routing.isError || assignees.isError ? (
        <div
          className="flex flex-wrap items-center gap-3 px-4 py-4 text-sm text-destructive sm:px-5"
          role="alert"
        >
          {getApiErrorMessage(
            routing.error ?? assignees.error,
            t("helpRouting.loadFailed")
          )}
          <Button
            onClick={() => {
              void routing.refetch()
              void assignees.refetch()
            }}
            size="sm"
            type="button"
            variant="outline"
          >
            {t("help.retry")}
          </Button>
        </div>
      ) : (
        <ul className="divide-y divide-border/70">
          {Object.values(HelpCategory).map((category) => {
            const rule = rules.find((item) => item.category === category)
            return (
              <li
                className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                key={category}
              >
                <span className="text-sm font-medium text-foreground">
                  {t(helpCategoryLabels[category])}
                </span>
                <SupportOwnerSelect
                  assignees={assignees.currentData}
                  className="h-9 w-full sm:w-72"
                  disabled={saveState.isLoading}
                  label={`${t(helpCategoryLabels[category])}: ${t("helpAdmin.owner")}`}
                  noneLabel={t("helpRouting.everyone")}
                  onChange={(choice) => change(category, choice)}
                  value={{
                    userId: rule?.userId ?? null,
                    departmentId: rule?.departmentId ?? null,
                  }}
                />
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
