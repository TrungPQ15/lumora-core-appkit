"use client"

import { MailPlus, UsersRound } from "lucide-react"
import { useSearchParams } from "next/navigation"
import {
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
import { useLumoraProduct } from "@trungpq15/lumora-core-web/features/product/lumoraProductContext"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  accountsView,
  invitationsView,
  parseUsersView,
  usersViewHref,
} from "../model/usersViewParams"
import { AllUsersPanel } from "./allUsersPanel"
import { InvitationsPanel } from "./invitationsPanel"

/** Keeps the address in step with the view and filters without navigating, so Back returns to the same list. */
function replaceAddress(href: string) {
  window.history.replaceState(null, "", href)
}

/** Every account, plus the views the product adds (for example the learners of Lumora Language). */
export function UserManagementPage() {
  const { t } = useLocale()
  const session = useAuthSession()
  const searchParams = useSearchParams()
  const productViews = [...(useLumoraProduct().userManagement?.views ?? [])]
    .filter((view) =>
      view.requiredPermissions.every((permission) =>
        hasPermission(session, permission)
      )
    )
    .sort((left, right) => left.order - right.order)
  // Invitations belong to the current workspace and need the right to invite.
  const canManageInvitations =
    hasPermission(session, PermissionCode.UserManage) &&
    Boolean(session?.tenantId)
  const knownViews = [
    ...(canManageInvitations ? [invitationsView] : []),
    ...productViews.map((view) => view.id),
  ]
  const activeView = parseUsersView(searchParams, knownViews)

  // A new view always starts from its defaults; the address may not have reached this render yet.
  function showView(view: string) {
    replaceAddress(usersViewHref(view))
  }

  const tabs = knownViews.length > 0
  const accounts = <AllUsersPanel />

  return (
    <>
      <PageHeading description={t("users.subtitle")} title={t("users.title")} />
      {tabs ? (
        <Tabs
          className="gap-4"
          onValueChange={(value) => {
            if (typeof value === "string") showView(value)
          }}
          value={activeView}
        >
          <TabsList
            aria-label={t("users.views")}
            className="h-10 w-full max-w-full shrink-0 overflow-x-auto sm:w-fit"
          >
            <TabsTrigger
              className="gap-1.5 px-2.5 text-[13px] sm:gap-2 sm:px-4 sm:text-sm"
              value={accountsView}
            >
              <UsersRound aria-hidden="true" />
              {t("users.view.accounts")}
            </TabsTrigger>
            {canManageInvitations ? (
              <TabsTrigger
                className="gap-1.5 px-2.5 text-[13px] sm:gap-2 sm:px-4 sm:text-sm"
                value={invitationsView}
              >
                <MailPlus aria-hidden="true" />
                {t("invitations.tab")}
              </TabsTrigger>
            ) : null}
            {productViews.map(({ id, label, icon: Icon }) => (
              <TabsTrigger
                className="gap-1.5 px-2.5 text-[13px] sm:gap-2 sm:px-4 sm:text-sm"
                key={id}
                value={id}
              >
                <Icon aria-hidden="true" />
                {t(label)}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={accountsView}>{accounts}</TabsContent>
          {canManageInvitations ? (
            <TabsContent value={invitationsView}>
              <InvitationsPanel />
            </TabsContent>
          ) : null}
          {productViews.map(({ id, Panel }) => (
            <TabsContent key={id} value={id}>
              <Panel
                params={new URLSearchParams(searchParams.toString())}
                replace={(next) => replaceAddress(usersViewHref(id, next))}
              />
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        accounts
      )}
    </>
  )
}
