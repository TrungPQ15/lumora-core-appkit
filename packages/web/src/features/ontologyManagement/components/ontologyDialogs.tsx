"use client"

import { useState, type SubmitEvent } from "react"
import { RefreshCw } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useCreateOntologyPackMutation,
  useUpdateOntologyPackMutation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import {
  ontologyPackApiNameSchema,
  type OntologyPack,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type DialogProps = Readonly<{
  open: boolean
  onOpenChange: (open: boolean) => void
}>

/** Creates an ontology by name; the creator owns it. Its model and mapping files are uploaded in Settings. */
export function CreatePackDialog({
  open,
  onOpenChange,
  onCreated,
}: DialogProps & Readonly<{ onCreated: (pack: OntologyPack) => void }>) {
  const { t } = useLocale()
  const [apiName, setApiName] = useState("")
  const [displayName, setDisplayName] = useState("")
  const [description, setDescription] = useState("")
  const [createPack, state] = useCreateOntologyPackMutation()
  const [notice, setNotice] = useState("")
  const apiNameValid = ontologyPackApiNameSchema.safeParse(apiName).success

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      onCreated(
        await createPack({
          apiName,
          displayName: displayName.trim(),
          description: description.trim() || null,
        }).unwrap()
      )
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("ontology.saveFailed")))
    }
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("ontology.newPack")}</DialogTitle>
          <DialogDescription>{t("ontology.newPackHint")}</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={submit}>
          <div className="space-y-1.5">
            <Label htmlFor="pack-display-name">
              {t("ontology.field.displayName")}
            </Label>
            <Input
              id="pack-display-name"
              maxLength={200}
              onChange={(event) => setDisplayName(event.target.value)}
              required
              value={displayName}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pack-api-name">{t("ontology.field.apiName")}</Label>
            <Input
              aria-describedby="pack-api-name-hint"
              aria-invalid={apiName.length > 0 && !apiNameValid}
              className="font-mono"
              id="pack-api-name"
              maxLength={100}
              onChange={(event) => setApiName(event.target.value.trim())}
              required
              value={apiName}
            />
            <p
              className="text-[11px] leading-4 text-muted-foreground"
              id="pack-api-name-hint"
            >
              {t("ontology.packApiNameHint")}
            </p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pack-description">
              {t("ontology.description")}
            </Label>
            <Textarea
              id="pack-description"
              maxLength={2000}
              onChange={(event) => setDescription(event.target.value)}
              value={description}
            />
          </div>
          {notice ? (
            <p className="text-xs text-destructive" role="alert">
              {notice}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              onClick={() => onOpenChange(false)}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={state.isLoading || !apiNameValid || !displayName.trim()}
              type="submit"
            >
              {state.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {t("common.create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/** Edit an ontology's name, description and group (the API name stays: agents and links use it). */
export function EditPackDialog({
  open,
  onOpenChange,
  pack,
}: DialogProps & Readonly<{ pack: OntologyPack }>) {
  const { t } = useLocale()
  const [displayName, setDisplayName] = useState(pack.displayName)
  const [description, setDescription] = useState(pack.description ?? "")
  const [group, setGroup] = useState(pack.groups[0] ?? "")
  const [updatePack, state] = useUpdateOntologyPackMutation()
  const [notice, setNotice] = useState("")

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const groups = group.trim()
        ? [group.trim(), ...pack.groups.slice(1)]
        : pack.groups.slice(1)
      await updatePack({
        packId: pack.id,
        body: {
          displayName: displayName.trim(),
          description: description.trim() || null,
          visibility: pack.visibility,
          groups,
        },
      }).unwrap()
      onOpenChange(false)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("ontology.saveFailed")))
    }
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("ontology.editPack")}</DialogTitle>
          <DialogDescription>
            <code className="font-mono text-xs">{pack.apiName}</code>
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={submit}>
          <div className="space-y-1.5">
            <Label htmlFor="edit-pack-display-name">
              {t("ontology.field.displayName")}
            </Label>
            <Input
              id="edit-pack-display-name"
              maxLength={200}
              onChange={(event) => setDisplayName(event.target.value)}
              required
              value={displayName}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-pack-group">{t("ontology.model.group")}</Label>
            <Input
              id="edit-pack-group"
              maxLength={64}
              onChange={(event) => setGroup(event.target.value)}
              value={group}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-pack-description">
              {t("ontology.description")}
            </Label>
            <Textarea
              id="edit-pack-description"
              maxLength={2000}
              onChange={(event) => setDescription(event.target.value)}
              value={description}
            />
          </div>
          {notice ? (
            <p className="text-xs text-destructive" role="alert">
              {notice}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              onClick={() => onOpenChange(false)}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={state.isLoading || !displayName.trim()}
              type="submit"
            >
              {state.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {t("common.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
