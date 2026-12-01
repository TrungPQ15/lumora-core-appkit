"use client"

import { useState } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  AlertCircle,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  Power,
  PowerOff,
  RefreshCw,
  Trash2,
} from "lucide-react"
import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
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
} from "@trungpq15/lumora-core-web/components/controls"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { PageHeading } from "@trungpq15/lumora-core-web/shared/components/pageHeading"
import { TablePagination } from "@trungpq15/lumora-core-web/shared/components/tablePagination"
import { useClientPagination } from "@trungpq15/lumora-core-web/shared/hooks/useClientPagination"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import {
  useDisableAiModelDeploymentMutation,
  useEnableAiModelDeploymentMutation,
  useGetAiModelDeploymentQuery,
  useListAiModelDeploymentsQuery,
} from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/api/aiModelDeploymentApi"
import {
  AiModelDeploymentFilterValue,
  AiModelType,
  type AiModelDeploymentDetails,
  type AiModelDeploymentFilters,
  type AiModelDeploymentId,
} from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/model/aiModelDeploymentContracts"
import { formatUsd } from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/model/aiModelDeploymentPricing"
import { AiModelDeploymentDetailsDialog } from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/components/aiModelDeploymentDetailsDialog"
import { AiModelDeploymentEditorDialog } from "@trungpq15/lumora-core-web/features/aiModelDeploymentManagement/components/aiModelDeploymentEditorDialog"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import {
  ModelDeploymentStatusBadge,
  ModelDeploymentTypeBadge,
} from "@trungpq15/lumora-ai-ui"
import { MoveToTrashDialog } from "@trungpq15/lumora-core-web/features/dataLifecycle"

type TypeFilter = AiModelType | "all"
type DeploymentFilterState = {
  type: TypeFilter
  enabled: AiModelDeploymentFilterValue
  visibleToAdmins: AiModelDeploymentFilterValue
}

type EditorState = Readonly<{
  mode: "create" | "edit"
  deploymentId: AiModelDeploymentId | null
}>

function ErrorState({
  message,
  onRetry,
  retrying,
}: Readonly<{ message: string; onRetry: () => void; retrying: boolean }>) {
  const { t } = useLocale()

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
          disabled={retrying}
          onClick={onRetry}
          type="button"
          variant="outline"
        >
          <RefreshCw
            aria-hidden="true"
            className={retrying ? "animate-spin" : undefined}
          />
          {t("aiModels.retry")}
        </Button>
      </div>
    </div>
  )
}

export function AiModelDeploymentManagementPage() {
  const { locale, t } = useLocale()
  const session = useAuthSession()
  const canView = hasPermission(session, PermissionCode.AiModelView)
  const canCreate = hasPermission(session, PermissionCode.AiModelCreate)
  const canUpdate = hasPermission(session, PermissionCode.AiModelUpdate)
  const canEnable = hasPermission(session, PermissionCode.AiModelEnable)
  const canDisable = hasPermission(session, PermissionCode.AiModelDisable)
  const canDelete = hasPermission(session, PermissionCode.AiModelDelete)
  const [filters, setFilters] = useState<DeploymentFilterState>({
    type: "all",
    enabled: AiModelDeploymentFilterValue.All,
    visibleToAdmins: AiModelDeploymentFilterValue.All,
  })
  const [editorState, setEditorState] = useState<EditorState | null>(null)
  const [detailsId, setDetailsId] = useState<AiModelDeploymentId | null>(null)
  const [deleteTarget, setDeleteTarget] =
    useState<AiModelDeploymentDetails | null>(null)
  const [enableDeployment, enableState] = useEnableAiModelDeploymentMutation()
  const [disableDeployment, disableState] =
    useDisableAiModelDeploymentMutation()

  const apiFilters: AiModelDeploymentFilters = {
    type: filters.type === "all" ? undefined : filters.type,
    enabledOnly:
      filters.enabled === AiModelDeploymentFilterValue.Enabled
        ? true
        : undefined,
    visibleToAdminsOnly:
      filters.visibleToAdmins === AiModelDeploymentFilterValue.Visible
        ? true
        : undefined,
  }
  const deploymentsQuery = useListAiModelDeploymentsQuery(apiFilters, {
    skip: !canView,
  })
  const editorDeploymentId =
    editorState?.mode === "edit" ? editorState.deploymentId : null
  const editorDeploymentQuery = useGetAiModelDeploymentQuery(
    editorDeploymentId ?? skipToken
  )
  const detailsQuery = useGetAiModelDeploymentQuery(detailsId ?? skipToken)
  const deployments = (deploymentsQuery.data ?? []).filter((deployment) => {
    const enabledMatches =
      filters.enabled === AiModelDeploymentFilterValue.All ||
      (filters.enabled === AiModelDeploymentFilterValue.Enabled &&
        deployment.isEnabled) ||
      (filters.enabled === AiModelDeploymentFilterValue.Disabled &&
        !deployment.isEnabled)
    const adminVisibilityMatches =
      filters.visibleToAdmins === AiModelDeploymentFilterValue.All ||
      (filters.visibleToAdmins === AiModelDeploymentFilterValue.Visible &&
        deployment.isVisibleToAdmins) ||
      (filters.visibleToAdmins === AiModelDeploymentFilterValue.Hidden &&
        !deployment.isVisibleToAdmins)
    return enabledMatches && adminVisibilityMatches
  })

  const pagination = useClientPagination(deployments)
  const isActionLoading = enableState.isLoading || disableState.isLoading
  const typeLabels: Record<AiModelType, string> = {
    [AiModelType.Chat]: t("aiModels.type.chat"),
    [AiModelType.Embedding]: t("aiModels.type.embedding"),
    [AiModelType.Image]: t("aiModels.type.image"),
    [AiModelType.Transcription]: t("aiModels.type.transcription"),
    [AiModelType.TextToSpeech]: t("aiModels.type.textToSpeech"),
    [AiModelType.RealtimeAudio]: t("aiModels.type.realtimeAudio"),
    [AiModelType.Moderation]: t("aiModels.type.moderation"),
  }

  function formatDate(value: string): string {
    return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
      new Date(value)
    )
  }

  function openCreate() {
    if (!canCreate) return
    setEditorState({ mode: "create", deploymentId: null })
  }

  function openEdit(deploymentId: AiModelDeploymentId) {
    if (!canUpdate) return
    setEditorState({ mode: "edit", deploymentId })
  }

  async function changeEnabled(deployment: AiModelDeploymentDetails) {
    if (deployment.isEnabled ? !canDisable : !canEnable) return
    try {
      if (deployment.isEnabled) {
        await disableDeployment(deployment.id).unwrap()
      } else {
        await enableDeployment(deployment.id).unwrap()
      }
      notify.success(t("aiModels.statusSaved"))
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("aiModels.statusSaveFailed")))
    }
  }

  const editorDeployment =
    editorState?.mode === "edit" ? editorDeploymentQuery.data : undefined

  return (
    <>
      <PageHeading
        description={t("aiModels.subtitle")}
        title={t("aiModels.title")}
      />

      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="border-b border-border/70 p-4 sm:px-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">
                <span className="tabular-nums">{deployments.length}</span>{" "}
                <span className="text-muted-foreground">
                  {t("aiModels.count")}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {t("aiModels.subtitle")}
              </p>
            </div>
            {canCreate ? (
              <Button onClick={openCreate} type="button">
                <Plus aria-hidden="true" />
                {t("aiModels.add")}
              </Button>
            ) : null}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,220px))]">
            <div className="space-y-1.5">
              <label
                className="text-xs text-muted-foreground"
                htmlFor="ai-filter-type"
              >
                {t("aiModels.typeLabel")}
              </label>
              <Select<TypeFilter>
                value={filters.type}
                onValueChange={(value) => {
                  if (
                    value === "all" ||
                    Object.values(AiModelType).includes(value as AiModelType)
                  )
                    setFilters((current) => ({
                      ...current,
                      type: value as TypeFilter,
                    }))
                }}
              >
                <SelectTrigger className="h-9 w-full" id="ai-filter-type">
                  <SelectValue>
                    {filters.type === "all"
                      ? t("aiModels.allTypes")
                      : typeLabels[filters.type]}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("aiModels.allTypes")}</SelectItem>
                  {Object.values(AiModelType).map((type) => (
                    <SelectItem key={type} value={type}>
                      {typeLabels[type]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <label
                className="text-xs text-muted-foreground"
                htmlFor="ai-filter-enabled"
              >
                {t("aiModels.enabledFilter")}
              </label>
              <Select
                value={filters.enabled}
                onValueChange={(value) => {
                  if (
                    Object.values(AiModelDeploymentFilterValue).includes(
                      value as AiModelDeploymentFilterValue
                    )
                  )
                    setFilters((current) => ({
                      ...current,
                      enabled: value as AiModelDeploymentFilterValue,
                    }))
                }}
              >
                <SelectTrigger className="h-9 w-full" id="ai-filter-enabled">
                  <SelectValue>
                    {filters.enabled === AiModelDeploymentFilterValue.All
                      ? t("aiModels.all")
                      : filters.enabled === AiModelDeploymentFilterValue.Enabled
                        ? t("aiModels.enabled")
                        : t("aiModels.disabled")}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={AiModelDeploymentFilterValue.All}>
                    {t("aiModels.all")}
                  </SelectItem>
                  <SelectItem value={AiModelDeploymentFilterValue.Enabled}>
                    {t("aiModels.enabled")}
                  </SelectItem>
                  <SelectItem value={AiModelDeploymentFilterValue.Disabled}>
                    {t("aiModels.disabled")}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <label
                className="text-xs text-muted-foreground"
                htmlFor="ai-filter-admins"
              >
                {t("aiModels.visibleToAdmins")}
              </label>
              <Select
                value={filters.visibleToAdmins}
                onValueChange={(value) => {
                  if (
                    Object.values(AiModelDeploymentFilterValue).includes(
                      value as AiModelDeploymentFilterValue
                    )
                  )
                    setFilters((current) => ({
                      ...current,
                      visibleToAdmins: value as AiModelDeploymentFilterValue,
                    }))
                }}
              >
                <SelectTrigger className="h-9 w-full" id="ai-filter-admins">
                  <SelectValue>
                    {filters.visibleToAdmins ===
                    AiModelDeploymentFilterValue.All
                      ? t("aiModels.all")
                      : filters.visibleToAdmins ===
                          AiModelDeploymentFilterValue.Visible
                        ? t("aiModels.visible")
                        : t("aiModels.hidden")}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={AiModelDeploymentFilterValue.All}>
                    {t("aiModels.all")}
                  </SelectItem>
                  <SelectItem value={AiModelDeploymentFilterValue.Visible}>
                    {t("aiModels.visible")}
                  </SelectItem>
                  <SelectItem value={AiModelDeploymentFilterValue.Hidden}>
                    {t("aiModels.hidden")}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {deploymentsQuery.isLoading ? (
          <div
            aria-busy="true"
            className="divide-y divide-border/70 px-4 sm:px-5"
            role="status"
          >
            <span className="sr-only">{t("aiModels.loading")}</span>
            {Array.from({ length: 4 }, (_, index) => (
              <div
                aria-hidden="true"
                className="flex items-center gap-6 py-3.5"
                key={index}
              >
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="ml-auto size-7" />
              </div>
            ))}
          </div>
        ) : null}
        {deploymentsQuery.isError ? (
          <div className="p-4 sm:p-5">
            <ErrorState
              message={getApiErrorMessage(
                deploymentsQuery.error,
                t("aiModels.loadFailed")
              )}
              onRetry={() => {
                void deploymentsQuery.refetch()
              }}
              retrying={deploymentsQuery.isFetching}
            />
          </div>
        ) : null}

        {!deploymentsQuery.isLoading && !deploymentsQuery.isError ? (
          <div className="overflow-x-auto">
            <Table className="sm:min-w-[1040px]">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-4 sm:pl-5">
                    {t("aiModels.displayName")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("aiModels.modelAndDeployment")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("aiModels.typeLabel")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("aiModels.priceColumn")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("aiModels.status")}
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    {t("aiModels.visibility")}
                  </TableHead>
                  <TableHead className="hidden text-right sm:table-cell">
                    {t("aiModels.updatedAt")}
                  </TableHead>
                  <TableHead className="w-14 pr-4 sm:pr-5">
                    <span className="sr-only">{t("common.actions")}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagination.pageItems.map((deployment) => (
                  <TableRow key={deployment.id}>
                    <TableCell className="min-w-0 py-3 pl-4 sm:min-w-[200px] sm:pl-5">
                      {canView ? (
                        <Button
                          className="h-auto px-0 py-0 text-sm font-medium text-foreground"
                          onClick={() => setDetailsId(deployment.id)}
                          type="button"
                          variant="link"
                        >
                          {deployment.displayName}
                        </Button>
                      ) : (
                        <span className="text-sm font-medium text-foreground">
                          {deployment.displayName}
                        </span>
                      )}
                      {/* On a phone the model, type and status sit under the name instead of in columns that scroll away. */}
                      <span className="mt-1 block font-mono text-xs text-muted-foreground sm:hidden">
                        {deployment.modelName}
                      </span>
                      <span className="mt-1.5 flex flex-wrap items-center gap-1.5 sm:hidden">
                        <ModelDeploymentTypeBadge
                          internalLabel={t("aiModels.systemInternal")}
                          label={typeLabels[deployment.type]}
                          type={deployment.type}
                        />
                        <ModelDeploymentStatusBadge
                          disabledLabel={t("aiModels.disabled")}
                          enabled={deployment.isEnabled}
                          enabledLabel={t("aiModels.enabled")}
                        />
                        {deployment.isDefault ? (
                          <Badge variant="outline">
                            {t("aiModels.default")}
                          </Badge>
                        ) : null}
                      </span>
                    </TableCell>
                    <TableCell className="hidden min-w-[200px] sm:table-cell">
                      <p className="font-mono text-xs text-foreground">
                        {deployment.modelName}
                      </p>
                      {deployment.deploymentName !== deployment.modelName ? (
                        <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                          {deployment.deploymentName}
                        </p>
                      ) : null}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="flex flex-col items-start gap-1">
                        <ModelDeploymentTypeBadge
                          internalLabel={t("aiModels.systemInternal")}
                          label={typeLabels[deployment.type]}
                          type={deployment.type}
                        />
                        {deployment.type === AiModelType.Chat ? (
                          <p className="text-xs text-muted-foreground">
                            {t("aiModels.agentSelectable")}
                          </p>
                        ) : deployment.type === AiModelType.Embedding ? (
                          <p className="text-xs text-muted-foreground">
                            {t("aiModels.systemInternal")}
                          </p>
                        ) : null}
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-xs tabular-nums sm:table-cell">
                      {deployment.inputUsdPerMillionTokens != null &&
                      deployment.outputUsdPerMillionTokens != null ? (
                        <span className="text-foreground">
                          {t("aiModels.priceInOut")
                            .replace(
                              "{input}",
                              formatUsd(
                                deployment.inputUsdPerMillionTokens,
                                locale
                              )
                            )
                            .replace(
                              "{output}",
                              formatUsd(
                                deployment.outputUsdPerMillionTokens,
                                locale
                              )
                            )}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">
                          {t("aiModels.unpriced")}
                        </span>
                      )}
                      {deployment.reasoningEffort ? (
                        <p className="mt-0.5 text-muted-foreground">
                          {t("aiModels.reasoningEffort")}:{" "}
                          {t(
                            `aiModels.reasoning.${deployment.reasoningEffort}`
                          )}
                        </p>
                      ) : null}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="flex flex-wrap gap-1.5">
                        <ModelDeploymentStatusBadge
                          disabledLabel={t("aiModels.disabled")}
                          enabled={deployment.isEnabled}
                          enabledLabel={t("aiModels.enabled")}
                        />
                        {deployment.isDefault ? (
                          <Badge variant="outline">
                            {t("aiModels.default")}
                          </Badge>
                        ) : null}
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                      {deployment.isVisibleToAdmins
                        ? t("aiModels.visible")
                        : t("aiModels.hidden")}
                    </TableCell>
                    <TableCell className="hidden text-right text-xs tabular-nums text-muted-foreground sm:table-cell">
                      {formatDate(deployment.updatedAt)}
                    </TableCell>
                    <TableCell className="pr-4 text-right sm:pr-5">
                      {canView ||
                      canUpdate ||
                      canEnable ||
                      canDisable ||
                      canDelete ? (
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                aria-label={`${t("common.moreActions")}: ${deployment.displayName}`}
                                className="text-muted-foreground hover:text-foreground data-popup-open:bg-muted data-popup-open:text-foreground"
                                size="icon-sm"
                                type="button"
                                variant="ghost"
                              />
                            }
                          >
                            <MoreHorizontal aria-hidden="true" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-56 p-1">
                            {canView ? (
                              <DropdownMenuItem
                                className="gap-2 px-2 py-1.5"
                                onClick={() => setDetailsId(deployment.id)}
                              >
                                <Eye aria-hidden="true" />
                                {t("aiModels.view")}
                              </DropdownMenuItem>
                            ) : null}
                            {canUpdate ? (
                              <DropdownMenuItem
                                className="gap-2 px-2 py-1.5"
                                onClick={() => openEdit(deployment.id)}
                              >
                                <Pencil aria-hidden="true" />
                                {t("common.edit")}
                              </DropdownMenuItem>
                            ) : null}
                            {(deployment.isEnabled ? canDisable : canEnable) ? (
                              <DropdownMenuItem
                                className="gap-2 px-2 py-1.5"
                                disabled={isActionLoading}
                                onClick={() => {
                                  void changeEnabled(deployment)
                                }}
                              >
                                {deployment.isEnabled ? (
                                  <PowerOff aria-hidden="true" />
                                ) : (
                                  <Power aria-hidden="true" />
                                )}
                                {t(
                                  deployment.isEnabled
                                    ? "aiModels.disable"
                                    : "aiModels.enable"
                                )}
                              </DropdownMenuItem>
                            ) : null}
                            {canDelete ? (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="gap-2 px-2 py-1.5"
                                  onClick={() => setDeleteTarget(deployment)}
                                  variant="destructive"
                                >
                                  <Trash2 aria-hidden="true" />
                                  {t("common.delete")}
                                </DropdownMenuItem>
                              </>
                            ) : null}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      ) : null}
                    </TableCell>
                  </TableRow>
                ))}
                {deployments.length === 0 ? (
                  <TableRow>
                    <TableCell className="py-12 text-center" colSpan={7}>
                      <p className="text-sm text-muted-foreground">
                        {t("aiModels.empty")}
                      </p>
                      {canCreate ? (
                        <Button
                          className="mt-4"
                          onClick={openCreate}
                          variant="outline"
                        >
                          <Plus aria-hidden="true" />
                          {t("aiModels.add")}
                        </Button>
                      ) : null}
                    </TableCell>
                  </TableRow>
                ) : null}
              </TableBody>
            </Table>
          </div>
        ) : null}
        {!deploymentsQuery.isLoading && !deploymentsQuery.isError ? (
          <TablePagination
            currentPage={pagination.page}
            onPageChange={pagination.setPage}
            onPageSizeChange={pagination.setPageSize}
            pageSize={pagination.pageSize}
            totalItems={pagination.totalItems}
          />
        ) : null}
      </section>

      {editorState ? (
        <AiModelDeploymentEditorDialog
          deployment={editorDeployment}
          deploymentId={editorDeploymentId}
          canSave={editorState.mode === "create" ? canCreate : canUpdate}
          error={editorDeploymentQuery.error}
          isError={editorDeploymentQuery.isError}
          isLoading={
            editorState.mode === "edit" && editorDeploymentQuery.isLoading
          }
          key={`${editorState.mode}:${editorState.deploymentId ?? "new"}:${editorDeployment?.updatedAt ?? "loading"}`}
          mode={editorState.mode}
          onOpenChange={(open) => {
            if (!open) setEditorState(null)
          }}
          onSaved={() => {
            setEditorState(null)
            notify.success(t("aiModels.saved"))
          }}
          open
        />
      ) : null}
      {/* Deleting moves the registration to the trash (deletion and retention); it is disabled there. */}
      {deleteTarget ? (
        <MoveToTrashDialog
          onClose={() => setDeleteTarget(null)}
          target={{
            kind: "ai-models",
            id: deleteTarget.id,
            name: deleteTarget.displayName,
          }}
        />
      ) : null}
      {detailsId ? (
        <AiModelDeploymentDetailsDialog
          deployment={detailsQuery.data}
          error={detailsQuery.error}
          isError={detailsQuery.isError}
          isLoading={detailsQuery.isLoading}
          onOpenChange={(open) => {
            if (!open) setDetailsId(null)
          }}
          open
        />
      ) : null}
    </>
  )
}
