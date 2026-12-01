"use client"

import { useRef, useState, type ComponentProps } from "react"
import { Bot, MessageSquareText, Minus } from "lucide-react"
import {
  Button,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@trungpq15/lumora-core-web/components/controls"
import { AgentChatPage } from "@trungpq15/lumora-core-web/features/agentChat/components/agentChatPage"
import { useFloatingChatDrag } from "@trungpq15/lumora-core-web/features/agentChat/hooks/useFloatingChatDrag"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type PopoverActions = NonNullable<
  ComponentProps<typeof Popover>["actionsRef"]
>["current"]

export function FloatingAgentChat({
  hidden = false,
  storageKey,
}: {
  hidden?: boolean
  storageKey?: string
}) {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)
  const actionsRef = useRef<PopoverActions>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const { position, align, launcherRef, handlers } = useFloatingChatDrag(() =>
    actionsRef.current?.close()
  )

  return (
    <div
      className={
        hidden
          ? "hidden"
          : "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:right-6 sm:bottom-6"
      }
      ref={launcherRef}
      style={
        position
          ? { left: position.x, top: position.y, right: "auto", bottom: "auto" }
          : undefined
      }
    >
      <Popover
        actionsRef={actionsRef}
        modal={false}
        open={open && !hidden}
        onOpenChange={(nextOpen, details) => {
          if (
            details.reason === "outside-press" ||
            details.reason === "focus-out"
          )
            return
          if (nextOpen) setHasOpened(true)
          setOpen(nextOpen)
        }}
      >
        <PopoverTrigger
          {...handlers}
          render={
            <Button
              aria-label={t("chat.popup.open")}
              title={t("chat.popup.move")}
              className="size-12 touch-none cursor-grab rounded-full shadow-md ring-1 ring-border/20 active:cursor-grabbing"
              size="icon"
            />
          }
        >
          <MessageSquareText aria-hidden="true" className="size-5" />
        </PopoverTrigger>
        <PopoverContent
          align={align}
          side="top"
          sideOffset={10}
          positionMethod="fixed"
          keepMounted={hasOpened}
          aria-label={t("chat.title")}
          ref={panelRef}
          initialFocus={() => {
            // Restored content is repositioned on open; focus must not scroll the page.
            panelRef.current?.focus({ preventScroll: true })
            return false
          }}
          className="h-[min(36rem,calc(100dvh-6rem))] max-h-[var(--available-height)] w-[min(25rem,calc(100vw-2rem))] gap-0 overflow-hidden rounded-2xl border border-border/60 p-0 shadow-xl data-closed:hidden"
        >
          <div className="flex shrink-0 items-center gap-2.5 border-b border-border/60 bg-card px-4 py-2.5">
            <span className="grid size-8 place-items-center rounded-xl bg-primary/10 text-primary">
              <Bot aria-hidden="true" className="size-4" />
            </span>
            <PopoverTitle className="min-w-0 flex-1 truncate text-sm">
              {t("chat.title")}
            </PopoverTitle>
            <Button
              aria-label={t("chat.popup.minimize")}
              title={t("chat.popup.minimize")}
              onClick={() => actionsRef.current?.close()}
              size="icon-sm"
              variant="ghost"
            >
              <Minus aria-hidden="true" className="size-4" />
            </Button>
          </div>
          <AgentChatPage
            active={open && !hidden}
            mode="popup"
            popupStorageKey={storageKey}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
