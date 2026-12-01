"use client"

import { useId, useState, type SubmitEvent } from "react"
import { Copy, KeyRound, Trash2 } from "lucide-react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useAddOutboundHostMutation,
  useCreateWebhookMutation,
  useDeleteConnectorMutation,
  useDeleteWebhookMutation,
  useGetOntologyIntegrationsQuery,
  useRemoveOutboundHostMutation,
  useRotateWebhookSecretMutation,
  useSaveConnectorMutation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

/**
 * The tenant's outbound integrations (Phase 8): the hosts Lumora may call, webhooks automations call by name, and REST
 * connectors External object types read from. Credentials are configuration keys, never values; a webhook's signing
 * secret is shown once, when it is created.
 */
export function OntologyIntegrationsDialog({
  open,
  onOpenChange,
  canEdit,
}: Readonly<{
  open: boolean
  onOpenChange: (open: boolean) => void
  canEdit: boolean
}>) {
  const { t } = useLocale()
  const query = useGetOntologyIntegrationsQuery(undefined, { skip: !open })
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{t("ontology.integrations.title")}</DialogTitle>
          <DialogDescription>
            {t("ontology.integrations.description")}
          </DialogDescription>
        </DialogHeader>
        {query.isError ? (
          <p className="text-sm text-destructive" role="alert">
            {getApiErrorMessage(query.error, t("ontology.loadFailed"))}
          </p>
        ) : null}
        {query.data ? (
          <div className="space-y-6">
            <Hosts canEdit={canEdit} hosts={query.data.hosts} />
            <Webhooks canEdit={canEdit} webhooks={query.data.webhooks} />
            <Connectors canEdit={canEdit} connectors={query.data.connectors} />
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

type Item = Readonly<{ id: string }>

function Section({
  title,
  hint,
  children,
}: Readonly<{ title: string; hint: string; children: React.ReactNode }>) {
  return (
    <section className="space-y-2">
      <div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      {children}
    </section>
  )
}

function RemoveButton({
  label,
  onRemove,
  disabled,
}: Readonly<{ label: string; onRemove: () => void; disabled?: boolean }>) {
  return (
    <Button
      aria-label={label}
      disabled={disabled}
      onClick={onRemove}
      size="icon-sm"
      type="button"
      variant="ghost"
    >
      <Trash2 aria-hidden="true" />
    </Button>
  )
}

function Hosts({
  hosts,
  canEdit,
}: Readonly<{
  hosts: ReadonlyArray<Item & { host: string }>
  canEdit: boolean
}>) {
  const { t } = useLocale()
  const id = useId()
  const [host, setHost] = useState("")
  const [error, setError] = useState("")
  const [add, adding] = useAddOutboundHostMutation()
  const [remove] = useRemoveOutboundHostMutation()
  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    try {
      await add({ host }).unwrap()
      setHost("")
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("ontology.integrations.failed")))
    }
  }
  return (
    <Section
      hint={t("ontology.integrations.hostsHint")}
      title={t("ontology.integrations.hosts")}
    >
      {hosts.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          {t("ontology.integrations.noHosts")}
        </p>
      ) : (
        <ul className="divide-y rounded-md border">
          {hosts.map((item) => (
            <li
              className="flex items-center justify-between px-3 py-1.5"
              key={item.id}
            >
              <code className="font-mono text-xs">{item.host}</code>
              {canEdit ? (
                <RemoveButton
                  label={fillMessage(t("ontology.integrations.remove"), {
                    name: item.host,
                  })}
                  onRemove={() => void remove(item.id)}
                />
              ) : null}
            </li>
          ))}
        </ul>
      )}
      {canEdit ? (
        <form className="flex flex-wrap items-end gap-2" onSubmit={submit}>
          <div className="flex min-w-56 flex-1 flex-col gap-1.5">
            <Label htmlFor={`${id}-host`}>
              {t("ontology.integrations.host")}
            </Label>
            <Input
              id={`${id}-host`}
              onChange={(event) => setHost(event.target.value)}
              placeholder="api.example.com"
              value={host}
            />
          </div>
          <Button disabled={adding.isLoading || !host.trim()} type="submit">
            {t("ontology.integrations.addHost")}
          </Button>
        </form>
      ) : null}
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </Section>
  )
}

function Webhooks({
  webhooks,
  canEdit,
}: Readonly<{
  webhooks: ReadonlyArray<
    Item & { name: string; url: string; description: string | null }
  >
  canEdit: boolean
}>) {
  const { t } = useLocale()
  const id = useId()
  const [form, setForm] = useState({ name: "", url: "", description: "" })
  const [secret, setSecret] = useState<{ name: string; value: string } | null>(
    null
  )
  const [error, setError] = useState("")
  const [create, creating] = useCreateWebhookMutation()
  const [remove] = useDeleteWebhookMutation()
  const [rotate] = useRotateWebhookSecretMutation()
  async function rotateSecret(id: string) {
    setError("")
    try {
      const rotated = await rotate(id).unwrap()
      setSecret({ name: rotated.webhook.name, value: rotated.signingSecret })
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("ontology.integrations.failed")))
    }
  }
  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    try {
      const created = await create({
        name: form.name.trim(),
        url: form.url.trim(),
        description: form.description.trim() || null,
      }).unwrap()
      setSecret({ name: created.webhook.name, value: created.signingSecret })
      setForm({ name: "", url: "", description: "" })
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("ontology.integrations.failed")))
    }
  }
  return (
    <Section
      hint={t("ontology.integrations.webhooksHint")}
      title={t("ontology.integrations.webhooks")}
    >
      {webhooks.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          {t("ontology.integrations.noWebhooks")}
        </p>
      ) : (
        <ul className="divide-y rounded-md border">
          {webhooks.map((item) => (
            <li
              className="flex items-center justify-between gap-2 px-3 py-1.5"
              key={item.id}
            >
              <span className="min-w-0">
                <code className="font-mono text-xs text-foreground">
                  {item.name}
                </code>
                <span className="block truncate text-xs text-muted-foreground">
                  {item.url}
                </span>
              </span>
              {canEdit ? (
                <span className="flex items-center gap-1">
                  <Button
                    aria-label={fillMessage(t("ontology.integrations.rotate"), {
                      name: item.name,
                    })}
                    onClick={() => void rotateSecret(item.id)}
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  >
                    <KeyRound aria-hidden="true" />
                  </Button>
                  <RemoveButton
                    label={fillMessage(t("ontology.integrations.remove"), {
                      name: item.name,
                    })}
                    onRemove={() => void remove(item.id)}
                  />
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      )}
      {secret ? (
        <div
          className="space-y-1 rounded-md border border-warning bg-warning/10 p-3"
          role="status"
        >
          <p className="text-xs text-foreground">
            {fillMessage(t("ontology.integrations.secretOnce"), {
              name: secret.name,
            })}
          </p>
          <div className="flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate font-mono text-xs">
              {secret.value}
            </code>
            <Button
              aria-label={t("ontology.integrations.copySecret")}
              onClick={() => void navigator.clipboard.writeText(secret.value)}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <Copy aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : null}
      {canEdit ? (
        <form
          className="grid gap-2 sm:grid-cols-[1fr_2fr_auto] sm:items-end"
          onSubmit={submit}
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={`${id}-name`}>
              {t("ontology.integrations.name")}
            </Label>
            <Input
              id={`${id}-name`}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="erpOrders"
              value={form.name}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={`${id}-url`}>
              {t("ontology.integrations.url")}
            </Label>
            <Input
              id={`${id}-url`}
              onChange={(event) =>
                setForm({ ...form, url: event.target.value })
              }
              placeholder="https://api.example.com/hooks/lumora"
              value={form.url}
            />
          </div>
          <Button
            disabled={
              creating.isLoading || !form.name.trim() || !form.url.trim()
            }
            type="submit"
          >
            {t("ontology.integrations.addWebhook")}
          </Button>
        </form>
      ) : null}
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </Section>
  )
}

function Connectors({
  connectors,
  canEdit,
}: Readonly<{
  connectors: ReadonlyArray<
    Item & {
      name: string
      baseUrl: string
      credentialReference: string | null
      credentialConfigured: boolean
    }
  >
  canEdit: boolean
}>) {
  const { t } = useLocale()
  const id = useId()
  const [form, setForm] = useState({
    name: "",
    baseUrl: "",
    credentialHeader: "",
    credentialReference: "",
  })
  const [error, setError] = useState("")
  const [save, saving] = useSaveConnectorMutation()
  const [remove] = useDeleteConnectorMutation()
  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    try {
      await save({
        body: {
          name: form.name.trim(),
          baseUrl: form.baseUrl.trim(),
          credentialHeader: form.credentialHeader.trim() || null,
          credentialReference: form.credentialReference.trim() || null,
        },
      }).unwrap()
      setForm({
        name: "",
        baseUrl: "",
        credentialHeader: "",
        credentialReference: "",
      })
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("ontology.integrations.failed")))
    }
  }
  return (
    <Section
      hint={t("ontology.integrations.connectorsHint")}
      title={t("ontology.integrations.connectors")}
    >
      {connectors.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          {t("ontology.integrations.noConnectors")}
        </p>
      ) : (
        <ul className="divide-y rounded-md border">
          {connectors.map((item) => (
            <li
              className="flex items-center justify-between gap-2 px-3 py-1.5"
              key={item.id}
            >
              <span className="min-w-0">
                <code className="font-mono text-xs text-foreground">
                  {item.name}
                </code>
                <span className="block truncate text-xs text-muted-foreground">
                  {item.baseUrl}
                </span>
              </span>
              <span className="flex items-center gap-1">
                {item.credentialReference ? (
                  <Badge
                    variant={
                      item.credentialConfigured ? "secondary" : "destructive"
                    }
                  >
                    {t(
                      item.credentialConfigured
                        ? "ontology.integrations.credentialSet"
                        : "ontology.integrations.credentialMissing"
                    )}
                  </Badge>
                ) : null}
                {canEdit ? (
                  <RemoveButton
                    label={fillMessage(t("ontology.integrations.remove"), {
                      name: item.name,
                    })}
                    onRemove={() => void remove(item.id)}
                  />
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      )}
      {canEdit ? (
        <form className="grid gap-2 sm:grid-cols-2" onSubmit={submit}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={`${id}-name`}>
              {t("ontology.integrations.name")}
            </Label>
            <Input
              id={`${id}-name`}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="erp"
              value={form.name}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={`${id}-url`}>
              {t("ontology.integrations.baseUrl")}
            </Label>
            <Input
              id={`${id}-url`}
              onChange={(event) =>
                setForm({ ...form, baseUrl: event.target.value })
              }
              placeholder="https://erp.example.com/api"
              value={form.baseUrl}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={`${id}-header`}>
              {t("ontology.integrations.credentialHeader")}
            </Label>
            <Input
              id={`${id}-header`}
              onChange={(event) =>
                setForm({ ...form, credentialHeader: event.target.value })
              }
              placeholder="Authorization"
              value={form.credentialHeader}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={`${id}-reference`}>
              {t("ontology.integrations.credentialReference")}
            </Label>
            <Input
              id={`${id}-reference`}
              onChange={(event) =>
                setForm({ ...form, credentialReference: event.target.value })
              }
              placeholder="Connectors:Erp:ApiKey"
              value={form.credentialReference}
            />
          </div>
          <p className="text-xs text-muted-foreground sm:col-span-2">
            {t("ontology.integrations.oauthHint")}
          </p>
          <div className="sm:col-span-2">
            <Button
              disabled={
                saving.isLoading || !form.name.trim() || !form.baseUrl.trim()
              }
              size="sm"
              type="submit"
            >
              {t("ontology.integrations.addConnector")}
            </Button>
          </div>
        </form>
      ) : null}
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </Section>
  )
}
