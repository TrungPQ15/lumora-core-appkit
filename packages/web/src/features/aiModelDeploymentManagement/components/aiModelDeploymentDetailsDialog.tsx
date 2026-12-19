"use client"

import { RefreshCw } from "lucide-react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@trungpq15/lumora-core-web/components/controls"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { formatUsd } from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/model/aiModelDeploymentPricing"
import { aiModelTypeLabelKeys } from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/model/aiModelTypeLabels"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  AiModelType,
  type AiModelDeploymentDetails,
  type JsonValue,
} from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/model/aiModelDeploymentContracts"

type AiModelDeploymentDetailsDialogProps = Readonly<{
  open: boolean
  deployment: AiModelDeploymentDetails | undefined
  isLoading: boolean
  isError: boolean
  error: unknown
  onOpenChange: (open: boolean) => void
}>

function DetailItem({
  label,
  value,
}: Readonly<{ label: string; value: React.ReactNode }>) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
      <dd className="mt-1 break-words text-sm text-foreground">{value}</dd>
    </div>
  )
}

function formatJson(value: JsonValue): string {
  return value === null ? "-" : (JSON.stringify(value, null, 2) ?? "-")
}

export function AiModelDeploymentDetailsDialog({
  open,
  deployment,
  isLoading,
  isError,
  error,
  onOpenChange,
}: AiModelDeploymentDetailsDialogProps) {
  const { locale, t } = useLocale()

  function price(value: number | null): string {
    return value == null ? t("aiModels.unpriced") : formatUsd(value, locale)
  }

  function formatDate(value: string | undefined): string {
    if (!value) return t("aiModels.notAvailable")
    return new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{t("aiModels.detailsTitle")}</DialogTitle>
          <DialogDescription>
            {deployment?.displayName ?? t("aiModels.loading")}
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div
            className="flex min-h-48 items-center justify-center gap-2 text-sm text-muted-foreground"
            role="status"
          >
            <RefreshCw
              aria-hidden="true"
              className="size-4 animate-spin text-primary"
            />
            {t("aiModels.loading")}
          </div>
        ) : null}
        {isError ? (
          <p
            className="border-l-2 border-destructive bg-destructive/10 px-3 py-2 text-sm text-destructive"
            role="alert"
          >
            {getApiErrorMessage(error, t("aiModels.loadFailed"))}
          </p>
        ) : null}

        {!isLoading && !isError && deployment ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="text-lg font-semibold text-foreground">
                  {deployment.displayName}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">
                  {t(aiModelTypeLabelKeys[deployment.type])}
                </Badge>
                <Badge
                  className={
                    deployment.isEnabled
                      ? "border-success/20 bg-success/10 text-success"
                      : "border-destructive/20 bg-destructive/10 text-destructive"
                  }
                  variant="outline"
                >
                  {deployment.isEnabled
                    ? t("aiModels.enabled")
                    : t("aiModels.disabled")}
                </Badge>
                {deployment.type === AiModelType.Chat ? (
                  <Badge variant="secondary">
                    {t("aiModels.agentSelectable")}
                  </Badge>
                ) : null}
                {deployment.type === AiModelType.Embedding ? (
                  <Badge variant="secondary">
                    {t("aiModels.systemInternal")}
                  </Badge>
                ) : null}
              </div>
            </div>

            <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              <DetailItem
                label={t("aiModels.modelName")}
                value={deployment.modelName}
              />
              <DetailItem
                label={t("aiModels.deploymentName")}
                value={deployment.deploymentName}
              />
              <DetailItem
                label={t("aiModels.reasoningEffort")}
                value={
                  deployment.reasoningEffort
                    ? t(`aiModels.reasoning.${deployment.reasoningEffort}`)
                    : t("aiModels.reasoningDefault")
                }
              />
              <DetailItem
                label={t("aiModels.inputPrice")}
                value={price(deployment.inputUsdPerMillionTokens)}
              />
              <DetailItem
                label={t("aiModels.cachedInputPrice")}
                value={price(deployment.cachedInputUsdPerMillionTokens)}
              />
              <DetailItem
                label={t("aiModels.outputPrice")}
                value={price(deployment.outputUsdPerMillionTokens)}
              />
              {/* The prices the model is billed by: voice adds audio and has no cache write (2026-12-19). */}
              {deployment.type === AiModelType.RealtimeAudio ? (
                <>
                  <DetailItem
                    label={t("aiModels.audioInputPrice")}
                    value={price(deployment.audioInputUsdPerMillionTokens)}
                  />
                  <DetailItem
                    label={t("aiModels.cachedAudioInputPrice")}
                    value={price(
                      deployment.cachedAudioInputUsdPerMillionTokens
                    )}
                  />
                  <DetailItem
                    label={t("aiModels.audioOutputPrice")}
                    value={price(deployment.audioOutputUsdPerMillionTokens)}
                  />
                </>
              ) : (
                <DetailItem
                  label={t("aiModels.cacheWritePrice")}
                  value={price(deployment.cacheWriteUsdPerMillionTokens)}
                />
              )}
              <DetailItem
                label={t("aiModels.isDefault")}
                value={
                  deployment.isDefault ? t("aiModels.yes") : t("aiModels.no")
                }
              />
              <DetailItem
                label={t("aiModels.visibleToAdmins")}
                value={
                  deployment.isVisibleToAdmins
                    ? t("aiModels.visible")
                    : t("aiModels.hidden")
                }
              />
              <DetailItem
                label={t("aiModels.createdAt")}
                value={formatDate(deployment.createdAt)}
              />
              <DetailItem
                label={t("aiModels.updatedAt")}
                value={formatDate(deployment.updatedAt)}
              />
            </dl>

            <section>
              <h3 className="text-sm font-semibold text-foreground">
                {t("aiModels.metadata")}
              </h3>
              <pre className="mt-2 max-h-48 overflow-auto rounded-md border border-border bg-muted p-3 text-xs leading-5 text-foreground">
                {formatJson(deployment.metadata)}
              </pre>
            </section>
          </div>
        ) : null}

        <DialogFooter>
          <Button
            onClick={() => onOpenChange(false)}
            type="button"
            variant="outline"
          >
            {t("common.close")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
