"use client"

import { useState } from "react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Input,
  Label,
  Switch,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  clean,
  EmailSettingsSection,
  useSaveEmailSettings,
} from "@trungpq15/lumora-core-web/features/emailSettings/components/emailSettingsSection"
import {
  accentTextColor,
  defaultAccentColor,
  emailSettingsLimits,
  isAccentColor,
  isEmailAddress,
  type EmailSettings,
} from "@trungpq15/lumora-core-web/features/emailSettings/model/emailSettingsContracts"
import { apiAssetUrl } from "@trungpq15/lumora-core-web/shared/api/apiAssetUrl"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

/** Logo, accent colour, support address and footer shown in the layout around every email. */
export function EmailBrandingPanel({
  settings,
}: Readonly<{ settings: EmailSettings }>) {
  const { t } = useLocale()
  const { save, saving } = useSaveEmailSettings(settings)
  const [showLogo, setShowLogo] = useState(settings.showLogo)
  const [accent, setAccent] = useState(settings.accentColor)
  const [support, setSupport] = useState(settings.supportEmail ?? "")
  const [footer, setFooter] = useState(settings.footerText ?? "")
  const accentValid = isAccentColor(accent)
  const supportValid = !support.trim() || isEmailAddress(support.trim())
  const editable = settings.canManage
  const swatch = accentValid ? accent : defaultAccentColor
  const swatchText = accentTextColor(swatch)

  return (
    <EmailSettingsSection
      description={t("emailSettings.branding.description")}
      id="email-branding"
      title={t("emailSettings.branding.title")}
    >
      <form
        className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]"
        onSubmit={(event) => {
          event.preventDefault()
          if (!accentValid || !supportValid) return
          void save({
            showLogo,
            accentColor: accent.toLowerCase(),
            supportEmail: clean(support),
            footerText: clean(footer),
          })
        }}
      >
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4 rounded-md border border-border p-3">
            <div>
              <Label htmlFor="email-show-logo">
                {t("emailSettings.branding.showLogo")}
              </Label>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {t(
                  settings.logoUrl
                    ? "emailSettings.branding.showLogoHint"
                    : "emailSettings.branding.noLogo"
                )}
              </p>
            </div>
            <Switch
              checked={showLogo}
              disabled={!editable}
              id="email-show-logo"
              onCheckedChange={setShowLogo}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email-accent">
              {t("emailSettings.branding.accent")}
            </Label>
            <div className="flex items-center gap-2">
              <Input
                aria-label={t("emailSettings.branding.accentPicker")}
                className="h-9 w-12 cursor-pointer p-1"
                disabled={!editable}
                onChange={(event) => setAccent(event.target.value)}
                type="color"
                value={swatch}
              />
              <Input
                aria-invalid={!accentValid}
                className="w-32 font-mono"
                disabled={!editable}
                id="email-accent"
                maxLength={7}
                onChange={(event) => setAccent(event.target.value)}
                value={accent}
              />
              <Button
                disabled={!editable || accent === defaultAccentColor}
                onClick={() => setAccent(defaultAccentColor)}
                size="sm"
                type="button"
                variant="ghost"
              >
                {t("emailSettings.branding.resetAccent")}
              </Button>
            </div>
            <p
              className={`text-xs ${accentValid ? "text-muted-foreground" : "text-destructive"}`}
            >
              {t(
                accentValid
                  ? "emailSettings.branding.accentHint"
                  : "emailSettings.branding.accentInvalid"
              )}
            </p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email-support">
              {t("emailSettings.branding.support")}
            </Label>
            <Input
              aria-invalid={!supportValid}
              disabled={!editable}
              id="email-support"
              maxLength={emailSettingsLimits.address}
              onChange={(event) => setSupport(event.target.value)}
              placeholder="support@example.com"
              type="email"
              value={support}
            />
            <p
              className={`text-xs ${supportValid ? "text-muted-foreground" : "text-destructive"}`}
            >
              {t(
                supportValid
                  ? "emailSettings.branding.supportHint"
                  : "emailSettings.invalidEmail"
              )}
            </p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email-footer">
              {t("emailSettings.branding.footer")}
            </Label>
            <Textarea
              className="min-h-20"
              disabled={!editable}
              id="email-footer"
              maxLength={emailSettingsLimits.footer}
              onChange={(event) => setFooter(event.target.value)}
              placeholder={t("emailSettings.branding.footerPlaceholder")}
              value={footer}
            />
            <p className="text-xs text-muted-foreground">
              {fillMessage(t("emailSettings.charactersLeft"), {
                count: emailSettingsLimits.footer - footer.length,
              })}
            </p>
          </div>
          {editable ? (
            <Button
              disabled={!accentValid || !supportValid}
              loading={saving}
              size="sm"
              type="submit"
            >
              {t("common.save")}
            </Button>
          ) : (
            <p className="text-xs text-muted-foreground">
              {t("emailSettings.readOnly")}
            </p>
          )}
        </div>
        <div
          aria-label={t("emailSettings.branding.sample")}
          className="rounded-lg border border-border bg-muted/40 p-4"
          role="figure"
        >
          <p className="mb-3 text-xs font-medium text-muted-foreground">
            {t("emailSettings.branding.sample")}
          </p>
          <div className="overflow-hidden rounded-md border border-border bg-white text-[#18181b]">
            <div
              className="flex items-center gap-2 px-4 py-3"
              style={{ backgroundColor: swatch, color: swatchText }}
            >
              {showLogo && settings.logoUrl ? (
                <span className="inline-flex rounded-md bg-white px-2 py-1">
                  {/* eslint-disable-next-line @next/next/no-img-element -- the workspace logo comes from the API, not the Next image optimiser */}
                  <img
                    alt=""
                    className="h-5 w-auto max-w-[120px] object-contain"
                    src={apiAssetUrl(settings.logoUrl) ?? undefined}
                  />
                </span>
              ) : (
                <>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-6 items-center justify-center rounded-md text-xs font-extrabold"
                    style={{ backgroundColor: swatchText, color: swatch }}
                  >
                    {t("emailSettings.branding.workspaceName").charAt(0)}
                  </span>
                  <span className="text-sm font-bold">
                    {t("emailSettings.branding.workspaceName")}
                  </span>
                </>
              )}
            </div>
            <div className="p-4">
              <p className="mb-3 text-sm font-semibold">
                {t("emailSettings.branding.sampleHeading")}
              </p>
              <span
                className="inline-block rounded-md px-3 py-1.5 text-xs font-semibold"
                style={{ backgroundColor: swatch, color: swatchText }}
              >
                {t("emailSettings.branding.sampleButton")}
              </span>
            </div>
          </div>
          <div className="mt-3 space-y-1 text-center text-[11px] leading-4 text-muted-foreground">
            {footer.trim() ? (
              <p className="whitespace-pre-line">{footer.trim()}</p>
            ) : null}
            {support.trim() && supportValid ? <p>{support.trim()}</p> : null}
          </div>
        </div>
      </form>
    </EmailSettingsSection>
  )
}

/** How long the log is kept, the sending limit, test mode and the translation rule. */
export function EmailRulesPanel({
  settings,
}: Readonly<{ settings: EmailSettings }>) {
  const { t } = useLocale()
  const { save, saving } = useSaveEmailSettings(settings)
  const [retention, setRetention] = useState(String(settings.retentionDays))
  const [perMinute, setPerMinute] = useState(String(settings.maxPerMinute))
  const [testMode, setTestMode] = useState(settings.testMode)
  const [testRecipient, setTestRecipient] = useState(
    settings.testRecipient ?? ""
  )
  const [blockUntranslated, setBlockUntranslated] = useState(
    settings.blockUntranslated
  )
  const retentionDays = Number(retention)
  const maxPerMinute = Number(perMinute)
  const retentionValid =
    Number.isInteger(retentionDays) &&
    retentionDays >= emailSettingsLimits.minRetentionDays &&
    retentionDays <= emailSettingsLimits.maxRetentionDays
  const perMinuteValid =
    Number.isInteger(maxPerMinute) &&
    maxPerMinute >= 1 &&
    maxPerMinute <= emailSettingsLimits.maxPerMinute
  const testValid = testRecipient.trim()
    ? isEmailAddress(testRecipient.trim())
    : !testMode
  const valid = retentionValid && perMinuteValid && testValid
  const editable = settings.canManage

  return (
    <div className="space-y-4">
      {settings.testMode ? (
        <Alert className="border-warning/40 bg-warning/10">
          <AlertTitle>{t("emailSettings.rules.testModeOnTitle")}</AlertTitle>
          <AlertDescription>
            {fillMessage(t("emailSettings.rules.testModeOnBody"), {
              address: settings.testRecipient ?? "",
            })}
          </AlertDescription>
        </Alert>
      ) : null}
      <EmailSettingsSection
        description={t("emailSettings.rules.description")}
        id="email-rules"
        title={t("emailSettings.rules.title")}
      >
        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault()
            if (!valid) return
            void save({
              retentionDays,
              maxPerMinute,
              testMode,
              testRecipient: clean(testRecipient),
              blockUntranslated,
            })
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="email-retention">
                {t("emailSettings.rules.retention")}
              </Label>
              <Input
                aria-invalid={!retentionValid}
                className="w-32"
                disabled={!editable}
                id="email-retention"
                inputMode="numeric"
                max={emailSettingsLimits.maxRetentionDays}
                min={emailSettingsLimits.minRetentionDays}
                onChange={(event) => setRetention(event.target.value)}
                type="number"
                value={retention}
              />
              <p
                className={`text-xs ${retentionValid ? "text-muted-foreground" : "text-destructive"}`}
              >
                {t(
                  retentionValid
                    ? "emailSettings.rules.retentionHint"
                    : "emailSettings.rules.retentionInvalid"
                )}
              </p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email-per-minute">
                {t("emailSettings.rules.perMinute")}
              </Label>
              <Input
                aria-invalid={!perMinuteValid}
                className="w-32"
                disabled={!editable}
                id="email-per-minute"
                inputMode="numeric"
                max={emailSettingsLimits.maxPerMinute}
                min={1}
                onChange={(event) => setPerMinute(event.target.value)}
                type="number"
                value={perMinute}
              />
              <p
                className={`text-xs ${perMinuteValid ? "text-muted-foreground" : "text-destructive"}`}
              >
                {t(
                  perMinuteValid
                    ? "emailSettings.rules.perMinuteHint"
                    : "emailSettings.rules.perMinuteInvalid"
                )}
              </p>
            </div>
          </div>
          <div className="space-y-3 rounded-md border border-border p-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Label htmlFor="email-test-mode">
                  {t("emailSettings.rules.testMode")}
                </Label>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t("emailSettings.rules.testModeHint")}
                </p>
              </div>
              <Switch
                checked={testMode}
                disabled={!editable}
                id="email-test-mode"
                onCheckedChange={setTestMode}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email-test-recipient">
                {t("emailSettings.rules.testRecipient")}
              </Label>
              <Input
                aria-invalid={!testValid}
                className="max-w-sm"
                disabled={!editable}
                id="email-test-recipient"
                maxLength={emailSettingsLimits.address}
                onChange={(event) => setTestRecipient(event.target.value)}
                placeholder="qa@example.com"
                type="email"
                value={testRecipient}
              />
              {!testValid ? (
                <p className="text-xs text-destructive">
                  {t(
                    testRecipient.trim()
                      ? "emailSettings.invalidEmail"
                      : "emailSettings.rules.testRecipientRequired"
                  )}
                </p>
              ) : null}
            </div>
          </div>
          <div className="flex items-start justify-between gap-4 rounded-md border border-border p-3">
            <div>
              <Label htmlFor="email-block-untranslated">
                {t("emailSettings.rules.blockUntranslated")}
              </Label>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {t("emailSettings.rules.blockUntranslatedHint")}
              </p>
            </div>
            <Switch
              checked={blockUntranslated}
              disabled={!editable}
              id="email-block-untranslated"
              onCheckedChange={setBlockUntranslated}
            />
          </div>
          {editable ? (
            <Button disabled={!valid} loading={saving} size="sm" type="submit">
              {t("common.save")}
            </Button>
          ) : (
            <p className="text-xs text-muted-foreground">
              {t("emailSettings.readOnly")}
            </p>
          )}
        </form>
      </EmailSettingsSection>
    </div>
  )
}
