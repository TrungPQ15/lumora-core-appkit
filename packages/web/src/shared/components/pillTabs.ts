/**
 * The look of page-level tabs: a muted track with the active tab raised on it. `Tabs` from the controls renders it
 * by default; these classes give the same look to tab lists that must stay links or buttons (route tabs, panels
 * that already own their selection state), so every page switches views the same way.
 */
export const pillTabListClass =
  "inline-flex h-8 w-fit max-w-full items-center gap-0.5 overflow-x-auto rounded-lg bg-muted p-[3px] text-muted-foreground"

export function pillTabClass(selected: boolean): string {
  return `inline-flex h-full shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent px-3 py-0.5 text-sm font-medium whitespace-nowrap outline-none transition-all focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4 [&_svg]:shrink-0 ${selected ? "bg-background text-foreground shadow-sm hover:bg-background" : "text-muted-foreground hover:text-foreground"}`
}
