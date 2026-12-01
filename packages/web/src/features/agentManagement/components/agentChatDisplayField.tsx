"use client"

import { Switch } from "@trungpq15/lumora-core-web/components/controls"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** General tab: whether the chat screens show the functions the agent runs. Shown unless turned off. */
export function AgentChatDisplayField({
  hideFunctionCalls,
  disabled,
  onChange,
}: Readonly<{
  hideFunctionCalls: boolean
  disabled: boolean
  onChange: (hideFunctionCalls: boolean) => void
}>) {
  const { t } = useLocale()
  return (
    <label className="flex items-start justify-between gap-4 rounded-lg border border-border p-4 has-[:disabled]:opacity-60">
      <span className="min-w-0 space-y-1">
        <span className="block text-sm font-semibold text-foreground">
          {t("agents.display.functions")}
        </span>
        <span className="block text-xs leading-5 text-muted-foreground">
          {t("agents.display.functionsHint")}
        </span>
      </span>
      <Switch
        aria-label={t("agents.display.functions")}
        checked={!hideFunctionCalls}
        disabled={disabled}
        onCheckedChange={(shown) => onChange(!shown)}
      />
    </label>
  )
}
