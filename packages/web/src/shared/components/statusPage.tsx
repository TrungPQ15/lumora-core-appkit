"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { FileQuestion, ShieldX, Wrench } from "lucide-react"
import { DocumentTitle } from "@trungpq15/lumora-core-web/shared/components/documentTitle"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { StatusPageKind } from "./statusPageKind"

const statusPageContent: Record<
  StatusPageKind,
  { title: MessageKey; description: MessageKey; icon: typeof ShieldX }
> = {
  [StatusPageKind.Forbidden]: {
    title: "errors.forbiddenTitle",
    description: "errors.forbiddenDescription",
    icon: ShieldX,
  },
  [StatusPageKind.NotFound]: {
    title: "errors.notFoundTitle",
    description: "errors.notFoundDescription",
    icon: FileQuestion,
  },
  [StatusPageKind.Maintenance]: {
    title: "errors.maintenanceTitle",
    description: "errors.maintenanceDescription",
    icon: Wrench,
  },
}

type StatusPageProps = Readonly<{
  kind: StatusPageKind
  description?: string
  children?: ReactNode
  embedded?: boolean
}>

export function StatusPage({
  kind,
  description,
  children,
  embedded = false,
}: StatusPageProps) {
  const { t } = useLocale()
  const content = statusPageContent[kind]
  const Icon = content.icon
  const Container = embedded ? "div" : "main"

  return (
    <Container className="grid min-h-svh place-items-center bg-background px-6 py-16">
      {/* Embedded inside the workspace, the shell already titles the tab. */}
      {embedded ? null : (
        <DocumentTitle page={t(content.title)} site={t("brand.name")} />
      )}
      <section className="w-full max-w-lg rounded-lg border border-border bg-card p-8 text-center shadow-sm sm:p-10">
        <span className="mx-auto grid size-14 place-items-center rounded-xl bg-muted text-primary">
          <Icon aria-hidden="true" className="size-7" />
        </span>
        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
          Lumora
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
          {t(content.title)}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
          {description ?? t(content.description)}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {children ?? (
            <Link
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              href="/dashboard"
            >
              {t("errors.backDashboard")}
            </Link>
          )}
        </div>
      </section>
    </Container>
  )
}
