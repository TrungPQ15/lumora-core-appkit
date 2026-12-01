"use client"

import { useState } from "react"
import { ActionProposalCard } from "@trungpq15/lumora-ai-ui"
import {
  OntologyActionProposalStatus,
  type ActionProposal,
} from "@trungpq15/lumora-ai-sdk"
import {
  useConfirmActionProposalMutation,
  useRefreshActionProposalMutation,
  useRejectActionProposalMutation,
} from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

/** An agent's proposed action in the conversation; the user confirms or rejects it here. */
/** `onDecided` (direct chat, Phase 16): called once the person confirmed or rejected, so the agent can continue. */
export function ChatActionProposal({
  proposal: initial,
  onDecided,
}: Readonly<{
  proposal: ActionProposal
  onDecided?: (proposal: ActionProposal) => void
}>) {
  const { t } = useLocale()
  const [proposal, setProposal] = useState(initial)
  const [error, setError] = useState<string | null>(null)
  const [confirm, confirmState] = useConfirmActionProposalMutation()
  const [reject, rejectState] = useRejectActionProposalMutation()
  const [refresh] = useRefreshActionProposalMutation()
  const busy = confirmState.isLoading || rejectState.isLoading

  async function decide(
    action: () => Promise<ActionProposal | null | undefined>
  ) {
    setError(null)
    try {
      const next = await action()
      if (next) setProposal(next)
      if (next && next.status !== OntologyActionProposalStatus.Pending)
        onDecided?.(next)
    } catch (failure: unknown) {
      setError(getApiErrorMessage(failure, t("chat.action.failed")))
      // A failed confirmation may have closed the proposal (for example its criteria no longer hold).
      const latest = await refresh(proposal.id)
        .unwrap()
        .catch(() => null)
      if (latest) setProposal(latest)
    }
  }

  const detail =
    proposal.status === OntologyActionProposalStatus.Applied &&
    proposal.decidedByName
      ? fillMessage(t("chat.action.appliedBy"), {
          name: proposal.decidedByName,
        })
      : proposal.status === OntologyActionProposalStatus.Rejected &&
          proposal.decidedByName
        ? fillMessage(t("chat.action.rejectedBy"), {
            name: proposal.decidedByName,
          })
        : undefined

  return (
    <ActionProposalCard
      busy={busy}
      detail={detail}
      error={error}
      labels={{
        proposedAction: t("chat.action.proposed"),
        confirm: t("chat.action.confirm"),
        approve: t("chat.action.approve"),
        reject: t("chat.action.reject"),
        withdraw: t("chat.action.withdraw"),
        waitingForYou: t("chat.action.waitingForYou"),
        waitingForOwner: t("chat.action.waitingForOwner"),
        status: {
          [OntologyActionProposalStatus.Pending]: t(
            "ontology.actions.status.Pending"
          ),
          [OntologyActionProposalStatus.Applied]: t(
            "ontology.actions.status.Applied"
          ),
          [OntologyActionProposalStatus.Rejected]: t(
            "ontology.actions.status.Rejected"
          ),
          [OntologyActionProposalStatus.Expired]: t(
            "ontology.actions.status.Expired"
          ),
          [OntologyActionProposalStatus.Failed]: t(
            "ontology.actions.status.Failed"
          ),
          [OntologyActionProposalStatus.Cancelled]: t(
            "ontology.actions.status.Cancelled"
          ),
        },
      }}
      onConfirm={(item) =>
        void decide(async () => (await confirm(item).unwrap()).proposal)
      }
      onReject={(item) => void decide(() => reject(item).unwrap())}
      proposal={proposal}
    />
  )
}
