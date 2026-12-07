"use client"

import { useDeferredValue, useState } from "react"
import {
  Alert,
  AlertDescription,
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
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useGrantSubscriptionMutation,
  useSubscribersQuery,
} from "@trungpq15/lumora-core-web/features/billing/api/billingAdminApi"
import { GrantComparison } from "@trungpq15/lumora-core-web/features/billing/components/admin/grantComparison"
import type { Subscriber } from "@trungpq15/lumora-core-web/features/billing/model/billingAdminContracts"
import {
  SubscriptionPlan,
  paidTiers,
  type PaidTier,
} from "@trungpq15/lumora-core-web/features/billing/model/billingContracts"
import {
  expiryOf,
  initialGrantForm,
  keepsPlan,
  localDate,
  untilForPlan,
  type GrantForm,
} from "@trungpq15/lumora-core-web/features/billing/model/grantForm"
import { periodLabels } from "@trungpq15/lumora-core-web/features/billing/model/tierPresentation"
import { tierNames } from "@trungpq15/lumora-core-web/features/billing/model/usagePresentation"
import {
  PersonSelect,
  personOption,
  type PeoplePickerOption,
} from "@trungpq15/lumora-core-web/features/people/components/peoplePicker"
import { useListUsersQuery } from "@trungpq15/lumora-core-web/features/userManagement/api/userManagementApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

type GrantSubscriptionDialogProps = Readonly<{
  /** Opens for this account, or for a member chosen in the dialog when null; closed when undefined. */
  subscriber: Subscriber | null | undefined
  onClose: () => void
}>

/**
 * Sets or adjusts an account's plan by hand, for example after a cash payment. The form starts from what the account
 * has and shows what saving changes. The reason is required and kept with the payment history and the audit log.
 * Ending paid access has its own dialog.
 */
export function GrantSubscriptionDialog({
  subscriber,
  onClose,
}: GrantSubscriptionDialogProps) {
  const { t } = useLocale()
  const [grant, grantState] = useGrantSubscriptionMutation()
  const [openedFor, setOpenedFor] = useState<Subscriber | null | undefined>(
    undefined
  )
  // 2026-12-07: the account is chosen from the workspace's active members, never typed.
  const [person, setPerson] = useState<PeoplePickerOption | null>(null)
  const [personSearch, setPersonSearch] = useState("")
  const [form, setForm] = useState<GrantForm>(() => initialGrantForm(null))
  const [amount, setAmount] = useState("")
  const [currency, setCurrency] = useState<"USD" | "VND">("VND")
  const [reason, setReason] = useState("")
  const [error, setError] = useState<string | null>(null)
  // Every opening starts from the chosen account as it is now.
  if (subscriber !== openedFor) {
    setOpenedFor(subscriber)
    if (subscriber !== undefined) {
      setPerson(null)
      setPersonSearch("")
      setForm(initialGrantForm(subscriber))
      setAmount("")
      setReason("")
      setError(null)
    }
  }
  const memberSearch = useDeferredValue(personSearch.trim())
  const members = useListUsersQuery(
    {
      page: 1,
      pageSize: 10,
      // The label of a chosen person is in the box; search again only when it is edited.
      searchTerm:
        person && memberSearch === personLabel(person)
          ? person.detail
          : memberSearch || undefined,
    },
    { skip: subscriber !== null }
  )
  const memberOptions = (members.currentData?.data ?? [])
    .filter((user) => user.isActive && user.membershipStatus !== "Invited")
    .map((user) =>
      personOption({
        userId: user.id,
        email: user.email,
        fullName: [user.firstName, user.lastName].filter(Boolean).join(" "),
        avatarUrl: user.avatarUrl,
      })
    )
  // The chosen account may already have a plan, which saving would replace.
  const typed = (person?.detail ?? "").toLowerCase()
  const searching = subscriber === null && person !== null
  const lookup = useSubscribersQuery(
    { search: typed, page: 1, pageSize: 100 },
    { skip: !searching }
  )
  const found = searching
    ? (lookup.currentData?.items.find(
        (item) => item.email.toLowerCase() === typed
      ) ?? null)
    : null
  const current = subscriber ?? found
  const adjusting = Boolean(subscriber?.isActive)
  const { tier, plan, until } = form
  const unchanged =
    adjusting && keepsPlan(form, subscriber!) && amount.trim() === ""
  const valid =
    (subscriber || person) &&
    reason.trim().length >= 3 &&
    until > localDate(new Date()) &&
    (amount.trim() === "" || Number(amount) >= 0) &&
    !unchanged &&
    !(searching && lookup.isFetching)

  async function submit() {
    setError(null)
    try {
      await grant({
        userId: subscriber?.userId ?? person?.id,
        tier,
        plan,
        expiresAt: expiryOf(until, current),
        amountReceived: amount.trim() === "" ? undefined : Number(amount),
        currency: amount.trim() === "" ? undefined : currency,
        reason: reason.trim(),
      }).unwrap()
      notify.success(
        t("billingAdmin.grantSaved").replace("{plan}", t(tierNames[tier]))
      )
      onClose()
    } catch (reasonError: unknown) {
      setError(getApiErrorMessage(reasonError, t("billingAdmin.grantFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(next) => {
        if (!next && !grantState.isLoading) onClose()
      }}
      open={subscriber !== undefined}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {t(
              adjusting ? "billingAdmin.adjustTitle" : "billingAdmin.grantTitle"
            )}
          </DialogTitle>
          <DialogDescription>
            {subscriber ? subscriber.email : t("billingAdmin.grantDescription")}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          id="grant-subscription"
          onSubmit={(event) => {
            event.preventDefault()
            if (valid) void submit()
          }}
        >
          {subscriber ? null : (
            <div className="space-y-1.5">
              <Label htmlFor="grant-email">
                {t("billingAdmin.grantEmail")}
              </Label>
              <PersonSelect
                emptyLabel={
                  members.isFetching
                    ? t("common.loading")
                    : t("billingAdmin.grantAccountNone")
                }
                id="grant-email"
                onSearchChange={setPersonSearch}
                onSelectedChange={setPerson}
                options={memberOptions}
                placeholder={t("billingAdmin.grantAccountPlaceholder")}
                search={personSearch}
                selected={person}
              />
              {members.isError ? (
                <p className="text-xs text-destructive" role="alert">
                  {getApiErrorMessage(
                    members.error,
                    t("billingAdmin.grantAccountLoadFailed")
                  )}
                </p>
              ) : null}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="grant-tier">{t("billingAdmin.grantPlan")}</Label>
              <Select
                onValueChange={(value) =>
                  setForm((previous) => ({
                    ...previous,
                    tier: value as PaidTier,
                  }))
                }
                value={tier}
              >
                <SelectTrigger className="w-full" id="grant-tier">
                  <SelectValue>{t(tierNames[tier])}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {paidTiers.map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(tierNames[value])}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="grant-period">{t("billing.billingPeriod")}</Label>
              <Select
                onValueChange={(value) =>
                  setForm((previous) => ({
                    ...previous,
                    plan: value as SubscriptionPlan,
                    until: untilForPlan(value as SubscriptionPlan, current),
                  }))
                }
                value={plan}
              >
                <SelectTrigger className="w-full" id="grant-period">
                  <SelectValue>{t(periodLabels[plan])}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {Object.values(SubscriptionPlan).map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(periodLabels[value])}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="grant-until">{t("billingAdmin.grantUntil")}</Label>
            <Input
              className="max-w-48"
              id="grant-until"
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  until: event.target.value,
                }))
              }
              type="date"
              value={until}
            />
          </div>
          {current?.isActive ? (
            <GrantComparison current={current} form={form} />
          ) : null}
          <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
            <div className="space-y-1.5">
              <Label htmlFor="grant-amount">
                {t("billingAdmin.grantAmount")}
              </Label>
              <Input
                id="grant-amount"
                inputMode="decimal"
                min={0}
                onChange={(event) => setAmount(event.target.value)}
                step="0.01"
                type="number"
                value={amount}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="grant-currency">
                {t("billingAdmin.grantCurrency")}
              </Label>
              <Select
                onValueChange={(value) => setCurrency(value as "USD" | "VND")}
                value={currency}
              >
                <SelectTrigger className="w-full" id="grant-currency">
                  <SelectValue>{currency}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {(["VND", "USD"] as const).map((value) => (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="grant-reason">
              {t("billingAdmin.grantReason")}
            </Label>
            <Textarea
              id="grant-reason"
              maxLength={500}
              onChange={(event) => setReason(event.target.value)}
              placeholder={t("billingAdmin.grantReasonPlaceholder")}
              rows={3}
              value={reason}
            />
            <p className="text-xs leading-5 text-muted-foreground">
              {t("billingAdmin.grantReasonHint")}
            </p>
          </div>
          {error ? (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
        </form>
        <DialogFooter>
          <Button
            disabled={grantState.isLoading}
            onClick={onClose}
            type="button"
            variant="outline"
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={!valid || grantState.isLoading}
            form="grant-subscription"
            type="submit"
          >
            {grantState.isLoading
              ? t("billing.change.working")
              : t(
                  adjusting
                    ? "billingAdmin.adjustSubmit"
                    : "billingAdmin.grantSubmit"
                )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const personLabel = (person: PeoplePickerOption) =>
  person.label === person.detail
    ? person.label
    : `${person.label} (${person.detail})`
