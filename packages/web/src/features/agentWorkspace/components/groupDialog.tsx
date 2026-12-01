"use client"

import { useId, useMemo, useState, type FormEvent } from "react"
import { Trash2 } from "lucide-react"
import type { AgentGroup } from "@trungpq15/lumora-ai-sdk"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  Checkbox,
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
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import { useListChatAgentsQuery } from "@trungpq15/lumora-core-web/features/agentChat"
import { AgentStatus } from "@trungpq15/lumora-core-web/features/agentManagement"
import {
  useCreateAgentGroupMutation,
  useDeleteAgentGroupMutation,
  useUpdateAgentGroupMutation,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/api/agentWorkspaceApi"
import {
  emptyGroupForm,
  GroupFormError,
  groupDescriptionMaxLength,
  groupMaxMembers,
  groupNameMaxLength,
  groupToFormValues,
  hasGroupFormErrors,
  pickDefaultCoordinator,
  toggleGroupMember,
  toGroupRequest,
  validateGroupForm,
  type GroupAgentOption,
  type GroupFormValues,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/model/groupForm"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

const errorKeys: Readonly<Record<GroupFormError, MessageKey>> = {
  [GroupFormError.NameRequired]: "groupDialog.error.nameRequired",
  [GroupFormError.NameTooLong]: "groupDialog.error.nameTooLong",
  [GroupFormError.DescriptionTooLong]: "groupDialog.error.descriptionTooLong",
  [GroupFormError.MembersRange]: "groupDialog.error.membersRange",
  [GroupFormError.CoordinatorMissing]: "groupDialog.error.coordinatorMissing",
}

const errorLimits: Readonly<Record<GroupFormError, number>> = {
  [GroupFormError.NameRequired]: groupNameMaxLength,
  [GroupFormError.NameTooLong]: groupNameMaxLength,
  [GroupFormError.DescriptionTooLong]: groupDescriptionMaxLength,
  [GroupFormError.MembersRange]: groupMaxMembers,
  [GroupFormError.CoordinatorMissing]: groupMaxMembers,
}

/** Create (no `group`) or edit a group. The form remounts each time the dialog opens, so it always starts fresh. */
export function GroupDialog({
  open,
  onOpenChange,
  group = null,
  onSaved,
  onDeleted,
}: Readonly<{
  open: boolean
  onOpenChange: (open: boolean) => void
  group?: AgentGroup | null
  onSaved?: (group: AgentGroup) => void
  onDeleted?: () => void
}>) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="sm:max-w-2xl" data-testid="group-dialog">
        {open ? (
          <GroupDialogForm
            group={group}
            onClose={() => onOpenChange(false)}
            onDeleted={onDeleted}
            onSaved={onSaved}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

function GroupDialogForm({
  group,
  onClose,
  onSaved,
  onDeleted,
}: Readonly<{
  group: AgentGroup | null
  onClose: () => void
  onSaved?: (group: AgentGroup) => void
  onDeleted?: () => void
}>) {
  const { t } = useLocale()
  const formId = useId()
  const agentsQuery = useListChatAgentsQuery()
  const [values, setValues] = useState<GroupFormValues>(() =>
    group ? groupToFormValues(group) : emptyGroupForm
  )
  const [coordinatorChosen, setCoordinatorChosen] = useState(group !== null)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState("")
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [createGroup, createState] = useCreateAgentGroupMutation()
  const [updateGroup, updateState] = useUpdateAgentGroupMutation()
  const [deleteGroup, deleteState] = useDeleteAgentGroupMutation()
  const busy =
    createState.isLoading || updateState.isLoading || deleteState.isLoading

  const options = useMemo<GroupAgentOption[]>(() => {
    const ready = (agentsQuery.data ?? [])
      .filter(
        (agent) =>
          agent.status === AgentStatus.Ready ||
          agent.status === AgentStatus.Published
      )
      .map((agent) => ({
        id: agent.id,
        name: agent.name,
        description: agent.description,
      }))
    const known = new Set(ready.map((agent) => agent.id))
    // Members that are no longer chat-available stay visible so editing never drops them silently.
    const missing = (group?.members ?? [])
      .filter((member) => !known.has(member.agentId))
      .map((member) => ({
        id: member.agentId,
        name: member.name,
        description: member.description ?? null,
      }))
    return [...ready, ...missing]
  }, [agentsQuery.data, group])
  const optionById = useMemo(
    () => new Map(options.map((agent) => [agent.id, agent])),
    [options]
  )
  const errors = validateGroupForm(values)
  const shownErrors = submitted ? errors : null
  const selectedIds = new Set(values.members.map((member) => member.agentId))
  const selectedAgents = values.members.flatMap(
    (member) => optionById.get(member.agentId) ?? []
  )
  const agentsWithoutRole = selectedAgents.filter(
    (agent) => !agent.description?.trim()
  )
  const errorText = (error: GroupFormError | undefined) =>
    error ? fillMessage(t(errorKeys[error]), { max: errorLimits[error] }) : ""

  function toggle(agentId: string) {
    setValues((current) => {
      const next = toggleGroupMember(current, options, agentId)
      if (
        coordinatorChosen &&
        next.members.some(
          (member) => member.agentId === current.coordinatorAgentId
        )
      )
        return next
      const agents = next.members.flatMap(
        (member) => optionById.get(member.agentId) ?? []
      )
      return { ...next, coordinatorAgentId: pickDefaultCoordinator(agents) }
    })
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    setServerError("")
    if (busy || hasGroupFormErrors(errors)) return
    try {
      const body = toGroupRequest(values)
      const saved = group
        ? await updateGroup({ groupId: group.id, body }).unwrap()
        : await createGroup(body).unwrap()
      onSaved?.(saved)
      onClose()
    } catch (error: unknown) {
      setServerError(getApiErrorMessage(error, t("groupDialog.saveFailed")))
    }
  }

  async function remove() {
    if (!group) return
    setServerError("")
    try {
      await deleteGroup(group.id).unwrap()
      setConfirmDelete(false)
      onClose()
      onDeleted?.()
    } catch (error: unknown) {
      setConfirmDelete(false)
      setServerError(getApiErrorMessage(error, t("groupDialog.deleteFailed")))
    }
  }

  return (
    <form
      aria-describedby={`${formId}-description`}
      className="space-y-5"
      noValidate
      onSubmit={(event) => void submit(event)}
    >
      <DialogHeader>
        <DialogTitle>
          {t(group ? "groupDialog.editTitle" : "groupDialog.createTitle")}
        </DialogTitle>
        <DialogDescription id={`${formId}-description`}>
          {t("groupDialog.description")}
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-2">
        <Label htmlFor={`${formId}-name`}>{t("groupDialog.name")}</Label>
        <Input
          aria-describedby={
            shownErrors?.name ? `${formId}-name-error` : undefined
          }
          aria-invalid={Boolean(shownErrors?.name)}
          autoFocus
          data-testid="group-name-input"
          id={`${formId}-name`}
          maxLength={groupNameMaxLength + 20}
          onChange={(event) =>
            setValues((current) => ({ ...current, name: event.target.value }))
          }
          placeholder={t("groupDialog.namePlaceholder")}
          value={values.name}
        />
        {shownErrors?.name ? (
          <p className="text-xs text-destructive" id={`${formId}-name-error`}>
            {errorText(shownErrors.name)}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${formId}-description-input`}>
          {t("groupDialog.groupDescription")}
        </Label>
        <Textarea
          aria-describedby={
            shownErrors?.description ? `${formId}-description-error` : undefined
          }
          aria-invalid={Boolean(shownErrors?.description)}
          className="min-h-16"
          data-testid="group-description-input"
          id={`${formId}-description-input`}
          maxLength={groupDescriptionMaxLength + 20}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              description: event.target.value,
            }))
          }
          placeholder={t("groupDialog.descriptionPlaceholder")}
          value={values.description}
        />
        {shownErrors?.description ? (
          <p
            className="text-xs text-destructive"
            id={`${formId}-description-error`}
          >
            {errorText(shownErrors.description)}
          </p>
        ) : null}
      </div>

      <fieldset
        aria-describedby={`${formId}-members-hint`}
        className="space-y-2"
      >
        <legend className="text-sm font-medium">
          {t("groupDialog.members")}
        </legend>
        <p
          className={`text-xs ${shownErrors?.members ? "text-destructive" : "text-muted-foreground"}`}
          id={`${formId}-members-hint`}
        >
          {shownErrors?.members
            ? errorText(shownErrors.members)
            : fillMessage(t("groupDialog.membersHint"), {
                count: values.members.length,
                max: groupMaxMembers,
              })}
        </p>
        {agentsQuery.isLoading ? (
          <p className="text-xs text-muted-foreground" role="status">
            {t("workspace.loadingAgents")}
          </p>
        ) : null}
        {agentsQuery.isError ? (
          <div className="text-xs text-destructive" role="alert">
            <p>
              {getApiErrorMessage(
                agentsQuery.error,
                t("workspace.agentsFailed")
              )}
            </p>
            <Button
              onClick={() => void agentsQuery.refetch()}
              size="sm"
              type="button"
              variant="ghost"
            >
              {t("chat.retry")}
            </Button>
          </div>
        ) : null}
        {!agentsQuery.isLoading &&
        options.length === 0 &&
        !agentsQuery.isError ? (
          <p className="text-xs text-muted-foreground">
            {t("workspace.noAgents")}
          </p>
        ) : null}
        <ul className="grid max-h-56 gap-1 overflow-y-auto rounded-xl border border-border p-1 sm:grid-cols-2">
          {options.map((agent) => {
            const checked = selectedIds.has(agent.id)
            const inputId = `${formId}-agent-${agent.id}`
            return (
              <li
                className={`flex items-start gap-2 rounded-lg p-2 ${checked ? "bg-primary/5" : ""}`}
                key={agent.id}
              >
                <Checkbox
                  checked={checked}
                  className="mt-0.5"
                  data-testid="group-agent-option"
                  data-agent-id={agent.id}
                  disabled={
                    !checked && values.members.length >= groupMaxMembers
                  }
                  id={inputId}
                  onCheckedChange={() => toggle(agent.id)}
                />
                <Label
                  className="min-w-0 flex-1 flex-col items-start gap-0.5 font-normal"
                  htmlFor={inputId}
                >
                  <span className="truncate text-sm font-medium">
                    {agent.name}
                  </span>
                  {agent.description ? (
                    <span className="line-clamp-2 text-xs text-muted-foreground">
                      {agent.description}
                    </span>
                  ) : null}
                </Label>
              </li>
            )
          })}
        </ul>
        {selectedAgents.length > 0 ? (
          <p
            className="text-xs text-muted-foreground"
            data-testid="group-roles-hint"
          >
            {t("groupDialog.rolesFromProfile")}
            {agentsWithoutRole.length > 0 ? (
              <span
                className="mt-1 block text-warning"
                data-testid="group-missing-roles"
              >
                {fillMessage(t("groupDialog.missingRoles"), {
                  names: agentsWithoutRole
                    .map((agent) => agent.name)
                    .join(", "),
                })}
              </span>
            ) : null}
          </p>
        ) : null}
      </fieldset>

      {selectedAgents.length > 0 ? (
        <div className="space-y-2">
          <Label htmlFor={`${formId}-coordinator`}>
            {t("groupDialog.coordinator")}
          </Label>
          <Select
            onValueChange={(value) => {
              if (typeof value !== "string") return
              setCoordinatorChosen(true)
              setValues((current) => ({
                ...current,
                coordinatorAgentId: value,
              }))
            }}
            value={values.coordinatorAgentId || null}
          >
            <SelectTrigger
              aria-describedby={`${formId}-coordinator-hint`}
              aria-invalid={Boolean(shownErrors?.coordinator)}
              className="w-full"
              data-testid="group-coordinator-select"
              id={`${formId}-coordinator`}
            >
              <SelectValue placeholder={t("groupDialog.chooseCoordinator")}>
                {optionById.get(values.coordinatorAgentId)?.name}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {selectedAgents.map((agent) => (
                <SelectItem
                  data-testid="group-coordinator-option"
                  key={agent.id}
                  value={agent.id}
                >
                  {agent.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p
            className={`text-xs ${shownErrors?.coordinator ? "text-destructive" : "text-muted-foreground"}`}
            id={`${formId}-coordinator-hint`}
          >
            {shownErrors?.coordinator
              ? errorText(shownErrors.coordinator)
              : t("groupDialog.coordinatorHint")}
          </p>
        </div>
      ) : null}

      {serverError ? (
        <p className="text-sm text-destructive" role="alert">
          {serverError}
        </p>
      ) : null}

      <DialogFooter className="sm:justify-between">
        {group ? (
          <Button
            className="sm:mr-auto"
            data-testid="group-delete-button"
            disabled={busy}
            onClick={() => setConfirmDelete(true)}
            type="button"
            variant="destructive"
          >
            <Trash2 aria-hidden="true" className="size-4" />
            {t("groupDialog.delete")}
          </Button>
        ) : (
          <span aria-hidden="true" className="hidden sm:block" />
        )}
        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          <Button
            disabled={busy}
            onClick={onClose}
            type="button"
            variant="ghost"
          >
            {t("chat.cancel")}
          </Button>
          <Button
            data-testid="group-save-button"
            disabled={busy}
            loading={createState.isLoading || updateState.isLoading}
            type="submit"
          >
            {t(group ? "groupDialog.save" : "groupDialog.create")}
          </Button>
        </div>
      </DialogFooter>

      <AlertDialog
        onOpenChange={(open) => {
          if (!deleteState.isLoading) setConfirmDelete(open)
        }}
        open={confirmDelete}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("groupDialog.deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>
              {fillMessage(t("groupDialog.deleteConfirm"), {
                name: group?.name ?? "",
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteState.isLoading}>
              {t("chat.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              data-testid="group-delete-confirm"
              disabled={deleteState.isLoading}
              onClick={() => void remove()}
              variant="destructive"
            >
              {t("groupDialog.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </form>
  )
}
