"use client"

import { useState } from "react"
import { ExternalLink } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import { useSignOut } from "@trungpq15/lumora-core-web/features/auth"
import {
  useAcceptLegalDocumentsMutation,
  usePendingLegalDocumentsQuery,
} from "@trungpq15/lumora-core-web/features/legal/api/legalApi"
import { LegalConsent } from "@trungpq15/lumora-core-web/features/legal/components/legalConsent"
import { legalSlugs } from "@trungpq15/lumora-core-web/features/legal/model/legalContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/**
 * Asks a signed-in user to accept the Terms of Use and Privacy Policy when they never did (accounts made before the
 * agreement, or from the mobile app) or when a new version asks for it. The only other way out is signing out.
 */
export function LegalAcceptanceGate() {
  const { locale, t } = useLocale()
  const pending = usePendingLegalDocumentsQuery(locale)
  const [accept, acceptState] = useAcceptLegalDocumentsMutation()
  const { signOut, isSigningOut } = useSignOut()
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState("")
  const documents = pending.currentData ?? []
  const updated = documents.some(
    (document) => document.version > 0 && document.note
  )

  async function submit() {
    try {
      await accept(documents.map((document) => document.kind)).unwrap()
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("legal.acceptFailed")))
    }
  }

  if (documents.length === 0) return null
  return (
    <Dialog open>
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>
            {t(updated ? "legal.gateUpdatedTitle" : "legal.gateTitle")}
          </DialogTitle>
          <DialogDescription>
            {t(
              updated ? "legal.gateUpdatedDescription" : "legal.gateDescription"
            )}
          </DialogDescription>
        </DialogHeader>
        <ul className="space-y-2">
          {documents.map((document) => (
            <li
              className="rounded-md border border-border p-3"
              key={document.kind}
            >
              <a
                className="flex items-center justify-between gap-2 text-sm font-medium text-primary hover:underline"
                href={`/${legalSlugs[document.kind]}`}
                rel="noopener"
                target="_blank"
              >
                {document.title}
                <ExternalLink
                  aria-hidden="true"
                  className="size-3.5 shrink-0"
                />
              </a>
              {document.note ? (
                <p className="mt-1 text-xs text-muted-foreground">
                  {document.note}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <LegalConsent
          checked={agreed}
          id="legal-gate-agree"
          onCheckedChange={setAgreed}
        />
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={isSigningOut}
            onClick={() => void signOut()}
            type="button"
            variant="outline"
          >
            {t("legal.signOutInstead")}
          </Button>
          <Button
            disabled={!agreed}
            loading={acceptState.isLoading}
            onClick={() => void submit()}
            type="button"
          >
            {t("legal.accept")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
