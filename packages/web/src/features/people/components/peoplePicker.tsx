"use client"

import { Building2 } from "lucide-react"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@trungpq15/lumora-core-web/components/controls"
import { UserAvatar } from "@trungpq15/lumora-core-web/shared/components/userAvatar"

/** One entry of a people picker: a person or a whole department. */
export type PeoplePickerOption = Readonly<{
  key: string
  kind: "person" | "department"
  id: string
  label: string
  /** Email for a person, member count for a department. */
  detail: string
  avatarUrl?: string | null
  /** A short warning next to the entry, for example the department a person would leave. */
  note?: string
}>

export function personOption(
  person: Readonly<{
    userId: string
    email: string
    fullName?: string | null
    avatarUrl?: string | null
  }>,
  note?: string
): PeoplePickerOption {
  return {
    key: `p:${person.userId}`,
    kind: "person",
    id: person.userId,
    label: person.fullName?.trim() || person.email,
    detail: person.email,
    avatarUrl: person.avatarUrl,
    note,
  }
}

export function departmentOption(
  department: Readonly<{ departmentId: string; name: string }>,
  detail: string
): PeoplePickerOption {
  return {
    key: `d:${department.departmentId}`,
    kind: "department",
    id: department.departmentId,
    label: department.name,
    detail,
  }
}

function Mark({
  option,
  size,
}: Readonly<{ option: PeoplePickerOption; size: "chip" | "item" }>) {
  const box = size === "chip" ? "size-4" : "size-6"
  return option.kind === "department" ? (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-muted text-muted-foreground ${box}`}
    >
      <Building2 className={size === "chip" ? "size-2.5" : "size-3.5"} />
    </span>
  ) : (
    <UserAvatar
      avatarUrl={option.avatarUrl}
      className={`${box} ${size === "chip" ? "text-[7px]" : "text-[9px]"}`}
      name={option.label}
    />
  )
}

/**
 * Pick several people and departments at once (2026-11-27, one look everywhere: ontology sharing, agent members,
 * department members, tenant members). Search as you type; the chosen ones show as chips. The caller loads the
 * options for the search and decides what "add" means.
 */
export function PeoplePicker({
  id,
  options,
  selected,
  onSelectedChange,
  search,
  onSearchChange,
  placeholder,
  emptyLabel,
  className = "",
}: Readonly<{
  id: string
  options: readonly PeoplePickerOption[]
  selected: readonly PeoplePickerOption[]
  onSelectedChange: (selected: PeoplePickerOption[]) => void
  search: string
  onSearchChange: (search: string) => void
  placeholder: string
  /** Shown when nothing matches (or while loading). */
  emptyLabel: string
  className?: string
}>) {
  const anchor = useComboboxAnchor()
  return (
    <Combobox
      filter={null}
      inputValue={search}
      isItemEqualToValue={(
        item: PeoplePickerOption,
        value: PeoplePickerOption
      ) => item.key === value.key}
      itemToStringLabel={(item: PeoplePickerOption) => item.label}
      items={[...options]}
      multiple
      onInputValueChange={onSearchChange}
      onValueChange={(value: PeoplePickerOption[]) => onSelectedChange(value)}
      value={[...selected]}
    >
      <ComboboxChips className={`min-h-10 w-full ${className}`} ref={anchor}>
        <ComboboxValue>
          {(values: PeoplePickerOption[]) =>
            values.map((value) => (
              <ComboboxChip aria-label={value.label} key={value.key}>
                <Mark option={value} size="chip" />
                {value.label}
              </ComboboxChip>
            ))
          }
        </ComboboxValue>
        <ComboboxChipsInput
          id={id}
          placeholder={selected.length ? "" : placeholder}
        />
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>{emptyLabel}</ComboboxEmpty>
        <ComboboxList>
          {(option: PeoplePickerOption) => (
            <ComboboxItem key={option.key} value={option}>
              <Mark option={option} size="item" />
              <span className="min-w-0 flex-1 truncate">{option.label}</span>
              {option.note ? (
                <span className="shrink-0 truncate rounded-sm bg-warning/15 px-1.5 text-[11px] text-warning-foreground">
                  {option.note}
                </span>
              ) : null}
              <span className="max-w-[45%] shrink-0 truncate text-xs text-muted-foreground">
                {option.detail}
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

/** A department as a row of an access table: its icon, name and member count. */
export function DepartmentIdentity({
  name,
  detail,
}: Readonly<{ name: string; detail: string }>) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <span
        aria-hidden="true"
        className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground"
      >
        <Building2 className="size-3.5" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium text-foreground">
          {name}
        </span>
        <span className="block truncate text-xs text-muted-foreground">
          {detail}
        </span>
      </span>
    </span>
  )
}

/**
 * One person chosen from a search (2026-12-07): the single-choice sibling of {@link PeoplePicker}. Only people the
 * caller offers can be chosen, so a mistyped address never reaches the server.
 */
export function PersonSelect({
  id,
  options,
  selected,
  onSelectedChange,
  search,
  onSearchChange,
  placeholder,
  emptyLabel,
  className = "",
}: Readonly<{
  id: string
  options: readonly PeoplePickerOption[]
  selected: PeoplePickerOption | null
  onSelectedChange: (selected: PeoplePickerOption | null) => void
  search: string
  onSearchChange: (search: string) => void
  placeholder: string
  /** Shown when nothing matches (or while loading). */
  emptyLabel: string
  className?: string
}>) {
  return (
    <Combobox
      filter={null}
      inputValue={search}
      isItemEqualToValue={(
        item: PeoplePickerOption,
        value: PeoplePickerOption
      ) => item.key === value.key}
      itemToStringLabel={(item: PeoplePickerOption) =>
        item.label === item.detail
          ? item.label
          : `${item.label} (${item.detail})`
      }
      items={[...options]}
      onInputValueChange={onSearchChange}
      onValueChange={(value: PeoplePickerOption | null) =>
        onSelectedChange(value)
      }
      value={selected}
    >
      <ComboboxInput
        className={`h-10 w-full ${className}`}
        id={id}
        placeholder={placeholder}
        showClear={selected !== null}
      />
      <ComboboxContent>
        <ComboboxEmpty>{emptyLabel}</ComboboxEmpty>
        <ComboboxList>
          {(option: PeoplePickerOption) => (
            <ComboboxItem key={option.key} value={option}>
              <Mark option={option} size="item" />
              <span className="min-w-0 flex-1 truncate">{option.label}</span>
              <span className="max-w-[50%] shrink-0 truncate text-xs text-muted-foreground">
                {option.detail}
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
