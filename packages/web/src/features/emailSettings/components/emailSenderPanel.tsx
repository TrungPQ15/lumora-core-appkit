"use client"

import { useState } from "react"
import { Check, Copy, RefreshCw } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trungpq15/lumora-core-web/components/controls"
import { useCheckEmailDomainsQuery } from "@trungpq15/lumora-core-web/features/emailSettings/api/emailSettingsApi"
import {
  clean,
  EmailSettingsSection,
  useSaveEmailSettings,
} from "@trungpq15/lumora-core-web/features/emailSettings/components/emailSettingsSection"
import {
  EmailDnsRecordStatus,
  emailSettingsLimits,
  isEmailAddress,
  type EmailDnsRecord,
  type EmailSettings,
} from "@trungpq15/lumora-core-web/features/emailSettings/model/emailSettingsContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const noDomain = "__server__"

const dnsStatus: Readonly<
  Record<
    EmailDnsRecordStatus,
    {
      label: MessageKey
      variant: "success" | "warning" | "destructive" | "muted"
    }
  >
> = {
  [EmailDnsRecordStatus.Verified]: {
    label: "emailSettings.dns.verified",
    variant: "success",
  },
  [EmailDnsRecordStatus.Missing]: {
    label: "emailSettings.dns.missing",
    variant: "warning",
  },
  [EmailDnsRecordStatus.Mismatch]: {
    label: "emailSettings.dns.mismatch",
    variant: "destructive",
  },
  [EmailDnsRecordStatus.LookupFailed]: {
    label: "emailSettings.dns.lookupFailed",
    variant: "muted",
  },
  [EmailDnsRecordStatus.NotConfigured]: {
    label: "emailSettings.dns.notConfigured",
    variant: "muted",
  },
}

/** Sender name and address, reply-to, and the DNS records each sender domain needs. */
export function EmailSenderPanel({
  settings,
}: Readonly<{ settings: EmailSettings }>) {
  const { t } = useLocale()
  const { save, saving } = useSaveEmailSettings(settings)
  const [fromName, setFromName] = useState(settings.fromName ?? "")
  const [localPart, setLocalPart] = useState(settings.fromLocalPart ?? "")
  const [domain, setDomain] = useState(settings.fromDomain ?? noDomain)
  const [replyTo, setReplyTo] = useState(settings.replyTo ?? "")
  const hasDomains = settings.senderDomains.length > 0
  const useOwn = domain !== noDomain
  const localValid =
    !useOwn ||
    (/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+$/.test(localPart.trim()) &&
      !localPart.trim().startsWith(".") &&
      !localPart.trim().endsWith("."))
  const replyValid = !replyTo.trim() || isEmailAddress(replyTo.trim())
  const preview = useOwn
    ? `${localPart.trim() || "…"}@${domain}`
    : settings.defaultFrom
  const editable = settings.canManage

  return (
    <div className="space-y-4">
      {!settings.deliveryConfigured ? (
        <Alert>
          <AlertTitle>{t("emailSettings.notConfiguredTitle")}</AlertTitle>
          <AlertDescription>
            {t("emailSettings.notConfiguredBody")}
          </AlertDescription>
        </Alert>
      ) : null}
      <EmailSettingsSection
        description={t("emailSettings.sender.description")}
        id="email-sender"
        title={t("emailSettings.sender.title")}
      >
        <form
          className="grid gap-4 lg:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault()
            if (!localValid || !replyValid) return
            void save({
              fromName: clean(fromName),
              fromLocalPart: useOwn ? clean(localPart) : null,
              fromDomain: useOwn ? domain : null,
              replyTo: clean(replyTo),
            })
          }}
        >
          <div className="space-y-1.5">
            <Label htmlFor="email-from-name">
              {t("emailSettings.sender.fromName")}
            </Label>
            <Input
              disabled={!editable}
              id="email-from-name"
              maxLength={emailSettingsLimits.fromName}
              onChange={(event) => setFromName(event.target.value)}
              placeholder={t("emailSettings.sender.fromNamePlaceholder")}
              value={fromName}
            />
            <p className="text-xs text-muted-foreground">
              {t("emailSettings.sender.fromNameHint")}
            </p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email-reply-to">
              {t("emailSettings.sender.replyTo")}
            </Label>
            <Input
              aria-invalid={!replyValid}
              disabled={!editable}
              id="email-reply-to"
              maxLength={emailSettingsLimits.address}
              onChange={(event) => setReplyTo(event.target.value)}
              placeholder="support@example.com"
              type="email"
              value={replyTo}
            />
            <p
              className={`text-xs ${replyValid ? "text-muted-foreground" : "text-destructive"}`}
            >
              {t(
                replyValid
                  ? "emailSettings.sender.replyToHint"
                  : "emailSettings.invalidEmail"
              )}
            </p>
          </div>
          <div className="space-y-1.5 lg:col-span-2">
            <Label htmlFor="email-from-domain">
              {t("emailSettings.sender.fromAddress")}
            </Label>
            <div className="flex flex-wrap items-center gap-2">
              {useOwn ? (
                <>
                  <Input
                    aria-invalid={!localValid}
                    aria-label={t("emailSettings.sender.localPart")}
                    className="w-48"
                    disabled={!editable}
                    maxLength={emailSettingsLimits.localPart}
                    onChange={(event) => setLocalPart(event.target.value)}
                    placeholder="hello"
                    value={localPart}
                  />
                  <span
                    aria-hidden="true"
                    className="text-sm text-muted-foreground"
                  >
                    @
                  </span>
                </>
              ) : null}
              <Select
                disabled={!editable || !hasDomains}
                onValueChange={(value) => setDomain(String(value))}
                value={domain}
              >
                <SelectTrigger className="w-64" id="email-from-domain">
                  <SelectValue>
                    {useOwn ? domain : t("emailSettings.sender.serverAddress")}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={noDomain}>
                    {t("emailSettings.sender.serverAddress")}
                  </SelectItem>
                  {settings.senderDomains.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <p
              className={`text-xs ${localValid ? "text-muted-foreground" : "text-destructive"}`}
            >
              {localValid
                ? hasDomains
                  ? fillMessage(t("emailSettings.sender.willSendFrom"), {
                      address: preview,
                    })
                  : fillMessage(t("emailSettings.sender.noDomains"), {
                      address: settings.defaultFrom,
                    })
                : t("emailSettings.sender.localPartInvalid")}
            </p>
          </div>
          {editable ? (
            <div className="lg:col-span-2">
              <Button
                disabled={
                  !localValid || !replyValid || (useOwn && !localPart.trim())
                }
                loading={saving}
                size="sm"
                type="submit"
              >
                {t("common.save")}
              </Button>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground lg:col-span-2">
              {t("emailSettings.readOnly")}
            </p>
          )}
        </form>
      </EmailSettingsSection>
      {hasDomains ? <EmailDomainsSection /> : null}
    </div>
  )
}

function EmailDomainsSection() {
  const { locale, t } = useLocale()
  const domains = useCheckEmailDomainsQuery()
  const time = (value: string) =>
    new Intl.DateTimeFormat(locale, { timeStyle: "medium" }).format(
      new Date(value)
    )

  return (
    <EmailSettingsSection
      actions={
        <Button
          loading={domains.isFetching}
          onClick={() => void domains.refetch()}
          size="sm"
          type="button"
          variant="outline"
        >
          <RefreshCw aria-hidden="true" />
          {t("emailSettings.dns.checkNow")}
        </Button>
      }
      description={t("emailSettings.dns.description")}
      id="email-domains"
      title={t("emailSettings.dns.title")}
    >
      {domains.isLoading ? (
        <div aria-busy="true" className="space-y-2" role="status">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>
      ) : null}
      {domains.isError ? (
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(domains.error, t("emailSettings.dns.failed"))}
        </p>
      ) : null}
      <div className="space-y-6">
        {domains.data?.map((domain) => (
          <div key={domain.domain}>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <p className="font-mono text-sm font-medium text-foreground">
                {domain.domain}
              </p>
              <Badge variant={domain.ready ? "success" : "warning"}>
                {t(
                  domain.ready
                    ? "emailSettings.dns.ready"
                    : "emailSettings.dns.notReady"
                )}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {fillMessage(t("emailSettings.dns.checkedAt"), {
                  time: time(domain.checkedAt),
                })}
              </span>
            </div>
            <div className="overflow-x-auto rounded-md border border-border">
              <Table className="sm:min-w-[760px]">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-24 pl-3">
                      {t("emailSettings.dns.record")}
                    </TableHead>
                    <TableHead>{t("emailSettings.dns.host")}</TableHead>
                    <TableHead>{t("emailSettings.dns.value")}</TableHead>
                    <TableHead className="w-36 pr-3">
                      {t("emailSettings.dns.status")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {domain.records.map((record) => (
                    <DnsRecordRow key={record.kind} record={record} />
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        ))}
      </div>
    </EmailSettingsSection>
  )
}

function DnsRecordRow({ record }: Readonly<{ record: EmailDnsRecord }>) {
  const { t } = useLocale()
  const status = dnsStatus[record.status]
  const showFound =
    record.status === EmailDnsRecordStatus.Mismatch && record.found.length > 0
  return (
    <TableRow>
      <TableCell className="pl-3 align-top">
        <span className="font-medium">{record.kind}</span>
        <span className="block text-xs text-muted-foreground">
          {record.type}
        </span>
      </TableCell>
      <TableCell className="whitespace-normal align-top">
        <CopyValue
          label={`${record.kind} ${t("emailSettings.dns.host")}`}
          value={record.host}
        />
      </TableCell>
      <TableCell className="whitespace-normal align-top">
        <CopyValue
          label={`${record.kind} ${t("emailSettings.dns.value")}`}
          value={record.value}
        />
        {showFound ? (
          <p className="mt-1 text-xs text-destructive">
            {fillMessage(t("emailSettings.dns.foundInstead"), {
              value: record.found.join(" · "),
            })}
          </p>
        ) : null}
      </TableCell>
      <TableCell className="pr-3 align-top">
        <Badge variant={status.variant}>{t(status.label)}</Badge>
      </TableCell>
    </TableRow>
  )
}

function CopyValue({
  label,
  value,
}: Readonly<{ label: string; value: string }>) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex items-start gap-1">
      <code className="min-w-0 flex-1 break-all rounded bg-muted/60 px-1.5 py-1 font-mono text-xs text-foreground">
        {value}
      </code>
      <Button
        aria-label={`${t("emailSettings.dns.copy")}: ${label}`}
        className="shrink-0"
        onClick={() => {
          void navigator.clipboard?.writeText(value).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          })
        }}
        size="icon-xs"
        type="button"
        variant="ghost"
      >
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </Button>
    </div>
  )
}
