"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  CircleAlert,
  RefreshCw,
  type LucideIcon,
} from "lucide-react"
import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Skeleton,
} from "@trungpq15/lumora-core-web/components/controls"
import type { WidgetState } from "@trungpq15/lumora-core-web/features/dashboard/model/widgetState"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { cn } from "@trungpq15/lumora-core-web/shared/utils"

type DashboardWidgetEmpty = Readonly<{
  title: string
  description?: string
  action?: ReactNode
}>

type DashboardWidgetCardProps<TData> = Readonly<{
  id: string
  title: string
  description?: string
  icon: LucideIcon
  link?: Readonly<{ href: string; label: string }>
  state: WidgetState<TData>
  isEmpty?: (data: TData) => boolean
  empty: DashboardWidgetEmpty
  skeletonRows?: number
  className?: string
  children: (data: TData) => ReactNode
}>

function WidgetSkeleton({
  rows,
  label,
}: Readonly<{ rows: number; label: string }>) {
  return (
    <div aria-busy="true" className="space-y-4" role="status">
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, index) => (
        <div className="flex items-center gap-3" key={index}>
          <Skeleton className="size-9 shrink-0 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-2/5" />
            <Skeleton className="h-3 w-3/5" />
          </div>
        </div>
      ))}
    </div>
  )
}

/** Card frame that owns the loading, retryable error and empty states so every widget stays consistent. */
export function DashboardWidgetCard<TData>({
  id,
  title,
  description,
  icon: Icon,
  link,
  state,
  isEmpty,
  empty,
  skeletonRows = 3,
  className,
  children,
}: DashboardWidgetCardProps<TData>) {
  const { t } = useLocale()
  const titleId = `${id}-title`
  const showEmpty = state.status === "ready" && isEmpty?.(state.data) === true

  return (
    <Card
      aria-labelledby={titleId}
      className={cn("h-full", className)}
      role="region"
    >
      <CardHeader>
        <div className="min-w-0">
          <CardTitle>
            <h2 className="text-sm font-semibold" id={titleId}>
              {title}
            </h2>
          </CardTitle>
          {description ? (
            <CardDescription className="mt-0.5 text-xs">
              {description}
            </CardDescription>
          ) : null}
        </div>
        {link ? (
          <CardAction>
            <Link
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-primary outline-none transition-colors hover:bg-primary/10 focus-visible:ring-3 focus-visible:ring-ring/50"
              href={link.href}
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" className="size-3" />
            </Link>
          </CardAction>
        ) : null}
      </CardHeader>
      <CardContent className="flex-1">
        {state.status === "loading" ? (
          <WidgetSkeleton label={t("common.loading")} rows={skeletonRows} />
        ) : null}
        {state.status === "error" ? (
          <Alert variant="destructive">
            <CircleAlert aria-hidden="true" />
            <AlertDescription>{state.message}</AlertDescription>
            {state.retry ? (
              <div className="col-start-2 mt-2">
                <Button
                  disabled={state.retrying}
                  onClick={state.retry}
                  size="sm"
                  variant="outline"
                >
                  <RefreshCw
                    aria-hidden="true"
                    className={state.retrying ? "animate-spin" : undefined}
                  />
                  {t("dashboard.retry")}
                </Button>
              </div>
            ) : null}
          </Alert>
        ) : null}
        {showEmpty ? (
          <Empty className="gap-3 border py-8">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Icon aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>{empty.title}</EmptyTitle>
              {empty.description ? (
                <EmptyDescription>{empty.description}</EmptyDescription>
              ) : null}
            </EmptyHeader>
            {empty.action}
          </Empty>
        ) : null}
        {state.status === "ready" && !showEmpty ? children(state.data) : null}
      </CardContent>
    </Card>
  )
}
