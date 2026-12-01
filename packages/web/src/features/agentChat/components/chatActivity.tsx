"use client"

import { CodeBlock } from "@trungpq15/lumora-core-web/features/agentChat/components/codeBlock"
import { useMemo } from "react"
import {
  AgentRunStepStatus,
  type AgentActivity as AgentActivityState,
  type AgentActivityStep,
} from "@trungpq15/lumora-ai-sdk"
import {
  AgentActivity,
  AgentStepDetails,
  type AgentActivityLabels,
} from "@trungpq15/lumora-ai-ui"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  useGetChatRunQuery,
  useGetGroupAgentRunQuery,
  useListChatAgentsQuery,
} from "@trungpq15/lumora-core-web/features/agentChat/api/agentChatApi"
import { shownSteps } from "@trungpq15/lumora-core-web/features/agentChat/model/activityDisplay"
import { AssistantMarkdown } from "@trungpq15/lumora-core-web/features/agentChat/components/assistantMarkdown"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

type ChatActivityProps = Readonly<{
  agentId: string
  /** Needed to load step details; details are hidden until the reply belongs to a saved conversation. */
  sessionId: string | null
  activity: AgentActivityState
  live?: boolean
  /** A group member's reply: details load through its group conversation instead of a chat thread. */
  group?: Readonly<{ groupId: string; conversationId: string }>
  /** Spacing around the block; nothing at all is rendered when there is nothing to show. */
  className?: string
}>

/**
 * The reply's reasoning and LumoraOntology calls, with details loaded from the run trace on demand; an agent can leave the
 * calls out of the chat.
 */
export function ChatActivity({
  agentId,
  sessionId,
  activity,
  live = false,
  group,
  className,
}: ChatActivityProps) {
  const { t } = useLocale()
  const labels = useMemo<AgentActivityLabels>(
    () => ({
      thinking: t("chat.activity.thinking"),
      thoughtFor: (seconds) =>
        fillMessage(t("chat.activity.thoughtFor"), { seconds }),
      activity: t("chat.activity.title"),
      ontology: "LumoraOntology",
      ranIn: (duration) => fillMessage(t("chat.activity.ranIn"), { duration }),
      showDetails: t("chat.activity.showDetails"),
      hideDetails: t("chat.activity.hideDetails"),
      status: {
        [AgentRunStepStatus.Running]: t("chat.activity.status.running"),
        [AgentRunStepStatus.Succeeded]: t("chat.activity.status.succeeded"),
        [AgentRunStepStatus.Failed]: t("chat.activity.status.failed"),
        [AgentRunStepStatus.Cancelled]: t("chat.activity.status.cancelled"),
      },
    }),
    [t]
  )
  const agent = useListChatAgentsQuery().data?.find(
    (item) => item.id === agentId
  )
  const steps = shownSteps(activity.steps, agent)
  const runId = activity.runId
  const canLoadDetails = !live && Boolean((sessionId || group) && runId)

  if (steps.length === 0) return null

  return (
    <div className={className}>
      <AgentActivity
        activity={{ ...activity, steps }}
        labels={labels}
        live={live}
        renderReasoning={(text) => <AssistantMarkdown content={text} />}
        renderStepDetails={
          canLoadDetails
            ? (step) => (
                <ChatActivityStepDetails
                  agentId={agentId}
                  group={group}
                  runId={runId!}
                  sessionId={sessionId}
                  step={step}
                />
              )
            : undefined
        }
      />
    </div>
  )
}

function ChatActivityStepDetails({
  agentId,
  sessionId,
  runId,
  step,
  group,
}: Readonly<{
  agentId: string
  sessionId: string | null
  runId: string
  step: AgentActivityStep
  group?: Readonly<{ groupId: string; conversationId: string }>
}>) {
  const { t } = useLocale()
  const chatQuery = useGetChatRunQuery(
    !group && sessionId ? { agentId, sessionId, runId } : skipToken
  )
  const groupQuery = useGetGroupAgentRunQuery(
    group ? { ...group, runId } : skipToken
  )
  const query = group ? groupQuery : chatQuery
  if (query.isLoading)
    return (
      <p className="text-xs text-muted-foreground" role="status">
        {t("chat.activity.loadingDetails")}
      </p>
    )
  if (query.isError)
    return (
      <p className="text-xs text-destructive" role="alert">
        {getApiErrorMessage(query.error, t("chat.activity.detailsFailed"))}
      </p>
    )
  const detail = query.data?.steps.find((item) => item.id === step.id)
  if (!detail) return null
  return (
    <AgentStepDetails
      errorCode={detail.errorCode}
      input={detail.input}
      labels={{
        input: t("chat.activity.input"),
        code: t("chat.activity.code"),
        output: t("chat.activity.output"),
        error: t("chat.activity.error"),
      }}
      name={detail.name}
      output={detail.output}
      // The code the agent ran is Python (files.analyze); highlighted like code in answers.
      renderCode={(code) => <CodeBlock code={code} language="python" />}
    />
  )
}
