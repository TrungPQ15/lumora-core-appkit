"use client"

import { Button } from "@trungpq15/lumora-core-web/components/controls"
import type { ExternalProvider } from "@trungpq15/lumora-core-web/features/auth/model/authContracts"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import {
  ExternalProviderMark,
  externalProviderLabelKeys,
} from "@trungpq15/lumora-core-web/features/auth/components/externalProviderMark"

type AuthProvidersProps = Readonly<{
  /** The providers the API has enabled, in display order. */
  providers: readonly ExternalProvider[]
  disabled?: boolean
  onChooseProvider: (provider: ExternalProvider) => void
}>

// The buttons share the row evenly, so no button is left alone on a second line; a phone stacks them.
const columns: Readonly<Record<number, string>> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
}

/** Sign in or sign up with an external account: one button per enabled provider, with the provider's logo. */
export function AuthProviders({
  providers,
  disabled = false,
  onChooseProvider,
}: AuthProvidersProps) {
  const { t } = useLocale()
  if (!providers.length) return null

  return (
    <div
      className={`grid grid-cols-1 gap-2.5 ${columns[providers.length] ?? "sm:grid-cols-2"}`}
    >
      {providers.map((provider) => {
        const name = t(externalProviderLabelKeys[provider])
        return (
          <Button
            aria-label={fillMessage(t("auth.continueWithProvider"), {
              provider: name,
            })}
            className="h-11 justify-center gap-2.5 rounded-lg border-input bg-background px-3 text-sm font-medium text-foreground shadow-xs transition-colors hover:border-foreground/20 hover:bg-muted/50"
            disabled={disabled}
            key={provider}
            onClick={() => onChooseProvider(provider)}
            type="button"
            variant="outline"
          >
            <ExternalProviderMark provider={provider} />
            <span className="truncate">{name}</span>
          </Button>
        )
      })}
    </div>
  )
}
