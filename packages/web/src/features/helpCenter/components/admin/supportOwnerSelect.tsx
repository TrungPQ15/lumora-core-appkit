"use client"

import { Building2, UserRound, UserRoundX } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@trungpq15/lumora-core-web/components/controls"
import type { SupportAssignees } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterContracts"
import { PersonIdentity } from "@trungpq15/lumora-core-web/features/people/components/personIdentity"
import { UserAvatar } from "@trungpq15/lumora-core-web/shared/components/userAvatar"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export type SupportOwnerChoice = Readonly<{
  userId: string | null
  departmentId: string | null
}>

const none = "none"
const encode = ({ userId, departmentId }: SupportOwnerChoice) =>
  userId
    ? `person:${userId}`
    : departmentId
      ? `department:${departmentId}`
      : none
const decode = (value: string): SupportOwnerChoice => {
  const [kind, id] = value.split(":")
  return {
    userId: kind === "person" ? id : null,
    departmentId: kind === "department" ? id : null,
  }
}

type SupportOwnerSelectProps = Readonly<{
  value: SupportOwnerChoice
  assignees: SupportAssignees | undefined
  onChange: (value: SupportOwnerChoice) => void
  label: string
  /** What "nobody" means here: "Unassigned" on a request, "No default owner" on a topic. */
  noneLabel: string
  disabled?: boolean
  /** Shown when the current owner is not in the list any more (left the workspace, lost the permission). */
  fallbackName?: string
  className?: string
}>

/** One person who handles support, or one department, or nobody. */
export function SupportOwnerSelect({
  value,
  assignees,
  onChange,
  label,
  noneLabel,
  disabled,
  fallbackName,
  className,
}: SupportOwnerSelectProps) {
  const { t } = useLocale()
  const person = value.userId
    ? assignees?.people.find((candidate) => candidate.userId === value.userId)
    : undefined
  const department = value.departmentId
    ? assignees?.departments.find(
        (candidate) => candidate.id === value.departmentId
      )
    : undefined
  const selected =
    person?.name ??
    department?.name ??
    (value.userId || value.departmentId
      ? (fallbackName ?? t("helpAdmin.ownerUnknown"))
      : null)
  const Icon = value.departmentId
    ? Building2
    : value.userId
      ? UserRound
      : UserRoundX

  return (
    <Select
      disabled={disabled}
      onValueChange={(next) => {
        if (typeof next === "string") onChange(decode(next))
      }}
      value={encode(value)}
    >
      <SelectTrigger aria-label={label} className={className ?? "h-9 w-full"}>
        <SelectValue>
          <span className="flex min-w-0 items-center gap-2">
            {person ? (
              <UserAvatar
                avatarUrl={person.avatarUrl}
                className="size-5 text-[9px]"
                name={person.name}
              />
            ) : (
              <Icon
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
            )}
            <span
              className={`truncate ${selected ? "" : "text-muted-foreground"}`}
            >
              {selected ?? noneLabel}
            </span>
          </span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={none}>
          <UserRoundX
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
          {noneLabel}
        </SelectItem>
        {assignees?.people.length ? (
          <>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>{t("helpAdmin.ownerPeople")}</SelectLabel>
              {assignees.people.map((candidate) => (
                <SelectItem
                  key={candidate.userId}
                  label={candidate.name}
                  value={`person:${candidate.userId}`}
                >
                  <PersonIdentity
                    avatarUrl={candidate.avatarUrl}
                    email={candidate.email}
                    name={candidate.name}
                    size="sm"
                    userId={candidate.userId}
                  />
                </SelectItem>
              ))}
            </SelectGroup>
          </>
        ) : null}
        {assignees?.departments.length ? (
          <>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>{t("helpAdmin.ownerDepartments")}</SelectLabel>
              {assignees.departments.map((candidate) => (
                <SelectItem
                  key={candidate.id}
                  value={`department:${candidate.id}`}
                >
                  <Building2
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  <span className="min-w-0 truncate">{candidate.name}</span>
                </SelectItem>
              ))}
            </SelectGroup>
          </>
        ) : null}
      </SelectContent>
    </Select>
  )
}
