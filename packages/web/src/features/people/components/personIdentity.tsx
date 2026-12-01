"use client"

import { usePersonDepartments } from "@trungpq15/lumora-core-web/features/people/components/personDepartmentsProvider"
import { personSublineText } from "@trungpq15/lumora-core-web/features/people/model/personText"
import { UserAvatar } from "@trungpq15/lumora-core-web/shared/components/userAvatar"

type PersonIdentityProps = Readonly<{
  userId?: string | null
  name: string
  email: string
  avatarUrl?: string | null
  /** "sm" for dense lists (agent members), "md" for lists, "lg" for a profile header. */
  size?: "sm" | "md" | "lg"
  /** The name's element; a profile header passes "h2". */
  nameAs?: "span" | "h2"
  /** False where the person belongs to another workspace (their departments here would mislead). */
  showDepartments?: boolean
  avatar?: boolean
  className?: string
}>

const sizes = {
  sm: {
    gap: "gap-2.5",
    avatar: "size-7 text-[10px]",
    name: "text-xs font-medium",
    subline: "text-[11px]",
  },
  md: {
    gap: "gap-2.5",
    avatar: "size-8 text-[11px]",
    name: "text-sm font-medium",
    subline: "text-xs",
  },
  lg: {
    gap: "gap-4",
    avatar: "size-12 text-base",
    name: "text-lg leading-6 font-semibold",
    subline: "text-sm",
  },
} as const

/**
 * How a person appears in every list: avatar, name, and "departments | email" underneath. Change the look here and
 * every people list follows.
 */
export function PersonIdentity({
  userId,
  name,
  email,
  avatarUrl,
  size = "md",
  showDepartments = true,
  avatar = true,
  nameAs: Name = "span",
  className = "",
}: PersonIdentityProps) {
  const departments = usePersonDepartments(showDepartments ? userId : null)
  const hasDepartments = Boolean(departments && departments.length > 0)
  // A person without a name is shown by email already; the line then only adds their departments.
  const repeatsEmail = name === email
  const subline = repeatsEmail
    ? hasDepartments
      ? departments!.join(", ")
      : null
    : personSublineText(email, departments)
  const look = sizes[size]
  return (
    <span className={`flex min-w-0 items-center ${look.gap} ${className}`}>
      {avatar ? (
        <UserAvatar avatarUrl={avatarUrl} className={look.avatar} name={name} />
      ) : null}
      <span className="min-w-0">
        <Name className={`block truncate text-foreground ${look.name}`}>
          {name}
        </Name>
        {subline ? (
          <span
            className={`block truncate text-muted-foreground ${look.subline}`}
            title={subline}
          >
            {hasDepartments ? (
              <span className="font-medium text-foreground/75">
                {departments!.join(", ")}
              </span>
            ) : null}
            {hasDepartments && !repeatsEmail ? " | " : null}
            {repeatsEmail ? null : email}
          </span>
        ) : null}
      </span>
    </span>
  )
}

/** The same "departments | email" text where only plain text fits (select options, one-line descriptions). */
export function PersonSublineText({
  userId,
  email,
}: Readonly<{ userId?: string | null; email: string }>) {
  return <>{personSublineText(email, usePersonDepartments(userId))}</>
}
