import type { ReactNode } from "react"

type PageHeadingProps = {
  title: string
  description?: string
  eyebrow?: string
  actions?: ReactNode
}

export function PageHeading({ title, actions }: PageHeadingProps) {
  return (
    <>
      <h1 className="sr-only">{title}</h1>
      {actions ? (
        <div className="mb-4 flex flex-wrap items-center justify-end gap-2">
          {actions}
        </div>
      ) : null}
    </>
  )
}
