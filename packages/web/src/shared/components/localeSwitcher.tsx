"use client"

import { ChevronDown, Languages } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  localeNames,
  type Locale,
} from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const localeOptions: Locale[] = ["en", "vi", "ja", "zh", "ko"]

export function LocaleSwitcher() {
  const { locale, setLocale, t } = useLocale()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${t("common.chooseLanguage")}: ${localeNames[locale]}`}
        className="inline-flex h-9 min-w-0 items-center gap-2 rounded-md border border-border bg-muted px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Languages
          aria-hidden="true"
          className="size-4 shrink-0 text-primary"
        />
        <span className="hidden max-w-[88px] truncate sm:inline">
          {localeNames[locale]}
        </span>
        <span aria-hidden="true" className="font-semibold sm:hidden">
          {locale.toUpperCase()}
        </span>
        <ChevronDown
          aria-hidden="true"
          className="size-3.5 shrink-0 text-muted-foreground"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 p-2">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-1.5">
            {t("common.chooseLanguage")}
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={locale}
            onValueChange={(value) => {
              if (localeOptions.includes(value as Locale))
                setLocale(value as Locale)
            }}
          >
            {localeOptions.map((option) => (
              <DropdownMenuRadioItem
                className="px-2 py-2"
                key={option}
                value={option}
              >
                <span className="flex min-w-0 flex-1 items-center justify-between gap-3">
                  <span>{localeNames[option]}</span>
                </span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
