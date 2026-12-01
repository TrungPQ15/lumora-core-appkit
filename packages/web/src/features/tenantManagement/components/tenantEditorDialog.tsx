"use client"

import { useState, type SubmitEvent } from "react"
import { RefreshCw } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  ChipInput,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useCreateTenantMutation,
  useUpdateTenantMutation,
} from "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi"
import {
  createTenantWithHostsRequestSchema,
  isValidTenantHost,
  normalizeTenantHost,
  TenantAccessMode,
  tenantEmailLanguages,
  updateTenantRequestSchema,
  type TenantEmailLanguage,
  type TenantManagementResponse,
} from "@trungpq15/lumora-core-web/features/tenantManagement/model/tenantContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type TenantEditorDialogProps = Readonly<{
  open: boolean
  tenant?: TenantManagementResponse
  onOpenChange: (open: boolean) => void
  onSaved: (tenant: TenantManagementResponse) => void
}>

type TenantFormValues = {
  name: string
  slug: string
  displayName: string
  description: string
  accessMode: TenantAccessMode
  isActive: boolean
  primaryColor: string
  preferredLanguage: TenantEmailLanguage | null
  hostNames: string[]
}

function isEmailLanguage(value: unknown): value is TenantEmailLanguage {
  return (
    typeof value === "string" &&
    (tenantEmailLanguages as readonly string[]).includes(value)
  )
}

function getInitialValues(tenant?: TenantManagementResponse): TenantFormValues {
  return {
    name: tenant?.name ?? "",
    slug: tenant?.slug ?? "",
    displayName: tenant?.displayName ?? "",
    description: tenant?.description ?? "",
    accessMode: tenant?.accessMode ?? TenantAccessMode.Public,
    isActive: tenant?.isActive ?? true,
    primaryColor: tenant?.primaryColor ?? "",
    preferredLanguage: isEmailLanguage(tenant?.preferredLanguage)
      ? tenant.preferredLanguage
      : null,
    hostNames: [],
  }
}

function isTenantAccessMode(value: string | null): value is TenantAccessMode {
  return (
    value !== null &&
    Object.values(TenantAccessMode).some((mode) => mode === value)
  )
}

export function TenantEditorDialog({
  open,
  tenant,
  onOpenChange,
  onSaved,
}: TenantEditorDialogProps) {
  const { t } = useLocale()
  const [form, setForm] = useState<TenantFormValues>(() =>
    getInitialValues(tenant)
  )
  const [notice, setNotice] = useState("")
  const [createTenant, createState] = useCreateTenantMutation()
  const [updateTenant, updateState] = useUpdateTenantMutation()
  const isSaving = createState.isLoading || updateState.isLoading

  function updateField<Key extends keyof TenantFormValues>(
    key: Key,
    value: TenantFormValues[Key]
  ) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function saveTenant(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice("")

    const sharedPayload = {
      name: form.name,
      slug: form.slug,
      displayName: form.displayName.trim() || null,
      description: form.description.trim() || null,
      accessMode: form.accessMode,
      primaryColor: form.primaryColor.trim() || null,
      preferredLanguage: form.preferredLanguage,
    }

    if (tenant) {
      const parsed = updateTenantRequestSchema.safeParse({
        ...sharedPayload,
        isActive: form.isActive,
      })
      if (!parsed.success) {
        setNotice(t("tenants.validationFailed"))
        return
      }

      try {
        const updated = await updateTenant({
          tenantId: tenant.id,
          body: parsed.data,
        }).unwrap()
        onSaved(updated)
      } catch (error: unknown) {
        setNotice(getApiErrorMessage(error, t("tenants.saveFailed")))
      }
      return
    }

    if (form.hostNames.some((host) => !isValidTenantHost(host))) {
      setNotice(t("tenants.hostNamesInvalid"))
      return
    }
    const parsed = createTenantWithHostsRequestSchema.safeParse({
      ...sharedPayload,
      hostNames: form.hostNames,
    })
    if (!parsed.success) {
      setNotice(t("tenants.validationFailed"))
      return
    }

    try {
      const created = await createTenant(parsed.data).unwrap()
      onSaved(created)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("tenants.saveFailed")))
    }
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="max-h-[92svh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {tenant ? t("tenants.edit") : t("tenants.create")}
          </DialogTitle>
          <DialogDescription>
            {tenant ? t("tenants.subtitle") : t("tenants.createDescription")}
          </DialogDescription>
        </DialogHeader>

        {notice ? (
          <p
            className="border-l-2 border-destructive bg-destructive/10 px-3 py-2 text-sm text-destructive"
            role="alert"
          >
            {notice}
          </p>
        ) : null}

        <form className="space-y-5" onSubmit={saveTenant}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="tenant-name">{t("tenants.name")}</Label>
              <Input
                autoComplete="organization"
                id="tenant-name"
                maxLength={200}
                onChange={(event) => updateField("name", event.target.value)}
                required
                value={form.name}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tenant-slug">{t("tenants.slug")}</Label>
              <Input
                autoComplete="off"
                id="tenant-slug"
                maxLength={100}
                onChange={(event) => updateField("slug", event.target.value)}
                required
                value={form.slug}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tenant-display-name">
                {t("tenants.displayName")}
              </Label>
              <Input
                id="tenant-display-name"
                maxLength={200}
                onChange={(event) =>
                  updateField("displayName", event.target.value)
                }
                value={form.displayName}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tenant-primary-color">
                {t("tenants.primaryColor")}
              </Label>
              <Input
                id="tenant-primary-color"
                maxLength={7}
                onChange={(event) =>
                  updateField("primaryColor", event.target.value)
                }
                placeholder="#35695F"
                value={form.primaryColor}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tenant-description">
              {t("tenants.description")}
            </Label>
            <Textarea
              id="tenant-description"
              maxLength={2000}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              rows={3}
              value={form.description}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tenant-access-mode">
              {t("tenants.accessMode")}
            </Label>
            <Select
              onValueChange={(value) => {
                if (isTenantAccessMode(value)) updateField("accessMode", value)
              }}
              value={form.accessMode}
            >
              <SelectTrigger id="tenant-access-mode">
                <SelectValue>
                  {form.accessMode === TenantAccessMode.Public
                    ? t("common.public")
                    : t("common.private")}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={TenantAccessMode.Public}>
                  {t("common.public")}
                </SelectItem>
                <SelectItem value={TenantAccessMode.Private}>
                  {t("common.private")}
                </SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs leading-5 text-muted-foreground">
              {form.accessMode === TenantAccessMode.Public
                ? t("tenants.accessPublicHelp")
                : t("tenants.accessPrivateHelp")}
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tenant-language">
              {t("tenants.emailLanguage")}
            </Label>
            <Select
              onValueChange={(value) =>
                updateField(
                  "preferredLanguage",
                  isEmailLanguage(value) ? value : null
                )
              }
              value={form.preferredLanguage ?? "en"}
            >
              <SelectTrigger id="tenant-language">
                <SelectValue>
                  {t(`tenants.language.${form.preferredLanguage ?? "en"}`)}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {tenantEmailLanguages.map((language) => (
                  <SelectItem key={language} value={language}>
                    {t(`tenants.language.${language}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs leading-5 text-muted-foreground">
              {t("tenants.emailLanguageHelp")}
            </p>
          </div>

          {tenant ? null : (
            <div className="space-y-1.5">
              <ChipInput
                invalidItems={form.hostNames.filter(
                  (host) => !isValidTenantHost(host)
                )}
                label={t("tenants.hostNames")}
                maxItems={10}
                normalizeItem={normalizeTenantHost}
                onChange={(value) => updateField("hostNames", value)}
                placeholder="localhost, staging.example.com"
                value={form.hostNames}
              />
              <p className="text-xs leading-5 text-muted-foreground">
                {t("tenants.hostNamesHelp")}
              </p>
            </div>
          )}

          <DialogFooter>
            <Button
              disabled={isSaving}
              onClick={() => onOpenChange(false)}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button disabled={isSaving} type="submit">
              {isSaving ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {tenant ? t("common.save") : t("tenants.create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
