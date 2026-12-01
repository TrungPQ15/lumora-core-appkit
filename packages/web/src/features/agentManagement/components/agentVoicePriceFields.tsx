"use client"

import { Input, Label } from "@trungpq15/lumora-core-web/components/controls"
import {
  voicePriceFields,
  type VoicePriceDraft,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentVoicePrices"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** A voice agent's own prices: the model behind it is set in the provider's voice agent, not in Lumora. */
export function AgentVoicePriceFields({
  idPrefix,
  value,
  onChange,
}: Readonly<{
  idPrefix: string
  value: VoicePriceDraft
  onChange: (next: VoicePriceDraft) => void
}>) {
  const { t } = useLocale()
  return (
    <fieldset className="space-y-3 rounded-lg border border-border/70 bg-muted/20 p-3">
      <legend className="px-1 text-sm font-medium text-foreground">
        {t("agents.voicePrice.title")}
      </legend>
      <p
        className="text-xs leading-5 text-muted-foreground"
        id={`${idPrefix}-hint`}
      >
        {t("agents.voicePrice.hint")}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {voicePriceFields.map(({ key, label, required, placeholder }) => (
          <div className="space-y-1.5" key={key}>
            <Label htmlFor={`${idPrefix}-${key}`}>
              {t(label)}
              {required ? (
                <span aria-hidden="true" className="text-destructive">
                  {" "}
                  *
                </span>
              ) : null}
            </Label>
            <Input
              aria-describedby={`${idPrefix}-hint`}
              autoComplete="off"
              className="tabular-nums"
              id={`${idPrefix}-${key}`}
              inputMode="decimal"
              onChange={(event) =>
                onChange({ ...value, [key]: event.target.value })
              }
              placeholder={placeholder}
              required={required}
              value={value[key]}
            />
          </div>
        ))}
      </div>
    </fieldset>
  )
}
