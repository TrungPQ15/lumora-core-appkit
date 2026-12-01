"use client"

import Link from "next/link"
import { Checkbox, Label } from "@trungpq15/lumora-core-web/components/controls"
import { splitAgreement } from "@trungpq15/lumora-core-web/features/legal/model/legalContracts"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** "I agree to the Terms of Use and Privacy Policy" with links that open in a new tab. */
export function LegalConsent({
  id,
  checked,
  onCheckedChange,
}: Readonly<{
  id: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}>) {
  const { t } = useLocale()
  const [before, middle, after] = splitAgreement(t("legal.agreeSentence"))
  return (
    <div className="flex items-start gap-2.5">
      <Checkbox
        checked={checked}
        className="mt-0.5"
        id={id}
        onCheckedChange={(value) => onCheckedChange(value === true)}
      />
      <Label
        className="block text-xs font-normal leading-5 text-muted-foreground"
        htmlFor={id}
      >
        {before}
        <Link
          className="font-medium text-primary hover:underline"
          href="/terms"
          rel="noopener"
          target="_blank"
        >
          {t("legal.terms")}
        </Link>
        {middle}
        <Link
          className="font-medium text-primary hover:underline"
          href="/privacy"
          rel="noopener"
          target="_blank"
        >
          {t("legal.privacy")}
        </Link>
        {after}
      </Label>
    </div>
  )
}
