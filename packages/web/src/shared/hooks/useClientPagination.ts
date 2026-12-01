"use client"

import { useMemo, useState } from "react"

export type ClientPagination<T> = Readonly<{
  /** The rows of the current page. */
  pageItems: readonly T[]
  /** 1-based page, clamped to the last page when the list shrinks (for example after a delete or a filter). */
  page: number
  pageSize: number
  totalItems: number
  /** Index of the first row of the page in the full list. */
  offset: number
  setPage: (page: number) => void
  /** Changes the page size and returns to the first page. */
  setPageSize: (pageSize: number) => void
}>

/**
 * Pages a list that the API returns whole, so long lists never render every row at once. Pair it with
 * `TablePagination` (`currentPage={page} totalItems={totalItems} …`). Server-paged lists keep their own paging.
 */
export function useClientPagination<T>(
  items: readonly T[],
  initialPageSize = 10
): ClientPagination<T> {
  const [requestedPage, setPage] = useState(1)
  const [pageSize, setPageSizeState] = useState(initialPageSize)
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize))
  const page = Math.min(Math.max(1, requestedPage), pageCount)
  const offset = (page - 1) * pageSize
  const pageItems = useMemo(
    () => items.slice(offset, offset + pageSize),
    [items, offset, pageSize]
  )

  return {
    pageItems,
    page,
    pageSize,
    totalItems: items.length,
    offset,
    setPage,
    setPageSize: (next) => {
      setPageSizeState(next)
      setPage(1)
    },
  }
}
