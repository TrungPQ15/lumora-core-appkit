"use client"

import { Button } from "@trungpq15/lumora-core-web/components/controls"

export type FilterTab<T extends string> = Readonly<{
  value: T
  label: string
  count: number
  /** Counts that need attention (for example failures) turn red when above zero. */
  attention?: boolean
}>

/**
 * A list's status filter with the number of items in each status, in the list's toolbar. It replaces
 * decorative stat cards: the numbers stay visible and clicking one narrows the list to it.
 */
export function FilterTabs<T extends string>({
  label,
  tabs,
  value,
  onChange,
}: Readonly<{
  label: string
  tabs: readonly FilterTab<T>[]
  value: T
  onChange: (value: T) => void
}>) {
  return (
    <div
      aria-label={label}
      className="flex flex-wrap items-center gap-1"
      role="group"
    >
      {tabs.map((tab) => {
        const selected = tab.value === value
        const alert = tab.attention && tab.count > 0
        return (
          <Button
            aria-pressed={selected}
            className={`h-8 gap-1.5 px-2.5 ${selected ? "bg-muted text-foreground hover:bg-muted" : "text-muted-foreground hover:text-foreground"}`}
            key={tab.value}
            onClick={() => onChange(tab.value)}
            size="sm"
            type="button"
            variant="ghost"
          >
            {tab.label}
            <span
              className={`rounded-full px-1.5 text-xs tabular-nums ${alert ? "bg-destructive/10 font-medium text-destructive" : selected ? "bg-background text-foreground" : "bg-muted text-muted-foreground"}`}
            >
              {tab.count}
            </span>
          </Button>
        )
      })}
    </div>
  )
}
