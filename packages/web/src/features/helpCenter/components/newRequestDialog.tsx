"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import { useCreateSupportTicketMutation } from "@trungpq15/lumora-core-web/features/helpCenter/api/helpCenterApi"
import { HelpCategory } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterContracts"
import { helpCategoryLabels } from "@trungpq15/lumora-core-web/features/helpCenter/model/helpCenterPresentation"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type Props = Readonly<{
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultCategory?: HelpCategory
}>

export function NewRequestDialog({
  open,
  onOpenChange,
  defaultCategory,
}: Props) {
  const { t } = useLocale()
  const router = useRouter()
  const [subject, setSubject] = useState("")
  const [category, setCategory] = useState<HelpCategory>(
    defaultCategory ?? HelpCategory.GettingStarted
  )
  const [body, setBody] = useState("")
  const [error, setError] = useState("")
  const [create, state] = useCreateSupportTicketMutation()

  async function submit() {
    setError("")
    try {
      const ticket = await create({
        subject: subject.trim(),
        category,
        body: body.trim(),
      }).unwrap()
      onOpenChange(false)
      router.push(`/help/requests/${ticket.id}`)
    } catch (reason: unknown) {
      setError(getApiErrorMessage(reason, t("help.sendFailed")))
    }
  }

  return (
    <Dialog
      onOpenChange={(value) => {
        if (!state.isLoading) onOpenChange(value)
      }}
      open={open}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("help.newRequest")}</DialogTitle>
          <DialogDescription>{t("help.newRequestHint")}</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <div className="space-y-1.5">
            <Label htmlFor="request-category">{t("help.category")}</Label>
            <Select
              onValueChange={(value) => {
                if (Object.values(HelpCategory).includes(value as HelpCategory))
                  setCategory(value as HelpCategory)
              }}
              value={category}
            >
              <SelectTrigger className="w-full" id="request-category">
                <SelectValue>{t(helpCategoryLabels[category])}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {Object.values(HelpCategory).map((value) => (
                  <SelectItem key={value} value={value}>
                    {t(helpCategoryLabels[value])}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="request-subject">{t("help.subject")}</Label>
            <Input
              id="request-subject"
              maxLength={160}
              onChange={(event) => setSubject(event.target.value)}
              required
              value={subject}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="request-body">{t("help.message")}</Label>
            <Textarea
              id="request-body"
              maxLength={5000}
              onChange={(event) => setBody(event.target.value)}
              required
              rows={6}
              value={body}
            />
            <p className="text-xs text-muted-foreground">
              {t("help.privacyHint")}
            </p>
          </div>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              disabled={state.isLoading}
              onClick={() => onOpenChange(false)}
              type="button"
              variant="outline"
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={state.isLoading || !subject.trim() || !body.trim()}
              type="submit"
            >
              {state.isLoading ? (
                <RefreshCw aria-hidden="true" className="animate-spin" />
              ) : null}
              {t("help.send")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
