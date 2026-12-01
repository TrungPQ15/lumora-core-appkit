"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import {
  Alert,
  AlertDescription,
  Button,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useAnswerSupportTicketMutation,
  useAssignSupportTicketMutation,
  useCloseSupportQueueTicketMutation,
  useSupportAssigneesQuery,
  useSupportQueueTicketQuery,
} from "@trungpq15/lumora-core-web/features/helpCenter/api/helpCenterApi"
import { SupportOwnerSelect } from "@trungpq15/lumora-core-web/features/helpCenter/components/admin/supportOwnerSelect"
import { TicketThread } from "@trungpq15/lumora-core-web/features/helpCenter/components/ticketThread"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

/** The support team's view of one request. */
export function SupportQueueTicketPage({
  ticketId,
}: Readonly<{ ticketId: string }>) {
  const { t } = useLocale()
  const ticket = useSupportQueueTicketQuery(ticketId)
  const [answer, answerState] = useAnswerSupportTicketMutation()
  const [close, closeState] = useCloseSupportQueueTicketMutation()
  const [error, setError] = useState<string | null>(null)
  const assignees = useSupportAssigneesQuery()
  const [assign, assignState] = useAssignSupportTicketMutation()
  const current = ticket.currentData?.owner

  return (
    <div className="w-full space-y-4">
      <PageHeading title={ticket.currentData?.subject ?? t("nav.helpAdmin")} />
      <Button
        nativeButton={false}
        render={<Link href="/admin/help" />}
        className="-ml-2 text-muted-foreground"
        size="sm"
        variant="ghost"
      >
        <ArrowLeft aria-hidden="true" />
        {t("helpAdmin.backToQueue")}
      </Button>
      {ticket.isLoading ? (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
          <Skeleton className="h-96 w-full rounded-xl" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      ) : null}
      {ticket.isError ? (
        <Alert role="alert" variant="destructive">
          <AlertDescription className="flex flex-wrap items-center gap-3">
            {getApiErrorMessage(ticket.error, t("help.requestMissing"))}
            <Button
              onClick={() => void ticket.refetch()}
              size="sm"
              variant="outline"
            >
              {t("help.retry")}
            </Button>
          </AlertDescription>
        </Alert>
      ) : null}
      {ticket.currentData ? (
        <TicketThread
          error={error}
          isClosing={closeState.isLoading}
          isSending={answerState.isLoading}
          owner={
            <SupportOwnerSelect
              assignees={assignees.currentData}
              disabled={assignState.isLoading || assignees.isLoading}
              fallbackName={current?.name}
              label={t("helpAdmin.owner")}
              noneLabel={t("helpAdmin.unassigned")}
              onChange={(choice) => {
                assign({ ticketId, ...choice })
                  .unwrap()
                  .then(() =>
                    notify.success(
                      choice.userId || choice.departmentId
                        ? t("helpAdmin.assigned")
                        : t("helpAdmin.unassignedDone")
                    )
                  )
                  .catch((reason: unknown) =>
                    notify.error(
                      getApiErrorMessage(reason, t("helpAdmin.assignFailed"))
                    )
                  )
              }}
              value={{
                userId: current?.kind === "person" ? current.id : null,
                departmentId:
                  current?.kind === "department" ? current.id : null,
              }}
            />
          }
          onClose={() => {
            setError(null)
            close(ticketId)
              .unwrap()
              .catch((reason: unknown) =>
                setError(getApiErrorMessage(reason, t("help.sendFailed")))
              )
          }}
          onReply={async (body) => {
            setError(null)
            try {
              await answer({ ticketId, body }).unwrap()
              return true
            } catch (reason: unknown) {
              setError(getApiErrorMessage(reason, t("help.sendFailed")))
              return false
            }
          }}
          supportView
          ticket={ticket.currentData}
        />
      ) : null}
    </div>
  )
}
