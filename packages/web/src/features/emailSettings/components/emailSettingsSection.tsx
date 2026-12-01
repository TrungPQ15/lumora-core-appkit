"use client"

import type { ReactNode } from "react"
import { useUpdateEmailSettingsMutation } from "@trungpq15/lumora-core-web/features/emailSettings/api/emailSettingsApi"
import {
  toUpdateRequest,
  type EmailSettings,
  type UpdateEmailSettingsRequest,
} from "@trungpq15/lumora-core-web/features/emailSettings/model/emailSettingsContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** A card with a title, a hint and its content; the same frame for every email settings section. */
export function EmailSettingsSection({
  id,
  title,
  description,
  actions,
  children,
}: Readonly<{
  id: string
  title: string
  description?: string
  actions?: ReactNode
  children: ReactNode
}>) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2
            className="text-sm font-semibold text-foreground"
            id={`${id}-title`}
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-0.5 max-w-prose text-xs leading-5 text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        ) : null}
      </header>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  )
}

/** Saves a section's changes on top of the saved settings, so sections never overwrite each other. */
export function useSaveEmailSettings(settings: EmailSettings) {
  const { t } = useLocale()
  const [update, state] = useUpdateEmailSettingsMutation()

  async function save(
    changes: Partial<UpdateEmailSettingsRequest>
  ): Promise<boolean> {
    try {
      await update({ ...toUpdateRequest(settings), ...changes }).unwrap()
      notify.success(t("emailSettings.saved"))
      return true
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("emailSettings.saveFailed")))
      return false
    }
  }

  return { save, saving: state.isLoading }
}

/** Empty text is sent as null. */
export function clean(value: string): string | null {
  const trimmed = value.trim()
  return trimmed ? trimmed : null
}
