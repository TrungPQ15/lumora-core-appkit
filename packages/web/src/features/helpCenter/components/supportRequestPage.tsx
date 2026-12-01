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
  useCloseSupportTicketMutation,
  useMySupportTicketQuery,
  useReplySupportTicketMutation,
} from "@trungpq15/lumora-core-web/features/helpCenter/api/helpCenterApi"
import { TicketThread } from "@trungpq15/lumora-core-web/features/helpCenter/components/ticketThread"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** A learner's own support request. */
export function SupportRequestPage({
  ticketId,
}: Readonly<{ ticketId: string }>) {
  const { t } = useLocale()
  const ticket = useMySupportTicketQuery(ticketId)
  const [reply, replyState] = useReplySupportTicketMutation()
  const [close, closeState] = useCloseSupportTicketMutation()
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="w-full space-y-4">
      <PageHeading
        title={ticket.currentData?.subject ?? t("help.tabRequests")}
      />
      <Button
        nativeButton={false}
        render={<Link href="/help?tab=requests" />}
        className="-ml-2 text-muted-foreground"
        size="sm"
        variant="ghost"
      >
        <ArrowLeft aria-hidden="true" />
        {t("help.backToRequests")}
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
          isSending={replyState.isLoading}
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
              await reply({ ticketId, body }).unwrap()
              return true
            } catch (reason: unknown) {
              setError(getApiErrorMessage(reason, t("help.sendFailed")))
              return false
            }
          }}
          supportView={false}
          ticket={ticket.currentData}
        />
      ) : null}
    </div>
  )
}
