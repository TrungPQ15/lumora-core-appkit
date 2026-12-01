import type { ReactNode } from "react"

/** The card of one subject on a settings or detail page; its parts are separated by dividers. */
export function SectionCard({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-card">
      {children}
    </div>
  )
}

/**
 * One topic inside a SectionCard: what it is on the left, its fields on the right, stacked on narrow screens.
 * `stacked` keeps the fields under the heading at every width, for editors and tables that need the whole row.
 */
export function FormSection({
  id,
  title,
  description,
  stacked = false,
  children,
}: Readonly<{
  id: string
  title: string
  description?: ReactNode
  stacked?: boolean
  children: ReactNode
}>) {
  return (
    <section
      aria-labelledby={id}
      className={`grid gap-4 p-5 sm:p-6 ${stacked ? "" : "lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-10"}`}
    >
      <header className="min-w-0">
        <h3 className="text-base font-semibold text-foreground" id={id}>
          {title}
        </h3>
        {description ? (
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </header>
      <div className="min-w-0 space-y-4">{children}</div>
    </section>
  )
}
