"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  RadioGroup,
  RadioGroupItem,
} from "@trungpq15/lumora-core-web/components/controls"
import { useUpdateJobSettingsMutation } from "@trungpq15/lumora-core-web/features/jobSchedule/api/jobScheduleApi"
import type { JobLabels } from "@trungpq15/lumora-core-web/features/jobSchedule/components/useJobLabels"
import { timeZoneOptions } from "@trungpq15/lumora-core-web/features/jobSchedule/model/timeZones"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

const shownLimit = 80

/** Changes the time zone every schedule is read in (and this page shows times in). */
export function TimeZoneDialog({
  current,
  labels,
  onClose,
}: Readonly<{ current: string; labels: JobLabels; onClose: () => void }>) {
  const { t } = useLocale()
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState(current)
  const [error, setError] = useState("")
  const [save, saveState] = useUpdateJobSettingsMutation()
  const zones = useMemo(() => timeZoneOptions(current), [current])
  const needle = query.trim().toLowerCase().replaceAll(" ", "_")
  const matches = zones.filter(
    (zone) => !needle || zone.search.includes(needle)
  )
  const shown = matches.slice(0, shownLimit)
  if (!shown.some((zone) => zone.id === selected)) {
    const chosen = zones.find((zone) => zone.id === selected)
    if (chosen && !needle) shown.unshift(chosen)
  }

  async function submit() {
    if (selected === current || saveState.isLoading) return
    setError("")
    try {
      await save(selected).unwrap()
      notify.success(
        fillMessage(t("jobs.timeZoneSaved"), {
          zone: labels.zoneLabel(selected),
        })
      )
      onClose()
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("jobs.timeZoneFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !saveState.isLoading) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("jobs.timeZoneTitle")}</DialogTitle>
          <DialogDescription>{t("jobs.timeZoneHint")}</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label={t("jobs.timeZoneSearch")}
              autoFocus
              className="h-9 pl-9"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("jobs.timeZoneSearch")}
              type="search"
              value={query}
            />
          </div>
          {shown.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              {t("jobs.timeZoneNone")}
            </p>
          ) : (
            <RadioGroup
              aria-label={t("jobs.timeZoneTitle")}
              className="max-h-72 gap-0 divide-y divide-border/60 overflow-y-auto rounded-lg border border-border/70"
              onValueChange={(value) => {
                if (typeof value === "string") {
                  setSelected(value)
                  setError("")
                }
              }}
              value={selected}
            >
              {shown.map((zone) => (
                <label
                  className="flex cursor-pointer items-center gap-3 px-3 py-2 text-sm hover:bg-muted/50 has-data-checked:bg-primary/5"
                  key={zone.id}
                >
                  <RadioGroupItem value={zone.id} />
                  <span className="min-w-0 flex-1 truncate">
                    {zone.id.replaceAll("_", " ")}
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                    {zone.offset}
                  </span>
                </label>
              ))}
            </RadioGroup>
          )}
          {matches.length > shown.length ? (
            <p className="text-xs text-muted-foreground">
              {t("jobs.timeZoneMore")}
            </p>
          ) : null}
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={saveState.isLoading}
              onClick={onClose}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={selected === current}
              loading={saveState.isLoading}
              type="submit"
            >
              {t("common.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
