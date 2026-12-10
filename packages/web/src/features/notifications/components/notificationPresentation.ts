import {
  Bell,
  BookOpenText,
  Bot,
  ClipboardCheck,
  LifeBuoy,
  ShieldCheck,
} from "lucide-react"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import type { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  NotificationType,
  notificationPreviewSize,
  type NotificationResponse,
} from "@trungpq15/lumora-core-web/features/notifications/model/notificationContracts"

type Translate = ReturnType<typeof useLocale>["t"]

export function getNotificationIcon(type: NotificationType) {
  if (type === NotificationType.Agent) return Bot
  if (type === NotificationType.Security) return ShieldCheck
  if (type === NotificationType.Learning) return BookOpenText
  if (type === NotificationType.Support) return LifeBuoy
  if (type === NotificationType.Approval) return ClipboardCheck
  return Bell
}

export function getNotificationText(
  notification: NotificationResponse,
  t: Translate
) {
  if (notification.type === NotificationType.Welcome) {
    return {
      title: t("notifications.welcomeTitle"),
      body: t("notifications.welcomeBody"),
    }
  }
  const data = notification.data
  // For the people who handle support: a new request, the requester's follow-up, or a request given to them.
  if (
    notification.type === NotificationType.Support &&
    data?.kind &&
    data.kind in supportMessages
  ) {
    const messages = supportMessages[data.kind as keyof typeof supportMessages]
    const values = {
      person: data.person || t("help.requester"),
      subject: data.subject ?? notification.title,
      message: notification.body,
    }
    return {
      title: fillMessage(t(messages.title), values),
      body: fillMessage(t(messages.body), values),
    }
  }
  // A messaging-channel customer handed to a person (2026-12-07); the body is the customer's own words.
  if (
    notification.type === NotificationType.Support &&
    data?.kind === "customerHandoff"
  ) {
    return {
      title: fillMessage(t("notifications.customerHandoffTitle"), {
        customer:
          data.customer ||
          fillMessage(t("inbox.customerFallback"), {
            app: data.app ?? "",
            ref: data.customerRef ?? "",
          }),
        channel: data.channel ?? "",
      }),
      body: notification.body,
    }
  }
  // A customer connected their Facebook Page through a connect link (2026-12-10).
  if (data?.kind === "channelConnected") {
    return {
      title: fillMessage(t("notifications.channelConnectedTitle"), {
        page: data.page || notification.body,
        agent: data.agent ?? "",
      }),
      body: notification.body,
    }
  }
  // The body of a support notification is the learner's own request subject.
  if (notification.type === NotificationType.Support) {
    return { title: t("notifications.supportTitle"), body: notification.body }
  }
  // Action approvals are worded here from their values, so they follow the user's language.
  if (
    notification.type === NotificationType.Approval &&
    data?.kind &&
    data.kind in approvalMessages
  ) {
    const messages =
      approvalMessages[data.kind as keyof typeof approvalMessages]
    const values = {
      summary: data.summary ?? "",
      pack: data.pack ?? "",
      person: data.person ?? "",
    }
    return {
      title: fillMessage(t(messages.title), values),
      body: fillMessage(t(messages.body), values),
    }
  }
  return { title: notification.title, body: notification.body }
}

const supportMessages = {
  supportRequested: {
    title: "notifications.supportRequestedTitle",
    body: "notifications.supportMessageBody",
  },
  supportRequesterReplied: {
    title: "notifications.supportRepliedTitle",
    body: "notifications.supportMessageBody",
  },
  supportAssigned: {
    title: "notifications.supportAssignedTitle",
    body: "notifications.supportAssignedBody",
  },
} as const

const approvalMessages = {
  approvalRequested: {
    title: "notifications.approvalRequestedTitle",
    body: "notifications.approvalRequestedBody",
  },
  approvalApproved: {
    title: "notifications.approvalApprovedTitle",
    body: "notifications.approvalApprovedBody",
  },
  approvalRejected: {
    title: "notifications.approvalRejectedTitle",
    body: "notifications.approvalRejectedBody",
  },
} as const

export function formatNotificationDate(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}

export function notificationPreviewHasMore(totalCount: number) {
  return totalCount > notificationPreviewSize
}
