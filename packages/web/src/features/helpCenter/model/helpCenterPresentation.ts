import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { HelpCategory, SupportTicketStatus } from "./helpCenterContracts"

export const helpCategoryLabels: Record<HelpCategory, MessageKey> = {
  [HelpCategory.GettingStarted]: "help.categoryGettingStarted",
  [HelpCategory.Learning]: "help.categoryLearning",
  [HelpCategory.AiTutors]: "help.categoryAiTutors",
  [HelpCategory.Billing]: "help.categoryBilling",
  [HelpCategory.Account]: "help.categoryAccount",
  [HelpCategory.Schools]: "help.categorySchools",
}

export const ticketStatusViews: Record<
  SupportTicketStatus,
  { label: MessageKey; variant: "warning" | "success" | "muted" }
> = {
  [SupportTicketStatus.Open]: { label: "help.statusOpen", variant: "warning" },
  [SupportTicketStatus.Answered]: {
    label: "help.statusAnswered",
    variant: "success",
  },
  [SupportTicketStatus.Closed]: {
    label: "help.statusClosed",
    variant: "muted",
  },
}
