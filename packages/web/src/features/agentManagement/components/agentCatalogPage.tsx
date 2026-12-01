"use client"

import { useId, useState, type ReactNode, type SubmitEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  Archive,
  AlertCircle,
  AudioLines,
  BookOpen,
  History,
  FlaskConical,
  Globe,
  Lock,
  MessageSquareText,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  Trash2,
  UsersRound,
} from "lucide-react"
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import { AgentVoicePriceFields } from "@trungpq15/lumora-core-web/features/agentManagement/components/agentVoicePriceFields"
import {
  toVoicePriceDraft,
  toVoicePrices,
  type VoicePriceDraft,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentVoicePrices"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import {
  useArchiveAgentMutation,
  useDeleteAgentMutation,
  useGetAgentQuery,
  useListAgentsQuery,
  useProvisionAgentMutation,
  usePublishAgentMutation,
} from "@trungpq15/lumora-core-web/features/agentManagement/api/agentManagementApi"
import {
  AgentInteractionMode,
  AgentStatus,
  AgentVisibility,
  type AgentId,
  type AgentListItemResponse,
  type AgentProvisionRequest,
} from "@trungpq15/lumora-core-web/features/agentManagement/model/agentContracts"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { FilterTabs } from "@trungpq15/lumora-core-web/shared/components/filterTabs"
import {
  RowActionsMenu,
  type RowAction,
} from "@trungpq15/lumora-core-web/shared/components/rowActionsMenu"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { AgentStatusBadge } from "@trungpq15/lumora-ai-ui"
import { useAgentRights } from "@trungpq15/lumora-core-web/features/agentManagement/model/agentRights"
import { visibilityLabels } from "./agentEditorForm"
import { AgentRestoreDialog } from "./agentRestoreDialog"

const statusLabels: Record<AgentStatus, MessageKey> = {
  [AgentStatus.Draft]: "agents.draft",
  [AgentStatus.Provisioning]: "agents.provisioning",
  [AgentStatus.Ready]: "agents.ready",
  [AgentStatus.Published]: "agents.published",
  [AgentStatus.Archived]: "agents.archived",
  [AgentStatus.Failed]: "agents.failed",
}

type RetryStateProps = Readonly<{
  message: string
  retryLabel: string
  onRetry: () => void
  isRetrying: boolean
}>

function ErrorState({
  message,
  retryLabel,
  onRetry,
  isRetrying,
}: RetryStateProps) {
  return (
    <div
      className="grid min-h-52 place-items-center rounded-lg border border-border bg-card px-6 py-10 text-center"
      role="alert"
    >
      <div className="max-w-md">
        <AlertCircle
          aria-hidden="true"
          className="mx-auto size-5 text-destructive"
        />
        <p className="mt-3 text-sm text-foreground">{message}</p>
        <Button
          className="mt-4"
          disabled={isRetrying}
          onClick={onRetry}
          type="button"
          variant="outline"
        >
          <RefreshCw
            aria-hidden="true"
            className={isRetrying ? "animate-spin" : undefined}
          />
          {retryLabel}
        </Button>
      </div>
    </div>
  )
}

// Agents run from their prompt: they are ready as soon as they are saved, so there is no provisioning step to filter by.
// "inUse" (the default) leaves archived agents out; they have their own tab.
type AgentStatusFilter = "inUse" | "ready" | "published" | "archived"

function matchesStatusFilter(status: AgentStatus, filter: AgentStatusFilter) {
  if (filter === "ready") return status === AgentStatus.Ready
  if (filter === "published") return status === AgentStatus.Published
  if (filter === "archived") return status === AgentStatus.Archived
  return status !== AgentStatus.Archived
}

type AgentIconActionProps = Readonly<{
  label: string
  icon: ReactNode
  onClick?: () => void
  href?: string
  disabled?: boolean
  disabledReason?: string
}>

function AgentIconAction({
  label,
  icon,
  onClick,
  href,
  disabled = false,
  disabledReason,
}: AgentIconActionProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span className="inline-flex" tabIndex={disabled ? 0 : undefined} />
        }
      >
        <Button
          aria-label={label}
          disabled={disabled}
          nativeButton={!(href && !disabled)}
          onClick={onClick}
          render={href && !disabled ? <Link href={href} /> : undefined}
          size="icon-sm"
          variant="ghost"
        >
          {icon}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        {disabled && disabledReason ? disabledReason : label}
      </TooltipContent>
    </Tooltip>
  )
}

export function AgentCatalogPage() {
  const { locale, t } = useLocale()
  const session = useAuthSession()
  const canCreate = hasPermission(session, PermissionCode.AgentCreate)
  const rights = useAgentRights()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [voiceTarget, setVoiceTarget] = useState<AgentListItemResponse | null>(
    null
  )
  const [voiceOverrides, setVoiceOverrides] = useState<{
    agentId: AgentId | null
    interactionMode?: AgentInteractionMode
    voiceAgentName?: string
    voiceAgentVersion?: string
    voicePrices?: VoicePriceDraft
  }>({ agentId: null })
  const interactionModeId = useId()
  const voiceAgentNameId = useId()
  const voiceAgentVersionId = useId()
  const voiceDetailQuery = useGetAgentQuery(voiceTarget?.id ?? skipToken, {
    refetchOnMountOrArgChange: true,
  })
  const agentsQuery = useListAgentsQuery({
    searchTerm: searchTerm.trim() || undefined,
  })
  const [publishAgent, publishState] = usePublishAgentMutation()
  const [archiveAgent, archiveState] = useArchiveAgentMutation()
  const [saveVoiceBinding, voiceBindingState] = useProvisionAgentMutation()
  const [deleteAgent, deleteState] = useDeleteAgentMutation()
  const [deleteTarget, setDeleteTarget] =
    useState<AgentListItemResponse | null>(null)
  const [restoreTarget, setRestoreTarget] =
    useState<AgentListItemResponse | null>(null)
  const [deleteError, setDeleteError] = useState("")
  const agents = agentsQuery.data ?? []
  const [statusFilter, setStatusFilter] = useState<AgentStatusFilter>("inUse")
  const visibleAgents = agents.filter((agent) =>
    matchesStatusFilter(agent.status, statusFilter)
  )
  const pagination = useClientPagination(visibleAgents)
  const isActionLoading =
    publishState.isLoading ||
    archiveState.isLoading ||
    voiceBindingState.isLoading ||
    deleteState.isLoading
  const countOf = (status: AgentStatus) =>
    agents.filter((agent) => agent.status === status).length
  const currentVoiceDetail =
    voiceDetailQuery.currentData?.id === voiceTarget?.id
      ? voiceDetailQuery.currentData
      : undefined
  const currentVoiceBinding = currentVoiceDetail?.providerBindings.find(
    (item) => item.provider === "MicrosoftFoundry" && item.isActive
  )
  const voiceInteractionMode =
    voiceOverrides.agentId === voiceTarget?.id &&
    voiceOverrides.interactionMode !== undefined
      ? voiceOverrides.interactionMode
      : (currentVoiceBinding?.interactionMode ?? AgentInteractionMode.Text)
  const voiceAgentName =
    voiceOverrides.agentId === voiceTarget?.id &&
    voiceOverrides.voiceAgentName !== undefined
      ? voiceOverrides.voiceAgentName
      : (currentVoiceBinding?.providerAgentName ?? "")
  const voicePrices =
    voiceOverrides.agentId === voiceTarget?.id &&
    voiceOverrides.voicePrices !== undefined
      ? voiceOverrides.voicePrices
      : toVoicePriceDraft(currentVoiceBinding?.voicePrices)
  const voicePricesRequest = toVoicePrices(voicePrices)
  const voiceAgentVersion =
    voiceOverrides.agentId === voiceTarget?.id &&
    voiceOverrides.voiceAgentVersion !== undefined
      ? voiceOverrides.voiceAgentVersion
      : (currentVoiceBinding?.providerAgentVersion ?? "")

  // Since 2026-11-20 an agent opens on its own page (/agents/{id}); evaluations, sessions and members are its tabs.
  function openNewAgent() {
    if (canCreate) router.push("/agents/new")
  }

  function openAgent(
    agent: AgentListItemResponse,
    tab?: "knowledge" | "evaluations" | "sessions" | "members"
  ) {
    router.push(tab ? `/agents/${agent.id}?tab=${tab}` : `/agents/${agent.id}`)
  }

  function formatDate(value: string | null): string {
    if (!value) return t("agents.notAvailable")
    return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
      new Date(value)
    )
  }

  async function changePublication(agentId: AgentId, status: AgentStatus) {
    try {
      if (status === AgentStatus.Published) {
        await archiveAgent(agentId).unwrap()
      } else {
        await publishAgent(agentId).unwrap()
      }

      notify.success(t("agents.actionSaved"))
    } catch (error: unknown) {
      notify.error(
        getApiErrorMessage(
          error,
          status === AgentStatus.Published
            ? t("agents.archiveFailed")
            : t("agents.publishFailed")
        )
      )
    }
  }

  async function archive(agentId: AgentId) {
    try {
      await archiveAgent(agentId).unwrap()
      notify.success(t("agents.actionSaved"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("agents.archiveFailed")))
    }
  }

  function openVoiceDialog(agent: AgentListItemResponse) {
    if (!rights(agent).provision || agent.status === AgentStatus.Archived)
      return
    setVoiceOverrides({ agentId: agent.id })
    setVoiceTarget(agent)
  }

  async function submitVoiceBinding(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!voiceTarget || !rights(voiceTarget).provision) return
    const request: AgentProvisionRequest =
      voiceInteractionMode === AgentInteractionMode.Voice
        ? {
            interactionMode: AgentInteractionMode.Voice,
            providerAgentName: voiceAgentName.trim(),
            providerAgentVersion: voiceAgentVersion.trim() || null,
            voicePrices: voicePricesRequest,
          }
        : { interactionMode: AgentInteractionMode.Text }
    try {
      const binding = await saveVoiceBinding({
        agentId: voiceTarget.id,
        body: request,
      }).unwrap()
      notify.success(
        `${t("agents.agentReady")}: ${voiceTarget.name} (${binding.modelDeploymentName})`
      )
      setVoiceTarget(null)
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("agents.voiceBindingFailed")))
    }
  }

  async function confirmDeleteAgent() {
    if (!deleteTarget) return
    setDeleteError("")
    try {
      await deleteAgent(deleteTarget.id).unwrap()
      setDeleteTarget(null)
      notify.success(t("agents.deleted"))
    } catch (error: unknown) {
      setDeleteError(getApiErrorMessage(error, t("agents.deleteFailed")))
    }
  }

  return (
    <>
      <PageHeading
        description={t("agents.subtitle")}
        title={t("agents.title")}
      />

      {agentsQuery.isLoading ? (
        <div
          aria-label={t("agents.loading")}
          className="space-y-4"
          role="status"
        >
          <Skeleton className="h-20 rounded-lg" />
          <Skeleton className="h-72 rounded-lg" />
        </div>
      ) : null}
      {agentsQuery.isError ? (
        <ErrorState
          isRetrying={agentsQuery.isFetching}
          message={getApiErrorMessage(
            agentsQuery.error,
            t("agents.loadFailed")
          )}
          onRetry={() => {
            void agentsQuery.refetch()
          }}
          retryLabel={t("agents.retry")}
        />
      ) : null}

      {!agentsQuery.isLoading && !agentsQuery.isError ? (
        <div>
          <section className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex flex-col gap-3 border-b border-border/70 px-4 py-3 lg:flex-row lg:items-center lg:justify-between sm:px-5">
              <FilterTabs
                label={t("common.status")}
                onChange={(value) => {
                  setStatusFilter(value)
                  pagination.setPage(1)
                }}
                tabs={[
                  {
                    value: "inUse",
                    label: t("agents.inUse"),
                    count: agents.length - countOf(AgentStatus.Archived),
                  },
                  {
                    value: "ready",
                    label: t("agents.ready"),
                    count: countOf(AgentStatus.Ready),
                  },
                  {
                    value: "published",
                    label: t("agents.published"),
                    count: countOf(AgentStatus.Published),
                  },
                  {
                    value: "archived",
                    label: t("agents.archived"),
                    count: countOf(AgentStatus.Archived),
                  },
                ]}
                value={statusFilter}
              />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-[260px]">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    aria-label={t("common.search")}
                    className="h-9 pl-9 text-sm"
                    onChange={(event) => {
                      setSearchTerm(event.target.value)
                      pagination.setPage(1)
                    }}
                    placeholder={t("common.search")}
                    type="search"
                    value={searchTerm}
                  />
                </div>
                {canCreate ? (
                  <Button onClick={openNewAgent} type="button">
                    <Plus aria-hidden="true" />
                    {t("agents.newAgent")}
                  </Button>
                ) : null}
              </div>
            </div>
            <div className="overflow-x-auto">
              <Table
                aria-busy={agentsQuery.isFetching}
                className={`sm:min-w-[760px] transition-opacity duration-150 ${agentsQuery.isFetching ? "opacity-60" : ""}`}
              >
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-4 sm:pl-5">
                      {t("agents.name")}
                    </TableHead>
                    <TableHead className="hidden lg:table-cell">
                      {t("agents.category")}
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      {t("agents.selectedModels")}
                    </TableHead>
                    <TableHead className="hidden sm:table-cell">
                      {t("common.status")}
                    </TableHead>
                    <TableHead className="hidden text-right md:table-cell">
                      {t("agents.updated")}
                    </TableHead>
                    <TableHead className="w-24 pr-4 sm:pr-5">
                      <span className="sr-only">{t("common.actions")}</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pagination.pageItems.map((agent) => {
                    const can = rights(agent)
                    const live =
                      agent.status === AgentStatus.Ready ||
                      agent.status === AgentStatus.Published
                    const actions: RowAction[] = []
                    if (can.update || can.knowledge)
                      actions.push({
                        id: "edit",
                        label: t(
                          can.update ? "common.edit" : "agents.knowledgeFiles"
                        ),
                        icon: can.update ? (
                          <Pencil aria-hidden="true" />
                        ) : (
                          <BookOpen aria-hidden="true" />
                        ),
                        onSelect: () =>
                          openAgent(
                            agent,
                            can.update ? undefined : "knowledge"
                          ),
                      })
                    if (can.viewMembers)
                      actions.push({
                        id: "members",
                        label: t("agents.members"),
                        icon: <UsersRound aria-hidden="true" />,
                        onSelect: () => openAgent(agent, "members"),
                      })
                    if (can.update)
                      actions.push({
                        id: "evaluations",
                        label: t("agents.evaluations.open"),
                        icon: <FlaskConical aria-hidden="true" />,
                        onSelect: () => openAgent(agent, "evaluations"),
                      })
                    if (can.update)
                      actions.push({
                        id: "sessions",
                        label: t("agents.sessions.open"),
                        icon: <History aria-hidden="true" />,
                        onSelect: () => openAgent(agent, "sessions"),
                      })
                    // Text or voice mode of a working agent; there is nothing to provision.
                    if (can.provision && live)
                      actions.push({
                        id: "provision",
                        separatorBefore: true,
                        label: t("agents.configureVoice"),
                        icon: <AudioLines aria-hidden="true" />,
                        onSelect: () => openVoiceDialog(agent),
                      })
                    if (agent.status === AgentStatus.Published) {
                      if (can.archive)
                        actions.push({
                          id: "archive",
                          label: t("common.archive"),
                          icon: <Archive aria-hidden="true" />,
                          onSelect: () => {
                            void changePublication(agent.id, agent.status)
                          },
                        })
                    } else if (agent.status !== AgentStatus.Archived) {
                      if (can.publish)
                        actions.push({
                          id: "publish",
                          label: t("common.publish"),
                          icon: <Send aria-hidden="true" />,
                          onSelect: () => {
                            void changePublication(agent.id, agent.status)
                          },
                          disabledReason:
                            agent.status !== AgentStatus.Ready
                              ? t("agents.publishRequiresReady")
                              : undefined,
                        })
                      if (can.archive)
                        actions.push({
                          id: "archive",
                          label: t("common.archive"),
                          icon: <Archive aria-hidden="true" />,
                          onSelect: () => {
                            void archive(agent.id)
                          },
                        })
                    } else if (can.restore) {
                      actions.push({
                        id: "restore",
                        label: t("lifecycle.restore"),
                        icon: <RotateCcw aria-hidden="true" />,
                        onSelect: () => setRestoreTarget(agent),
                      })
                    }
                    if (can.delete)
                      actions.push({
                        id: "delete",
                        label: t("common.delete"),
                        icon: <Trash2 aria-hidden="true" />,
                        destructive: true,
                        separatorBefore: true,
                        onSelect: () => {
                          setDeleteError("")
                          setDeleteTarget(agent)
                        },
                      })
                    return (
                      <TableRow key={agent.id}>
                        <TableCell className="w-full max-w-0 py-3 pl-4 sm:w-auto sm:max-w-none sm:min-w-[260px] sm:pl-5">
                          <span className="flex min-w-0 items-center gap-1.5">
                            {can.update || can.knowledge ? (
                              <Link
                                className="truncate text-sm font-medium text-foreground hover:underline focus-visible:underline"
                                href={`/agents/${agent.id}`}
                              >
                                {agent.name}
                              </Link>
                            ) : (
                              <span className="truncate text-sm font-medium text-foreground">
                                {agent.name}
                              </span>
                            )}
                            <Badge className="shrink-0 gap-1" variant="outline">
                              {agent.visibility === AgentVisibility.Public ? (
                                <Globe aria-hidden="true" className="size-3" />
                              ) : (
                                <Lock aria-hidden="true" className="size-3" />
                              )}
                              {t(visibilityLabels[agent.visibility])}
                            </Badge>
                          </span>
                          <span className="block max-w-[380px] truncate text-xs text-muted-foreground">
                            {agent.description ?? t("agents.notAvailable")}
                          </span>
                          {/* On a phone the status sits under the name instead of in a column that scrolls away. */}
                          <span className="mt-1.5 block sm:hidden">
                            <AgentStatusBadge
                              label={t(statusLabels[agent.status])}
                              status={agent.status}
                            />
                          </span>
                        </TableCell>
                        <TableCell className="hidden text-xs text-muted-foreground lg:table-cell">
                          {agent.categoryName ?? t("agents.categoryNone")}
                        </TableCell>
                        <TableCell className="hidden min-w-[160px] sm:table-cell">
                          <div className="flex flex-wrap gap-1">
                            {agent.deploymentModels.slice(0, 2).map((model) => (
                              <Badge
                                key={model.aiModelDeploymentId}
                                variant="outline"
                              >
                                {model.displayName}
                              </Badge>
                            ))}
                            {agent.deploymentModels.length > 2 ? (
                              <Badge
                                title={agent.deploymentModels
                                  .slice(2)
                                  .map((model) => model.displayName)
                                  .join(", ")}
                                variant="outline"
                              >
                                +{agent.deploymentModels.length - 2}
                              </Badge>
                            ) : null}
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <AgentStatusBadge
                            label={t(statusLabels[agent.status])}
                            status={agent.status}
                          />
                        </TableCell>
                        <TableCell className="hidden text-right text-xs tabular-nums text-muted-foreground md:table-cell">
                          {formatDate(agent.updatedAt)}
                        </TableCell>
                        <TableCell className="pr-4 text-right sm:pr-5">
                          <div className="inline-flex items-center gap-0.5">
                            {can.chat ? (
                              <AgentIconAction
                                disabled={!live}
                                disabledReason={
                                  !live
                                    ? t("agents.chatRequiresReady")
                                    : undefined
                                }
                                href={`/chat?agentId=${encodeURIComponent(agent.id)}`}
                                icon={<MessageSquareText aria-hidden="true" />}
                                label={`${t("nav.chat")}: ${agent.name}`}
                              />
                            ) : null}
                            <RowActionsMenu
                              actions={actions}
                              busy={isActionLoading}
                              label={`${t("common.moreActions")}: ${agent.name}`}
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                  {visibleAgents.length === 0 ? (
                    <TableRow className="hover:bg-transparent">
                      <TableCell
                        className="py-12 text-center text-sm text-muted-foreground"
                        colSpan={6}
                      >
                        {t("agents.empty")}
                      </TableCell>
                    </TableRow>
                  ) : null}
                </TableBody>
              </Table>
            </div>
            <TablePagination
              currentPage={pagination.page}
              onPageChange={pagination.setPage}
              onPageSizeChange={pagination.setPageSize}
              pageSize={pagination.pageSize}
              totalItems={pagination.totalItems}
            />
          </section>
        </div>
      ) : null}

      {restoreTarget ? (
        <AgentRestoreDialog
          agent={restoreTarget}
          onClose={() => setRestoreTarget(null)}
        />
      ) : null}

      <Dialog
        onOpenChange={(open) => {
          if (!open && !deleteState.isLoading) setDeleteTarget(null)
        }}
        open={deleteTarget !== null}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{t("agents.deleteTitle")}</DialogTitle>
            <DialogDescription>{`${deleteTarget?.name ?? ""}: ${t("agents.deleteConfirm")}`}</DialogDescription>
          </DialogHeader>
          {deleteError ? (
            <p className="text-sm text-destructive" role="alert">
              {deleteError}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={deleteState.isLoading}
              onClick={() => setDeleteTarget(null)}
              size="sm"
              type="button"
              variant="ghost"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={deleteState.isLoading}
              onClick={() => {
                void confirmDeleteAgent()
              }}
              size="sm"
              type="button"
              variant="destructive"
            >
              {t("common.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        onOpenChange={(open) => {
          if (!open && !voiceBindingState.isLoading) setVoiceTarget(null)
        }}
        open={voiceTarget !== null}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{t("agents.voiceBindingTitle")}</DialogTitle>
            <DialogDescription>
              {t("agents.voiceBindingDescription")}
            </DialogDescription>
          </DialogHeader>
          {voiceDetailQuery.isFetching ? (
            <p className="text-sm text-muted-foreground" role="status">
              {t("common.loading")}
            </p>
          ) : null}
          {voiceDetailQuery.isError ? (
            <p className="text-sm text-destructive" role="alert">
              {getApiErrorMessage(
                voiceDetailQuery.error,
                t("agents.loadFailed")
              )}
            </p>
          ) : null}
          {voiceBindingState.error ? (
            <p className="text-sm text-destructive" role="alert">
              {getApiErrorMessage(
                voiceBindingState.error,
                t("agents.voiceBindingFailed")
              )}
            </p>
          ) : null}
          <form className="space-y-4" onSubmit={submitVoiceBinding}>
            <div className="space-y-2">
              <Label htmlFor={interactionModeId}>
                {t("agents.interactionMode")}
              </Label>
              <Select
                value={voiceInteractionMode}
                onValueChange={(value) => {
                  if (
                    Object.values(AgentInteractionMode).includes(
                      value as AgentInteractionMode
                    )
                  )
                    setVoiceOverrides((current) => ({
                      ...current,
                      agentId: voiceTarget?.id ?? null,
                      interactionMode: value as AgentInteractionMode,
                    }))
                }}
              >
                <SelectTrigger id={interactionModeId}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={AgentInteractionMode.Text}>
                    {t("agents.textAgent")}
                  </SelectItem>
                  <SelectItem value={AgentInteractionMode.Voice}>
                    {t("agents.voiceAgent")}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            {voiceInteractionMode === AgentInteractionMode.Voice ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor={voiceAgentNameId}>
                    {t("agents.providerVoiceAgentName")}
                  </Label>
                  <Input
                    autoComplete="off"
                    id={voiceAgentNameId}
                    maxLength={200}
                    onChange={(event) =>
                      setVoiceOverrides((current) => ({
                        ...current,
                        agentId: voiceTarget?.id ?? null,
                        interactionMode: voiceInteractionMode,
                        voiceAgentName: event.target.value,
                      }))
                    }
                    required
                    value={voiceAgentName}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={voiceAgentVersionId}>
                    {t("agents.providerVoiceAgentVersion")}
                  </Label>
                  <Input
                    autoComplete="off"
                    id={voiceAgentVersionId}
                    maxLength={64}
                    onChange={(event) =>
                      setVoiceOverrides((current) => ({
                        ...current,
                        agentId: voiceTarget?.id ?? null,
                        interactionMode: voiceInteractionMode,
                        voiceAgentVersion: event.target.value,
                      }))
                    }
                    value={voiceAgentVersion}
                  />
                  <p className="text-xs text-muted-foreground">
                    {t("agents.providerVoiceAgentVersionHint")}
                  </p>
                </div>
                <AgentVoicePriceFields
                  idPrefix="agent-voice-price"
                  value={voicePrices}
                  onChange={(next) =>
                    setVoiceOverrides((current) => ({
                      ...current,
                      agentId: voiceTarget?.id ?? null,
                      interactionMode: voiceInteractionMode,
                      voicePrices: next,
                    }))
                  }
                />
              </>
            ) : null}
            <DialogFooter>
              <Button
                disabled={voiceBindingState.isLoading}
                onClick={() => setVoiceTarget(null)}
                type="button"
                variant="ghost"
              >
                {t("common.cancel")}
              </Button>
              <Button
                disabled={
                  voiceBindingState.isLoading ||
                  voiceDetailQuery.isFetching ||
                  voiceDetailQuery.isError ||
                  (voiceInteractionMode === AgentInteractionMode.Voice &&
                    (!voiceAgentName.trim() || !voicePricesRequest))
                }
                type="submit"
              >
                {voiceBindingState.isLoading ? (
                  <RefreshCw aria-hidden="true" className="animate-spin" />
                ) : null}
                {t("common.save")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
