"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import {
  ArrowLeft,
  Ban,
  CalendarClock,
  ExternalLink,
  FileText,
  Megaphone,
  Monitor,
  Plus,
  RefreshCw,
  Search,
  Send,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react"
import {
  Badge,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  useCancelEmailCampaignMutation,
  useCountEmailCampaignAudienceQuery,
  useCreateEmailCampaignMutation,
  useGetEmailCampaignQuery,
  useListEmailCampaignDepartmentsQuery,
  useListEmailCampaignRecipientsQuery,
  useListEmailCampaignTemplatesQuery,
  usePreviewEmailCampaignMutation,
  useSearchEmailCampaignPeopleQuery,
  useSendEmailCampaignMutation,
  useSendEmailCampaignTestMutation,
  useUpdateEmailCampaignMutation,
} from "@trungpq15/lumora-core-web/features/emailCampaigns/api/emailCampaignApi"
import {
  CampaignKindBadge,
  CampaignStatusBadge,
  RecipientStatusBadge,
  recipientStatusLabels,
  useAudienceLabel,
  useRecipientReason,
} from "@trungpq15/lumora-core-web/features/emailCampaigns/components/emailCampaignBadges"
import { CancelCampaignDialog } from "@trungpq15/lumora-core-web/features/emailCampaigns/components/emailCampaignsPage"
import {
  emailCampaignLimits,
  EmailCampaignKind,
  EmailCampaignRecipientStatus,
  EmailCampaignStatus,
  type EmailCampaign,
  type EmailCampaignPreviewRequest,
  type SaveEmailCampaignRequest,
} from "@trungpq15/lumora-core-web/features/emailCampaigns/model/emailCampaignContracts"
import {
  PeoplePicker,
  departmentOption,
  personOption,
  type PeoplePickerOption,
} from "@trungpq15/lumora-core-web/features/people/components/peoplePicker"
import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { FilterTabs } from "@trungpq15/lumora-core-web/shared/components/filterTabs"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type Form = Readonly<{
  name: string
  kind: EmailCampaignKind
  templateKey: string
  everyoneInWorkspace: boolean
  audience: readonly PeoplePickerOption[]
  alsoNotify: boolean
}>

const emptyForm: Form = {
  name: "",
  kind: EmailCampaignKind.Announcement,
  templateKey: "",
  everyoneInWorkspace: false,
  audience: [],
  alsoNotify: false,
}

function formOf(
  campaign: EmailCampaign,
  memberLabel: (count: number) => string
): Form {
  return {
    name: campaign.name,
    kind: campaign.kind,
    templateKey: campaign.templateKey,
    everyoneInWorkspace: campaign.everyoneInWorkspace,
    audience: [
      ...campaign.departments.map((item) =>
        departmentOption(
          { departmentId: item.id, name: item.name },
          memberLabel(item.memberCount)
        )
      ),
      ...campaign.people.map((item) =>
        personOption({
          userId: item.id,
          email: item.email,
          fullName: item.fullName,
          avatarUrl: item.avatarUrl,
        })
      ),
    ],
    alsoNotify: campaign.alsoNotify,
  }
}

function requestOf(form: Form): SaveEmailCampaignRequest {
  return {
    name: form.name.trim(),
    kind: form.kind,
    templateKey: form.templateKey,
    everyoneInWorkspace: form.everyoneInWorkspace,
    departmentIds: form.everyoneInWorkspace
      ? []
      : form.audience
          .filter((item) => item.kind === "department")
          .map((item) => item.id),
    userIds: form.everyoneInWorkspace
      ? []
      : form.audience
          .filter((item) => item.kind === "person")
          .map((item) => item.id),
    alsoNotify: form.kind === EmailCampaignKind.Announcement && form.alsoNotify,
  }
}

/** A campaign page (2026-11-28): write and send it, then follow who received it. `id` is "new" for a new draft. */
export function EmailCampaignPage({ id }: Readonly<{ id: string }>) {
  const { t } = useLocale()
  const isNew = id === "new"
  const campaign = useGetEmailCampaignQuery(id, { skip: isNew })
  // While emails are going out, the counts and recipients move.
  const sending = campaign.data?.status === EmailCampaignStatus.Sending
  useEffect(() => {
    if (!sending) return
    const timer = setInterval(() => {
      void campaign.refetch()
    }, 4000)
    return () => clearInterval(timer)
  }, [sending]) // eslint-disable-line react-hooks/exhaustive-deps

  if (isNew) return <CampaignEditor campaign={null} key="new" />
  if (campaign.isLoading) {
    return (
      <div aria-busy="true" className="space-y-3" role="status">
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }
  if (campaign.isError || !campaign.data) {
    return (
      <div
        className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-4 text-sm text-destructive"
        role="alert"
      >
        {getApiErrorMessage(campaign.error, t("emailCampaigns.loadFailed"))}
        <Button
          nativeButton={false}
          render={<Link href="/admin/email-campaigns" />}
          size="sm"
          variant="outline"
        >
          {t("emailCampaigns.back")}
        </Button>
      </div>
    )
  }
  const data = campaign.data
  return data.status === EmailCampaignStatus.Draft ||
    data.status === EmailCampaignStatus.Scheduled ? (
    <CampaignEditor campaign={data} key={`${data.id}-${data.updatedAt}`} />
  ) : (
    <CampaignResults campaign={data} />
  )
}

function Header({
  title,
  campaign,
  children,
}: Readonly<{
  title: string
  campaign: EmailCampaign | null
  children?: React.ReactNode
}>) {
  const { t } = useLocale()
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex min-w-0 items-start gap-2">
        <Link
          aria-label={t("emailCampaigns.back")}
          className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          href="/admin/email-campaigns"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Link>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate text-xl font-semibold tracking-tight text-foreground">
              {title}
            </h2>
            {campaign ? (
              <>
                <CampaignStatusBadge status={campaign.status} />
                <CampaignKindBadge kind={campaign.kind} />
              </>
            ) : null}
          </div>
          <p className="text-xs text-muted-foreground">
            {campaign
              ? `${t("emailCampaigns.template")}: ${campaign.templateName ?? t("emailCampaigns.templateMissing")}`
              : t("emailCampaigns.newHint")}
          </p>
        </div>
      </div>
      {children ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {children}
        </div>
      ) : null}
    </div>
  )
}

function CampaignEditor({
  campaign,
}: Readonly<{ campaign: EmailCampaign | null }>) {
  const { locale, t } = useLocale()
  const router = useRouter()
  const session = useAuthSession()
  const canSend = hasPermission(session, PermissionCode.EmailCampaignSend)
  const memberLabel = (count: number) =>
    t("emailCampaigns.memberCount").replace("{count}", String(count))
  const initial = useMemo(
    () => (campaign ? formOf(campaign, memberLabel) : emptyForm),
    [campaign]
  ) // eslint-disable-line react-hooks/exhaustive-deps
  const [form, setForm] = useState<Form>(initial)
  const [error, setError] = useState("")
  const [sendOpen, setSendOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [create, createState] = useCreateEmailCampaignMutation()
  const [update, updateState] = useUpdateEmailCampaignMutation()
  const [sendTest, testState] = useSendEmailCampaignTestMutation()
  const templates = useListEmailCampaignTemplatesQuery(undefined, {
    refetchOnMountOrArgChange: true,
  })
  const chosen = templates.data?.find((item) => item.key === form.templateKey)
  const published = Boolean(chosen && chosen.publishedLanguages.length > 0)
  const [cancel, cancelState] = useCancelEmailCampaignMutation()
  const request = requestOf(form)
  const dirty = JSON.stringify(requestOf(initial)) !== JSON.stringify(request)
  const saving = createState.isLoading || updateState.isLoading
  const hasAudience = form.everyoneInWorkspace || form.audience.length > 0
  const contentReady = published
  const valid = Boolean(request.name) && Boolean(chosen)
  const scheduled = campaign?.status === EmailCampaignStatus.Scheduled
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))

  function change(next: Partial<Form>) {
    setForm((current) => ({ ...current, ...next }))
  }

  /** Saves the draft (creating it the first time); returns its id. */
  async function save(quiet = false): Promise<string | null> {
    setError("")
    try {
      if (!campaign) {
        const created = await create(request).unwrap()
        if (!quiet) notify.success(t("emailCampaigns.saved"))
        router.replace(`/admin/email-campaigns/${created.id}`)
        return created.id
      }
      if (dirty) await update({ id: campaign.id, ...request }).unwrap()
      if (!quiet) notify.success(t("emailCampaigns.saved"))
      return campaign.id
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("emailCampaigns.saveFailed")))
      return null
    }
  }

  async function test() {
    setError("")
    try {
      await sendTest({
        templateKey: form.templateKey,
        kind: form.kind,
      }).unwrap()
      notify.success(
        t("emailCampaigns.testSent").replace("{email}", session?.email ?? "")
      )
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("emailCampaigns.testFailed")))
    }
  }

  async function stop() {
    if (!campaign) return
    try {
      await cancel(campaign.id).unwrap()
      setCancelOpen(false)
      notify.success(t("emailCampaigns.cancelled"))
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("emailCampaigns.saveFailed")))
    }
  }

  return (
    <div className="w-full">
      <PageHeading
        description={t("emailCampaigns.subtitle")}
        title={campaign?.name ?? t("emailCampaigns.new")}
      />
      <Header
        campaign={campaign}
        title={campaign?.name || form.name || t("emailCampaigns.new")}
      >
        {canSend ? (
          <>
            {scheduled ? (
              <Button
                disabled={cancelState.isLoading}
                onClick={() => setCancelOpen(true)}
                size="sm"
                type="button"
                variant="ghost"
              >
                <Ban aria-hidden="true" />
                {t("emailCampaigns.cancelSchedule")}
              </Button>
            ) : null}
            <Button
              disabled={!contentReady || testState.isLoading}
              onClick={() => void test()}
              size="sm"
              type="button"
              variant="ghost"
            >
              {testState.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : (
                <Send aria-hidden="true" />
              )}
              {t("emailCampaigns.sendTest")}
            </Button>
            <Button
              disabled={!valid || saving || (!!campaign && !dirty)}
              onClick={() => void save()}
              size="sm"
              type="button"
              variant="outline"
            >
              {saving ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {t("emailCampaigns.saveDraft")}
            </Button>
            <Button
              disabled={!valid || !published || !hasAudience || saving}
              onClick={() => setSendOpen(true)}
              size="sm"
              type="button"
            >
              <Megaphone aria-hidden="true" />
              {t("emailCampaigns.sendOrSchedule")}
            </Button>
          </>
        ) : null}
      </Header>
      {scheduled && campaign?.scheduledAt ? (
        <p className="mb-3 flex items-center gap-2 rounded-md border border-info/30 bg-info/5 px-3 py-2 text-sm text-foreground">
          <CalendarClock aria-hidden="true" className="size-4 text-info" />
          {t("emailCampaigns.scheduledFor").replace(
            "{date}",
            date(campaign.scheduledAt)
          )}{" "}
          {t("emailCampaigns.scheduledEditHint")}
        </p>
      ) : null}
      {error ? (
        <p
          className="mb-3 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0 space-y-4">
          <FormSection
            description={t("emailCampaigns.basicsHint")}
            title={t("emailCampaigns.basics")}
          >
            <div className="space-y-1.5">
              <Label htmlFor="campaign-name">{t("emailCampaigns.name")}</Label>
              <Input
                disabled={!canSend}
                id="campaign-name"
                maxLength={emailCampaignLimits.name}
                onChange={(event) => change({ name: event.target.value })}
                placeholder={t("emailCampaigns.namePlaceholder")}
                value={form.name}
              />
            </div>
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-foreground">
                {t("emailCampaigns.type")}
              </legend>
              <RadioGroup
                className="grid gap-2 sm:grid-cols-2"
                disabled={!canSend}
                onValueChange={(value: unknown) =>
                  change({ kind: value as EmailCampaignKind })
                }
                value={form.kind}
              >
                {[
                  EmailCampaignKind.Announcement,
                  EmailCampaignKind.Promotion,
                ].map((kind) => (
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${form.kind === kind ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40"}`}
                    key={kind}
                  >
                    <RadioGroupItem className="mt-0.5" value={kind} />
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                        {kind === EmailCampaignKind.Promotion ? (
                          <Sparkles aria-hidden="true" className="size-3.5" />
                        ) : (
                          <Megaphone aria-hidden="true" className="size-3.5" />
                        )}
                        {t(`emailCampaigns.kind.${kind}`)}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                        {t(`emailCampaigns.kindHint.${kind}`)}
                      </span>
                    </span>
                  </label>
                ))}
              </RadioGroup>
            </fieldset>
          </FormSection>

          <FormSection
            description={t("emailCampaigns.templateHint")}
            title={t("emailCampaigns.template")}
          >
            {templates.isLoading ? (
              <Skeleton className="h-10 w-full" />
            ) : (templates.data?.length ?? 0) === 0 ? (
              <div className="rounded-lg border border-dashed border-border px-4 py-6 text-center">
                <p className="text-sm text-muted-foreground">
                  {t("emailCampaigns.noTemplates")}
                </p>
                <Button
                  className="mt-3"
                  nativeButton={false}
                  render={<Link href="/admin/email-templates?tab=custom" />}
                  size="sm"
                  variant="outline"
                >
                  <Plus aria-hidden="true" />
                  {t("emailCampaigns.createTemplate")}
                </Button>
              </div>
            ) : (
              <>
                <div className="space-y-1.5">
                  <Label htmlFor="campaign-template">
                    {t("emailCampaigns.chooseTemplate")}
                  </Label>
                  <Select
                    disabled={!canSend}
                    onValueChange={(value: unknown) =>
                      change({ templateKey: String(value ?? "") })
                    }
                    value={form.templateKey || null}
                  >
                    <SelectTrigger className="w-full" id="campaign-template">
                      <SelectValue
                        placeholder={t(
                          "emailCampaigns.chooseTemplatePlaceholder"
                        )}
                      >
                        {chosen
                          ? chosen.name
                          : form.templateKey
                            ? t("emailCampaigns.templateMissing")
                            : undefined}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {templates.data!.map((item) => (
                        <SelectItem key={item.key} value={item.key}>
                          <span className="flex min-w-0 flex-col">
                            <span className="truncate">{item.name}</span>
                            <span className="truncate text-xs text-muted-foreground">
                              {item.publishedLanguages.length > 0
                                ? (item.subject ?? "")
                                : t("emailCampaigns.templateNotPublished")}
                            </span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {chosen ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2.5">
                    <div className="flex min-w-0 items-start gap-2.5">
                      <FileText
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                          {chosen.subject ?? chosen.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {published
                            ? t("emailCampaigns.publishedIn").replace(
                                "{languages}",
                                chosen.publishedLanguages
                                  .map((code) =>
                                    t(`emailTemplates.language.${code as "en"}`)
                                  )
                                  .join(", ")
                              )
                            : t("emailCampaigns.templateNotPublishedHint")}
                        </p>
                      </div>
                    </div>
                    <Button
                      nativeButton={false}
                      render={
                        <Link
                          href={`/admin/email-templates/${encodeURIComponent(chosen.key)}?scope=Tenant`}
                        />
                      }
                      size="sm"
                      variant="outline"
                    >
                      <ExternalLink aria-hidden="true" />
                      {t("emailCampaigns.editTemplate")}
                    </Button>
                  </div>
                ) : form.templateKey ? (
                  <p className="text-xs text-destructive" role="alert">
                    {t("emailCampaigns.templateMissingHint")}
                  </p>
                ) : null}
                <p className="text-xs leading-5 text-muted-foreground">
                  {t("emailCampaigns.templateFooter")}{" "}
                  <Link
                    className="font-medium text-primary hover:underline"
                    href="/admin/email-templates?tab=custom"
                  >
                    {t("emailCampaigns.manageTemplates")}
                  </Link>
                </p>
              </>
            )}
          </FormSection>

          <AudienceSection
            canSend={canSend}
            change={change}
            form={form}
            memberLabel={memberLabel}
          />
        </div>

        <div className="min-w-0 xl:sticky xl:top-20 xl:h-fit">
          <PreviewPanel
            ready={contentReady}
            request={{ templateKey: form.templateKey, kind: form.kind }}
          />
        </div>
      </div>

      {sendOpen ? (
        <SendDialog
          campaign={campaign}
          form={form}
          onClose={() => setSendOpen(false)}
          save={() => save(true)}
          templateName={chosen?.name ?? ""}
        />
      ) : null}
      <CancelCampaignDialog
        busy={cancelState.isLoading}
        error=""
        name={campaign?.name ?? ""}
        onClose={() => setCancelOpen(false)}
        onConfirm={() => void stop()}
        open={cancelOpen}
        sending={false}
      />
    </div>
  )
}

function FormSection({
  title,
  description,
  children,
}: Readonly<{
  title: string
  description?: string
  children: React.ReactNode
}>) {
  return (
    <section className="rounded-lg border border-border bg-card">
      <header className="border-b border-border/70 px-4 py-3 sm:px-5">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        {description ? (
          <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </header>
      <div className="space-y-4 p-4 sm:p-5">{children}</div>
    </section>
  )
}

function AudienceSection({
  form,
  change,
  canSend,
  memberLabel,
}: Readonly<{
  form: Form
  change: (next: Partial<Form>) => void
  canSend: boolean
  memberLabel: (count: number) => string
}>) {
  const { t } = useLocale()
  const [query, setQuery] = useState("")
  const [search, setSearch] = useState("")
  useEffect(() => {
    const timer = setTimeout(() => setSearch(query.trim()), 250)
    return () => clearTimeout(timer)
  }, [query])
  const people = useSearchEmailCampaignPeopleQuery(search, {
    skip: !canSend || form.everyoneInWorkspace,
  })
  const departments = useListEmailCampaignDepartmentsQuery(undefined, {
    skip: !canSend || form.everyoneInWorkspace,
  })
  const term = search.toLowerCase()
  const options = [
    ...(departments.data ?? [])
      .filter((item) => !term || item.name.toLowerCase().includes(term))
      .map((item) =>
        departmentOption(
          { departmentId: item.id, name: item.name },
          memberLabel(item.memberCount)
        )
      ),
    ...(people.currentData ?? []).map((item) =>
      personOption({
        userId: item.id,
        email: item.email,
        fullName: item.fullName,
        avatarUrl: item.avatarUrl,
      })
    ),
  ]
  // How many people it reaches now (debounced with the picker).
  const [audienceArgs, setAudienceArgs] = useState<{
    everyoneInWorkspace: boolean
    departmentIds: string[]
    userIds: string[]
    kind: EmailCampaignKind
  } | null>(null)
  useEffect(() => {
    const timer = setTimeout(() => {
      const request = requestOf(form)
      setAudienceArgs(
        form.everyoneInWorkspace || form.audience.length > 0
          ? {
              everyoneInWorkspace: request.everyoneInWorkspace,
              departmentIds: request.departmentIds,
              userIds: request.userIds,
              kind: form.kind,
            }
          : null
      )
    }, 300)
    return () => clearTimeout(timer)
  }, [form.everyoneInWorkspace, form.audience, form.kind]) // eslint-disable-line react-hooks/exhaustive-deps
  const audience = useCountEmailCampaignAudienceQuery(
    audienceArgs ?? {
      everyoneInWorkspace: false,
      departmentIds: [],
      userIds: [],
      kind: form.kind,
    },
    { skip: !audienceArgs || !canSend }
  )

  return (
    <FormSection
      description={t("emailCampaigns.audienceHint")}
      title={t("emailCampaigns.audience")}
    >
      <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-muted/30 px-3 py-2.5">
        <div className="min-w-0">
          <Label className="text-sm font-medium" htmlFor="campaign-everyone">
            {t("emailCampaigns.everyoneLabel")}
          </Label>
          <p className="text-xs leading-5 text-muted-foreground">
            {t("emailCampaigns.everyoneHint")}
          </p>
        </div>
        <Switch
          checked={form.everyoneInWorkspace}
          disabled={!canSend}
          id="campaign-everyone"
          onCheckedChange={(value) => change({ everyoneInWorkspace: value })}
        />
      </div>
      {!form.everyoneInWorkspace ? (
        <div className="space-y-1.5">
          <Label htmlFor="campaign-audience">
            {t("emailCampaigns.pickAudience")}
          </Label>
          <PeoplePicker
            emptyLabel={
              people.isFetching
                ? t("common.loading")
                : t("emailCampaigns.noPeopleMatch")
            }
            id="campaign-audience"
            onSearchChange={setQuery}
            onSelectedChange={(next) =>
              change({
                audience: next.slice(0, emailCampaignLimits.targets * 2),
              })
            }
            options={options}
            placeholder={t("emailCampaigns.pickAudiencePlaceholder")}
            search={query}
            selected={form.audience}
          />
          <p className="text-xs leading-5 text-muted-foreground">
            {t("emailCampaigns.departmentRule")}
          </p>
        </div>
      ) : null}
      <p
        aria-live="polite"
        className="flex items-center gap-2 text-sm text-foreground"
      >
        <Users aria-hidden="true" className="size-4 text-muted-foreground" />
        {!audienceArgs ? (
          <span className="text-muted-foreground">
            {t("emailCampaigns.noAudienceYet")}
          </span>
        ) : audience.isFetching && !audience.data ? (
          <span className="text-muted-foreground">{t("common.loading")}</span>
        ) : audience.data ? (
          <span>
            {t("emailCampaigns.reaches").replace(
              "{count}",
              String(audience.data.count)
            )}
            {form.kind === EmailCampaignKind.Promotion &&
            audience.data.optedOut > 0 ? (
              <span className="text-muted-foreground">
                {" "}
                ·{" "}
                {t("emailCampaigns.optedOutCount").replace(
                  "{count}",
                  String(audience.data.optedOut)
                )}
              </span>
            ) : null}
          </span>
        ) : null}
      </p>
      {form.kind === EmailCampaignKind.Announcement ? (
        <label
          className="flex items-start gap-2.5 text-sm"
          htmlFor="campaign-notify"
        >
          <Checkbox
            checked={form.alsoNotify}
            className="mt-0.5"
            disabled={!canSend}
            id="campaign-notify"
            onCheckedChange={(value: boolean) =>
              change({ alsoNotify: value === true })
            }
          />
          <span>
            <span className="font-medium text-foreground">
              {t("emailCampaigns.alsoNotify")}
            </span>
            <span className="block text-xs leading-5 text-muted-foreground">
              {t("emailCampaigns.alsoNotifyHint")}
            </span>
          </span>
        </label>
      ) : (
        <p className="rounded-md border border-border bg-muted/40 px-3 py-2 text-xs leading-5 text-muted-foreground">
          {t("emailCampaigns.promotionRule")}
        </p>
      )}
    </FormSection>
  )
}

/** The exact email, as the signed-in person would receive it (rendered by the server with the workspace's branding). */
function PreviewPanel({
  request,
  ready,
}: Readonly<{ request: EmailCampaignPreviewRequest; ready: boolean }>) {
  const { t } = useLocale()
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop")
  const [render, renderState] = usePreviewEmailCampaignMutation()
  const [preview, setPreview] = useState<{
    subject: string
    html: string
  } | null>(null)
  const [problem, setProblem] = useState("")
  const key = JSON.stringify([request.kind, request.templateKey])

  useEffect(() => {
    if (!ready) return
    const timer = setTimeout(() => {
      setProblem("")
      render(request)
        .unwrap()
        .then(setPreview)
        .catch((error: unknown) =>
          setProblem(
            getApiErrorMessage(error, t("emailCampaigns.previewFailed"))
          )
        )
    }, 400)
    return () => clearTimeout(timer)
  }, [key, ready]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-2.5">
        <p className="text-sm font-medium text-foreground">
          {t("emailCampaigns.preview")}
        </p>
        <div className="flex items-center gap-1" role="group">
          <Button
            aria-pressed={device === "desktop"}
            className={device === "desktop" ? "bg-muted" : ""}
            onClick={() => setDevice("desktop")}
            size="sm"
            type="button"
            variant="ghost"
          >
            <Monitor aria-hidden="true" />
            {t("emailTemplates.desktop")}
          </Button>
          <Button
            aria-pressed={device === "mobile"}
            className={device === "mobile" ? "bg-muted" : ""}
            onClick={() => setDevice("mobile")}
            size="sm"
            type="button"
            variant="ghost"
          >
            <Smartphone aria-hidden="true" />
            {t("emailTemplates.mobile")}
          </Button>
          {renderState.isLoading ? (
            <RefreshCw
              aria-label={t("common.loading")}
              className="size-3.5 animate-spin text-muted-foreground"
            />
          ) : null}
        </div>
      </div>
      <div className="border-b border-border/70 px-4 py-2 text-sm">
        <span className="text-muted-foreground">
          {t("emailCampaigns.subject")}:{" "}
        </span>
        <span className="font-medium text-foreground">
          {ready ? (preview?.subject ?? "…") : "—"}
        </span>
      </div>
      <div className="bg-muted/40 p-3 sm:p-4">
        {!ready ? (
          <p className="px-6 py-16 text-center text-sm text-muted-foreground">
            {t("emailCampaigns.previewEmpty")}
          </p>
        ) : problem ? (
          <p className="p-6 text-center text-sm text-destructive" role="alert">
            {problem}
          </p>
        ) : (
          <iframe
            className={`mx-auto block h-[36rem] rounded-md border border-border bg-white transition-[width] ${device === "mobile" ? "w-[375px] max-w-full" : "w-full"}`}
            sandbox=""
            srcDoc={preview?.html ?? ""}
            title={t("emailCampaigns.preview")}
          />
        )}
      </div>
      <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground">
        {t("emailCampaigns.previewHint")}
      </p>
    </section>
  )
}

function localInputValue(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0")
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

/** Send now or at a time: saves the draft first, then starts or schedules it. */
function SendDialog({
  campaign,
  form,
  templateName,
  save,
  onClose,
}: Readonly<{
  campaign: EmailCampaign | null
  form: Form
  templateName: string
  save: () => Promise<string | null>
  onClose: () => void
}>) {
  const { t } = useLocale()
  const router = useRouter()
  const audienceLabel = useAudienceLabel()
  const [when, setWhen] = useState<"now" | "later">(
    campaign?.scheduledAt ? "later" : "now"
  )
  const [at, setAt] = useState(() =>
    localInputValue(
      campaign?.scheduledAt
        ? new Date(campaign.scheduledAt)
        : new Date(Date.now() + 60 * 60 * 1000)
    )
  )
  const [send, sendState] = useSendEmailCampaignMutation()
  const [error, setError] = useState("")
  const request = requestOf(form)
  const audience = useCountEmailCampaignAudienceQuery({
    everyoneInWorkspace: request.everyoneInWorkspace,
    departmentIds: request.departmentIds,
    userIds: request.userIds,
    kind: form.kind,
  })
  const busy = sendState.isLoading
  // The earliest time offered, fixed when the dialog opens.
  const [minimum] = useState(() =>
    localInputValue(new Date(Date.now() + 2 * 60 * 1000))
  )

  async function confirm() {
    setError("")
    const id = await save()
    if (!id) {
      onClose()
      return
    }
    try {
      const scheduledAt = when === "later" ? new Date(at).toISOString() : null
      await send({ id, scheduledAt }).unwrap()
      notify.success(
        t(
          when === "later"
            ? "emailCampaigns.scheduledToast"
            : "emailCampaigns.sendingToast"
        )
      )
      onClose()
      router.replace(`/admin/email-campaigns/${id}`)
    } catch (problem: unknown) {
      setError(getApiErrorMessage(problem, t("emailCampaigns.sendFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(value) => {
        if (!value && !busy) onClose()
      }}
      open
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("emailCampaigns.sendTitle")}</DialogTitle>
          <DialogDescription>
            {t(
              form.kind === EmailCampaignKind.Promotion
                ? "emailCampaigns.sendHintPromotion"
                : "emailCampaigns.sendHintAnnouncement"
            )}
          </DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-[7rem_minmax(0,1fr)] gap-x-3 gap-y-1.5 rounded-md border border-border bg-muted/30 px-3 py-2.5 text-sm">
          <dt className="text-muted-foreground">
            {t("emailCampaigns.template")}
          </dt>
          <dd className="truncate text-foreground">{templateName}</dd>
          <dt className="text-muted-foreground">
            {t("emailCampaigns.audience")}
          </dt>
          <dd className="text-foreground">
            {audienceLabel(
              form.everyoneInWorkspace,
              request.departmentIds.length,
              request.userIds.length
            )}
          </dd>
          <dt className="text-muted-foreground">
            {t("emailCampaigns.recipients")}
          </dt>
          <dd className="font-medium text-foreground">
            {audience.data
              ? t("emailCampaigns.reaches").replace(
                  "{count}",
                  String(
                    audience.data.count -
                      (form.kind === EmailCampaignKind.Promotion
                        ? audience.data.optedOut
                        : 0)
                  )
                )
              : "…"}
          </dd>
        </dl>
        <RadioGroup
          className="space-y-2"
          onValueChange={(value: unknown) => setWhen(value as "now" | "later")}
          value={when}
        >
          <label className="flex cursor-pointer items-center gap-2.5 text-sm">
            <RadioGroupItem value="now" />
            {t("emailCampaigns.sendNow")}
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 text-sm">
            <RadioGroupItem value="later" />
            {t("emailCampaigns.sendLater")}
          </label>
        </RadioGroup>
        {when === "later" ? (
          <div className="space-y-1.5 pl-6">
            <Label htmlFor="campaign-schedule">
              {t("emailCampaigns.scheduleAt")}
            </Label>
            <Input
              id="campaign-schedule"
              min={minimum}
              onChange={(event) => setAt(event.target.value)}
              type="datetime-local"
              value={at}
            />
            <p className="text-xs text-muted-foreground">
              {t("emailCampaigns.scheduleHint")}
            </p>
          </div>
        ) : null}
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            disabled={busy}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={
              busy ||
              (audience.data?.count ?? 0) === 0 ||
              (when === "later" && !at)
            }
            onClick={() => void confirm()}
            type="button"
          >
            {busy ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : when === "later" ? (
              <CalendarClock aria-hidden="true" />
            ) : (
              <Send aria-hidden="true" />
            )}
            {t(
              when === "later"
                ? "emailCampaigns.schedule"
                : "emailCampaigns.sendNow"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

type RecipientFilter = "all" | EmailCampaignRecipientStatus

/** After sending starts: the results and each recipient, and the email that went out. */
function CampaignResults({ campaign }: Readonly<{ campaign: EmailCampaign }>) {
  const { locale, t } = useLocale()
  const session = useAuthSession()
  const canSend = hasPermission(session, PermissionCode.EmailCampaignSend)
  const audienceLabel = useAudienceLabel()
  const reasonOf = useRecipientReason()
  const [filter, setFilter] = useState<RecipientFilter>("all")
  const [query, setQuery] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [cancel, cancelState] = useCancelEmailCampaignMutation()
  const [cancelError, setCancelError] = useState("")
  const recipients = useListEmailCampaignRecipientsQuery(
    {
      id: campaign.id,
      status: filter === "all" ? undefined : filter,
      search,
      page,
      pageSize,
    },
    {
      pollingInterval:
        campaign.status === EmailCampaignStatus.Sending ? 4000 : 0,
    }
  )
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value))
  const { counts } = campaign

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query.trim())
      setPage(1)
    }, 250)
    return () => clearTimeout(timer)
  }, [query])

  async function stop() {
    setCancelError("")
    try {
      await cancel(campaign.id).unwrap()
      setCancelOpen(false)
      notify.success(t("emailCampaigns.cancelled"))
    } catch (problem: unknown) {
      setCancelError(
        getApiErrorMessage(problem, t("emailCampaigns.saveFailed"))
      )
    }
  }

  const stats = [
    { label: t("emailCampaigns.recipients"), value: counts.recipients },
    {
      label: t("emailCampaigns.recipientStatus.Sent"),
      value: counts.sent,
      tone: "text-success",
    },
    {
      label: t("emailCampaigns.recipientStatus.Failed"),
      value: counts.failed,
      tone: counts.failed > 0 ? "text-destructive" : undefined,
    },
    {
      label: t("emailCampaigns.recipientStatus.Skipped"),
      value: counts.skipped,
    },
    {
      label: t("emailCampaigns.recipientStatus.Waiting"),
      value: counts.waiting,
    },
  ]

  return (
    <div className="w-full">
      <PageHeading
        description={t("emailCampaigns.subtitle")}
        title={campaign.name}
      />
      <Header campaign={campaign} title={campaign.name}>
        {canSend && campaign.status === EmailCampaignStatus.Sending ? (
          <Button
            disabled={cancelState.isLoading}
            onClick={() => setCancelOpen(true)}
            size="sm"
            type="button"
            variant="outline"
          >
            <Ban aria-hidden="true" />
            {t("emailCampaigns.cancel")}
          </Button>
        ) : null}
      </Header>
      <section className="mb-4 rounded-lg border border-border bg-card px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <span>
            {t("emailCampaigns.audience")}:{" "}
            <span className="text-foreground">
              {audienceLabel(
                campaign.everyoneInWorkspace,
                campaign.departments.length,
                campaign.people.length
              )}
            </span>
          </span>
          {campaign.startedAt ? (
            <span>
              {t("emailCampaigns.startedAt")}:{" "}
              <span className="tabular-nums text-foreground">
                {date(campaign.startedAt)}
              </span>
            </span>
          ) : null}
          {campaign.completedAt ? (
            <span>
              {t("emailCampaigns.completedAt")}:{" "}
              <span className="tabular-nums text-foreground">
                {date(campaign.completedAt)}
              </span>
            </span>
          ) : null}
          {campaign.cancelledAt ? (
            <span>
              {t("emailCampaigns.cancelledAt")}:{" "}
              <span className="tabular-nums text-foreground">
                {date(campaign.cancelledAt)}
              </span>
            </span>
          ) : null}
          {campaign.sentByName ? (
            <span>
              {t("emailCampaigns.sentBy")}:{" "}
              <span className="text-foreground">{campaign.sentByName}</span>
            </span>
          ) : null}
          {campaign.alsoNotify ? (
            <Badge variant="outline">
              {t("emailCampaigns.alsoNotifyShort")}
            </Badge>
          ) : null}
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {stats.map((item) => (
            <div
              className="rounded-md border border-border/70 px-3 py-2"
              key={item.label}
            >
              <dt className="text-xs text-muted-foreground">{item.label}</dt>
              <dd
                className={`text-lg font-semibold tabular-nums ${item.tone ?? "text-foreground"}`}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
        {campaign.status === EmailCampaignStatus.Sending ? (
          <div
            aria-hidden="true"
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"
          >
            <div
              className="h-full rounded-full bg-success transition-[width]"
              style={{
                width: `${counts.recipients ? Math.round(((counts.recipients - counts.waiting) / counts.recipients) * 100) : 0}%`,
              }}
            />
          </div>
        ) : null}
      </section>

      <Tabs className="gap-0" defaultValue="recipients">
        <TabsList className="mb-3">
          <TabsTrigger value="recipients">
            {t("emailCampaigns.recipients")}
          </TabsTrigger>
          <TabsTrigger value="email">
            {t("emailCampaigns.theEmail")}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="recipients">
          <section className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex flex-col gap-2 border-b border-border/70 px-4 py-2.5 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
              <FilterTabs
                label={t("emailCampaigns.statusFilter")}
                onChange={(value) => {
                  setFilter(value)
                  setPage(1)
                }}
                tabs={[
                  {
                    value: "all" as RecipientFilter,
                    label: t("emailCampaigns.all"),
                    count: counts.recipients,
                  },
                  {
                    value: EmailCampaignRecipientStatus.Sent as RecipientFilter,
                    label: t(recipientStatusLabels.Sent),
                    count: counts.sent,
                  },
                  {
                    value:
                      EmailCampaignRecipientStatus.Failed as RecipientFilter,
                    label: t(recipientStatusLabels.Failed),
                    count: counts.failed,
                    attention: true,
                  },
                  {
                    value:
                      EmailCampaignRecipientStatus.Skipped as RecipientFilter,
                    label: t(recipientStatusLabels.Skipped),
                    count: counts.skipped,
                  },
                  {
                    value:
                      EmailCampaignRecipientStatus.Waiting as RecipientFilter,
                    label: t(recipientStatusLabels.Waiting),
                    count: counts.waiting,
                  },
                ]}
                value={filter}
              />
              <div className="relative w-full lg:w-[300px]">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  aria-label={t("emailCampaigns.searchPeople")}
                  className="h-9 pl-9"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("emailCampaigns.searchPeople")}
                  type="search"
                  value={query}
                />
              </div>
            </div>
            {recipients.isLoading ? (
              <div aria-busy="true" className="space-y-3 p-4" role="status">
                {Array.from({ length: 3 }, (_, index) => (
                  <Skeleton className="h-10 w-full" key={index} />
                ))}
              </div>
            ) : recipients.isError ? (
              <p className="p-4 text-sm text-destructive" role="alert">
                {getApiErrorMessage(
                  recipients.error,
                  t("emailCampaigns.loadFailed")
                )}
              </p>
            ) : (recipients.data?.data.length ?? 0) === 0 ? (
              <p className="px-6 py-12 text-center text-sm text-muted-foreground">
                {t("emailCampaigns.noRecipients")}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <Table className="sm:min-w-[680px]">
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="pl-4 sm:pl-5">
                        {t("emailCampaigns.person")}
                      </TableHead>
                      <TableHead>{t("emailCampaigns.statusColumn")}</TableHead>
                      <TableHead className="hidden md:table-cell">
                        {t("emailCampaigns.detail")}
                      </TableHead>
                      <TableHead className="hidden sm:table-cell pr-4 sm:pr-5">
                        {t("emailCampaigns.sentAt")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recipients.data!.data.map((recipient) => (
                      <TableRow key={recipient.userId}>
                        <TableCell className="py-2.5 pl-4 sm:pl-5">
                          <PersonIdentity
                            email={recipient.email}
                            name={recipient.fullName || recipient.email}
                            size="sm"
                            userId={recipient.userId}
                          />
                        </TableCell>
                        <TableCell>
                          <RecipientStatusBadge status={recipient.status} />
                        </TableCell>
                        <TableCell className="hidden max-w-[18rem] text-xs text-muted-foreground md:table-cell">
                          <span
                            className="line-clamp-2"
                            title={recipient.detail ?? undefined}
                          >
                            {reasonOf(recipient.reason) || "—"}
                          </span>
                        </TableCell>
                        <TableCell className="hidden pr-4 text-xs tabular-nums text-muted-foreground sm:table-cell sm:pr-5">
                          {recipient.sentAt ? date(recipient.sentAt) : "—"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
            {(recipients.data?.totalItems ?? 0) > 0 ? (
              <TablePagination
                currentPage={page}
                onPageChange={setPage}
                onPageSizeChange={(size) => {
                  setPageSize(size)
                  setPage(1)
                }}
                pageSize={pageSize}
                totalItems={recipients.data?.totalItems ?? 0}
              />
            ) : null}
          </section>
        </TabsContent>
        <TabsContent value="email">
          {campaign.templateName ? (
            <PreviewPanel
              ready
              request={{
                templateKey: campaign.templateKey,
                kind: campaign.kind,
              }}
            />
          ) : (
            <p className="rounded-lg border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground">
              {t("emailCampaigns.templateMissingHint")}
            </p>
          )}
        </TabsContent>
      </Tabs>
      <CancelCampaignDialog
        busy={cancelState.isLoading}
        error={cancelError}
        name={campaign.name}
        onClose={() => setCancelOpen(false)}
        onConfirm={() => void stop()}
        open={cancelOpen}
        sending
      />
    </div>
  )
}
