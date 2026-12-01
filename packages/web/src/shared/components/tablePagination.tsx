"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@trungpq15/lumora-core-web/components/controls"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

type TablePaginationProps = {
  currentPage: number
  pageSize: number
  totalItems: number
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}

const pageSizeOptions = [5, 10, 25, 50]

export function TablePagination({
  currentPage,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}: TablePaginationProps) {
  const { t } = useLocale()
  const pageCount = Math.max(1, Math.ceil(totalItems / pageSize))
  const firstItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const lastItem = Math.min(currentPage * pageSize, totalItems)
  const range = t("common.showingRange")
    .replace("{from}", String(firstItem))
    .replace("{to}", String(lastItem))
    .replace("{total}", String(totalItems))

  return (
    <footer className="@container border-t border-border/70 px-4 py-2.5 text-xs text-muted-foreground sm:px-5">
      <div className="flex flex-col gap-2 @md:flex-row @md:items-center @md:justify-between">
        <span className="tabular-nums">{range}</span>
        <div className="flex flex-wrap items-center justify-between gap-3 @md:justify-end">
          <div className="flex items-center gap-2">
            <span className="whitespace-nowrap">{t("common.rowsPerPage")}</span>
            <Select
              value={String(pageSize)}
              onValueChange={(value) => {
                const nextSize = Number(value)
                if (pageSizeOptions.includes(nextSize))
                  onPageSizeChange(nextSize)
              }}
            >
              <SelectTrigger
                aria-label={t("common.rowsPerPage")}
                className="h-8 w-[68px] bg-card text-xs"
              >
                <SelectValue>{pageSize}</SelectValue>
              </SelectTrigger>
              <SelectContent align="end">
                {pageSizeOptions.map((option) => (
                  <SelectItem key={option} value={String(option)}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="mr-1 tabular-nums">
              {currentPage} / {pageCount}
            </span>
            <Button
              aria-label={t("common.previous")}
              className="size-8"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              size="icon-sm"
              variant="outline"
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button
              aria-label={t("common.next")}
              className="size-8"
              disabled={currentPage >= pageCount}
              onClick={() => onPageChange(currentPage + 1)}
              size="icon-sm"
              variant="outline"
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
