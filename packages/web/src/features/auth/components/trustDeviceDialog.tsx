"use client"

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import { useDeviceTrustSettingsQuery } from "@trungpq15/lumora-core-web/features/auth/api/deviceApi"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

type TrustDeviceDialogProps = {
  open: boolean
  busy: boolean
  error?: string
  onTrust: () => void
  onSkip: () => void
}

export function TrustDeviceDialog({
  open,
  busy,
  error,
  onTrust,
  onSkip,
}: TrustDeviceDialogProps) {
  const { t } = useLocale()
  const trust = useDeviceTrustSettingsQuery(undefined, { skip: !open })
  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value && !busy) onSkip()
      }}
    >
      <DialogContent className="sm:max-w-md" showCloseButton={!busy}>
        <DialogHeader>
          <DialogTitle>{t("devices.confirmTitle")}</DialogTitle>
          <DialogDescription>
            {trust.data
              ? fillMessage(t("devices.confirmDescription"), {
                  days: trust.data.idleDays,
                })
              : null}
          </DialogDescription>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          {t("devices.sharedWarning")}
        </p>
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button disabled={busy} onClick={onSkip} variant="outline">
            {t("devices.notNow")}
          </Button>
          <Button disabled={busy} onClick={onTrust}>
            {busy ? t("common.loading") : t("devices.trust")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
