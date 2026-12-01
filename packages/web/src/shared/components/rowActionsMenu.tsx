"use client"

import { Fragment, type ReactNode } from "react"
import Link from "next/link"
import { MoreHorizontal } from "lucide-react"
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@trungpq15/lumora-core-web/components/controls"

export type RowAction = Readonly<{
  id: string
  label: string
  icon?: ReactNode
  onSelect?: () => void
  /** Opens a page instead of running `onSelect`. */
  href?: string
  /** Why the action is unavailable; the entry stays visible, disabled, with this reason under its label. */
  disabledReason?: string
  destructive?: boolean
  /** Draws a separator above this entry (for example before Delete). */
  separatorBefore?: boolean
}>

/**
 * The `⋯` menu of a table row or list item: labelled entries instead of a row of bare icons. A disabled entry
 * keeps its reason on a second line, so people learn why rather than meeting a dead button.
 */
export function RowActionsMenu({
  label,
  actions,
  busy = false,
}: Readonly<{ label: string; actions: readonly RowAction[]; busy?: boolean }>) {
  if (actions.length === 0) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label={label}
            className="text-muted-foreground hover:text-foreground data-popup-open:bg-muted data-popup-open:text-foreground"
            disabled={busy}
            size="icon-sm"
            type="button"
            variant="ghost"
          />
        }
      >
        <MoreHorizontal aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 p-1">
        {actions.map((action, index) => {
          const content = (
            <>
              {action.icon}
              <span className="min-w-0">
                <span className="block">{action.label}</span>
                {action.disabledReason ? (
                  <span className="mt-0.5 block text-xs leading-4 whitespace-normal text-muted-foreground">
                    {action.disabledReason}
                  </span>
                ) : null}
              </span>
            </>
          )
          return (
            <Fragment key={action.id}>
              {action.separatorBefore && index > 0 ? (
                <DropdownMenuSeparator />
              ) : null}
              <DropdownMenuItem
                className="items-start gap-2 px-2 py-1.5 [&>svg]:mt-0.5"
                disabled={Boolean(action.disabledReason)}
                onClick={action.href ? undefined : action.onSelect}
                render={
                  action.href && !action.disabledReason ? (
                    <Link href={action.href} />
                  ) : undefined
                }
                variant={action.destructive ? "destructive" : "default"}
              >
                {content}
              </DropdownMenuItem>
            </Fragment>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
