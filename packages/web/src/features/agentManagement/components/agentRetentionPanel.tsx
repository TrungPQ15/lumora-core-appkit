"use client"

import { useState } from "react"
import {
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Spinner,
} from "@trungpq15/lumora-core-web/components/controls"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import {
  useAgentRetentionSettingsQuery,
  useUpdateAgentRetentionSettingsMutation,
} from "../api/agentRetentionApi"

const presets = [0, 1, 7, 15, 30, 60, 90] as const
const custom = "custom"

/**
 * Phase 14: how many days the files (chat attachments and knowledge) of archived agents are kept before they are deleted.
 * 0 keeps them while the agent is archived. Changing it needs CAN_DELETE_AGENT; viewing it needs CAN_VIEW_AGENT.
 */
export function AgentRetentionPanel({
  canEdit,
}: Readonly<{ canEdit: boolean }>) {
  const { t, locale } = useLocale()
  const query = useAgentRetentionSettingsQuery()
  const [save, saveState] = useUpdateAgentRetentionSettingsMutation()
  const [choice, setChoice] = useState<string | null>(null)
  const [customDays, setCustomDays] = useState("")
  const current = query.data?.archivedAgentFileDays ?? 0
  const selected =
    choice ??
    (presets.includes(current as (typeof presets)[number])
      ? String(current)
      : custom)
  const days =
    selected === custom
      ? Number(customDays || (choice === null ? current : NaN))
      : Number(selected)
  const valid = Number.isInteger(days) && days >= 0 && days <= 3650
  const label = (value: number) =>
    value === 0
      ? t("settings.retention.off")
      : fillMessage(t("settings.retention.days"), { days: value })

  async function submit() {
    if (!valid) return
    try {
      await save(days).unwrap()
      setChoice(null)
      notify.success(
        days === 0
          ? t("settings.retention.savedOff")
          : fillMessage(t("settings.retention.saved"), { days })
      )
    } catch (error: unknown) {
      notify.error(
        getApiErrorMessage(error, t("settings.retention.saveFailed"))
      )
    }
  }

  return (
    <section
      aria-labelledby="agent-retention-title"
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <header className="flex items-center gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-sm font-semibold" id="agent-retention-title">
            {t("settings.retention.title")}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t("settings.retention.scope")}
          </p>
        </div>
      </header>
      <div className="space-y-3 p-4 sm:p-5">
        {query.isLoading ? (
          <p className="flex items-center gap-2 text-xs" role="status">
            <Spinner className="size-4" />
            {t("common.loading")}
          </p>
        ) : null}
        {query.isError ? (
          <div className="space-y-2">
            <p className="text-xs text-destructive" role="alert">
              {getApiErrorMessage(
                query.error,
                t("settings.retention.loadFailed")
              )}
            </p>
            <Button
              onClick={() => void query.refetch()}
              size="sm"
              type="button"
              variant="outline"
            >
              {t("dashboard.retry")}
            </Button>
          </div>
        ) : null}
        {query.data ? (
          <>
            <div className="flex flex-wrap items-end gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="agent-retention-days">
                  {t("settings.retention.label")}
                </Label>
                <Select
                  disabled={!canEdit}
                  onValueChange={(value) => {
                    setChoice(String(value))
                  }}
                  value={selected}
                >
                  <SelectTrigger className="w-56" id="agent-retention-days">
                    <SelectValue>
                      {selected === custom
                        ? t("settings.retention.custom")
                        : label(Number(selected))}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {presets.map((value) => (
                      <SelectItem key={value} value={String(value)}>
                        {label(value)}
                      </SelectItem>
                    ))}
                    <SelectItem value={custom}>
                      {t("settings.retention.custom")}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {selected === custom ? (
                <div className="space-y-1.5">
                  <Label htmlFor="agent-retention-custom">
                    {t("settings.retention.customLabel")}
                  </Label>
                  <Input
                    className="w-32"
                    disabled={!canEdit}
                    id="agent-retention-custom"
                    inputMode="numeric"
                    max={3650}
                    min={0}
                    onChange={(event) => setCustomDays(event.target.value)}
                    placeholder={String(current)}
                    type="number"
                    value={customDays}
                  />
                </div>
              ) : null}
              {canEdit ? (
                <Button
                  disabled={
                    !valid ||
                    saveState.isLoading ||
                    (choice === null && !customDays)
                  }
                  loading={saveState.isLoading}
                  onClick={() => void submit()}
                  type="button"
                >
                  {t("common.save")}
                </Button>
              ) : null}
            </div>
            {!valid && canEdit ? (
              <p className="text-xs text-destructive" role="alert">
                {t("settings.retention.invalid")}
              </p>
            ) : null}
            <p className="text-xs text-muted-foreground">
              {current === 0
                ? t("settings.retention.currentOff")
                : fillMessage(t("settings.retention.current"), {
                    days: current,
                  })}
              {query.data.updatedAt
                ? ` · ${fillMessage(t("settings.retention.updated"), { date: new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(query.data.updatedAt)) })}`
                : ""}
            </p>
            {!canEdit ? (
              <p className="text-xs text-muted-foreground">
                {t("settings.retention.readOnly")}
              </p>
            ) : null}
          </>
        ) : null}
      </div>
    </section>
  )
}
