"use client"

import { Check, Monitor, Moon, Palette, Sun } from "lucide-react"
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  themeAccentPresets,
  useTheme,
  type ThemeMode,
} from "@trungpq15/lumora-core-web/shared/hooks/useTheme"

const themeOptions: {
  mode: ThemeMode
  labelKey: "theme.system" | "theme.light" | "theme.dark"
  icon: typeof Monitor
}[] = [
  { mode: "system", labelKey: "theme.system", icon: Monitor },
  { mode: "light", labelKey: "theme.light", icon: Sun },
  { mode: "dark", labelKey: "theme.dark", icon: Moon },
]

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { themeMode, setThemeMode, accentColor, setThemeAccentColor } =
    useTheme()
  const { t } = useLocale()

  return (
    <div className="flex shrink-0 items-center gap-1">
      <div
        aria-label={t("theme.appearance")}
        className={`${compact ? "hidden sm:inline-flex" : "inline-flex"} h-8 items-center gap-0.5 rounded-md border border-border bg-muted p-0.5 sm:h-9`}
        role="group"
      >
        {themeOptions.map(({ mode, labelKey, icon: Icon }) => (
          <Button
            aria-label={`${t("theme.appearance")}: ${t(labelKey)}`}
            aria-pressed={themeMode === mode}
            className={`size-6 rounded-sm p-0 sm:size-7 ${themeMode === mode ? "bg-card text-primary shadow-sm hover:bg-card" : "text-muted-foreground hover:bg-card/70 hover:text-foreground"}`}
            key={mode}
            onClick={() => setThemeMode(mode)}
            size="icon-sm"
            title={`${t("theme.appearance")}: ${t(labelKey)}`}
            type="button"
            variant="ghost"
          >
            <Icon aria-hidden="true" className="size-3 sm:size-3.5" />
          </Button>
        ))}
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`${compact ? `${t("theme.appearance")} / ` : ""}${t("theme.palette.title")}: ${accentColor}`}
          className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-muted text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-9"
          title={compact ? t("theme.appearance") : t("theme.palette.title")}
        >
          <span className="relative grid size-4 place-items-center">
            <Palette aria-hidden="true" className="size-4" />
            <span
              aria-hidden="true"
              className="absolute -right-1 -bottom-1 size-2 rounded-full border border-card"
              style={{ backgroundColor: accentColor }}
            />
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-64 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-lg"
        >
          {compact ? (
            <DropdownMenuGroup className="border-b border-border pb-2 sm:hidden">
              <DropdownMenuLabel>{t("theme.appearance")}</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                onValueChange={(value) => {
                  const option = themeOptions.find(
                    (item) => item.mode === value
                  )
                  if (option) setThemeMode(option.mode)
                }}
                value={themeMode}
              >
                {themeOptions.map(({ mode, labelKey, icon: Icon }) => (
                  <DropdownMenuRadioItem
                    className="gap-2"
                    key={mode}
                    value={mode}
                  >
                    <Icon aria-hidden="true" className="size-3.5" />
                    {t(labelKey)}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          ) : null}
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("theme.palette.title")}</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              onValueChange={setThemeAccentColor}
              value={accentColor}
            >
              {themeAccentPresets.map((preset) => (
                <DropdownMenuRadioItem
                  className="h-9 min-w-0 gap-2 px-2"
                  key={preset.id}
                  value={preset.color}
                >
                  <span
                    aria-hidden="true"
                    className="size-4 shrink-0 rounded-full border border-foreground/15"
                    style={{ backgroundColor: preset.color }}
                  />
                  <span className="min-w-0 flex-1 truncate">
                    {t(preset.labelKey)}
                  </span>
                  {accentColor === preset.color ? (
                    <Check
                      aria-hidden="true"
                      className="ml-auto size-3.5 text-primary"
                    />
                  ) : null}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
          <div className="mt-1 flex min-w-0 items-center justify-between gap-3 border-t border-border px-2 pt-2.5">
            <Label
              className="text-xs text-muted-foreground"
              htmlFor="theme-custom-accent"
            >
              {t("theme.palette.custom")}
            </Label>
            <Input
              aria-label={t("theme.palette.custom")}
              className="h-8 w-12 cursor-pointer rounded-md p-1"
              id="theme-custom-accent"
              onChange={(event) => setThemeAccentColor(event.target.value)}
              type="color"
              value={accentColor}
            />
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export function ThemeSync() {
  useTheme()
  return null
}
