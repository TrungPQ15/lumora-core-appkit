"use client"

import { useRouter } from "next/navigation"
import {
  FolderTree,
  LifeBuoy,
  LogOut,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react"
import {
  Badge,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import { useSignOut } from "@trungpq15/lumora-core-web/features/auth"
import { PermissionCode } from "@trungpq15/lumora-core-web/features/accessControl"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useGetDepartmentUserPathsQuery } from "@trungpq15/lumora-core-web/features/departments/api/departmentApi"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { UserAvatar } from "@trungpq15/lumora-core-web/shared/components/userAvatar"

const entries: readonly {
  href: string
  label: MessageKey
  icon: LucideIcon
  permission: string
}[] = [
  {
    href: "/settings?section=account",
    label: "shell.accountSettings",
    icon: UserRound,
    permission: PermissionCode.SettingsView,
  },
  {
    href: "/settings?section=security",
    label: "settings.security",
    icon: ShieldCheck,
    permission: PermissionCode.SettingsView,
  },
  {
    href: "/help",
    label: "nav.help",
    icon: LifeBuoy,
    permission: PermissionCode.HelpCenterView,
  },
]

/** The signed-in person at the top right: who they are (with their department), their profile and settings, and signing out. */
export function WorkspaceUserMenu({
  userId,
  name,
  email,
  roles,
  avatarUrl,
  permissions,
}: Readonly<{
  userId: string
  name: string
  email: string
  roles: readonly string[]
  avatarUrl?: string | null
  permissions: ReadonlySet<string>
}>) {
  const { t } = useLocale()
  const router = useRouter()
  const { signOut, isSigningOut } = useSignOut()
  const links = entries.filter((entry) => permissions.has(entry.permission))
  const departmentPaths = useGetDepartmentUserPathsQuery([userId], {
    skip: !permissions.has(PermissionCode.DepartmentView),
  })
  const departments = departmentPaths.data?.[userId] ?? []

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${t("shell.accountMenu")}: ${name}`}
        className="grid size-9 shrink-0 place-items-center rounded-full outline-none transition-shadow hover:ring-2 hover:ring-border focus-visible:ring-2 focus-visible:ring-ring data-[popup-open]:ring-2 data-[popup-open]:ring-ring/60"
        title={name}
      >
        <UserAvatar
          avatarUrl={avatarUrl}
          className="size-8 text-[11px]"
          name={name}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 p-1.5" sideOffset={8}>
        {/* Base UI menu labels must sit inside a group; outside one, opening the menu throws. */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center gap-3 px-2 py-2 font-normal">
            <UserAvatar
              avatarUrl={avatarUrl}
              className="size-10 text-sm"
              name={name}
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-foreground">
                {name}
              </span>
              {email !== name ? (
                <span className="block truncate text-xs text-muted-foreground">
                  {email}
                </span>
              ) : null}
              {departments.length > 0 ? (
                <span
                  className="mt-0.5 flex min-w-0 items-center gap-1 text-xs text-muted-foreground"
                  title={t("shell.department")}
                >
                  <FolderTree aria-hidden="true" className="size-3 shrink-0" />
                  <span className="truncate">
                    <span className="sr-only">{t("shell.department")}: </span>
                    {departments
                      .map((path) => path.split(".").join(" › "))
                      .join(", ")}
                  </span>
                </span>
              ) : null}
              <span className="mt-1 flex flex-wrap gap-1">
                {(roles.length > 0 ? roles : [t("shell.roleUnavailable")]).map(
                  (role) => (
                    <Badge
                      className="h-5 px-1.5 text-[10px]"
                      key={role}
                      variant="secondary"
                    >
                      {role}
                    </Badge>
                  )
                )}
              </span>
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        {links.length > 0 ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {links.map(({ href, label, icon: Icon }) => (
                <DropdownMenuItem
                  className="gap-2.5 px-2 py-1.5"
                  key={href}
                  onClick={() => router.push(href)}
                >
                  <Icon aria-hidden="true" className="text-muted-foreground" />
                  {t(label)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </>
        ) : null}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="gap-2.5 px-2 py-1.5"
          disabled={isSigningOut}
          onClick={() => void signOut()}
          variant="destructive"
        >
          <LogOut aria-hidden="true" />
          {t("shell.signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
