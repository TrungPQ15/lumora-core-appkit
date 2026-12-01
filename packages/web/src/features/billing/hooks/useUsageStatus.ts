"use client"

import { useCallback } from "react"
import {
  billingApi,
  useUsageQuery,
} from "@trungpq15/lumora-core-web/features/billing/api/billingApi"
import { ApiTag } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { useAppDispatch } from "@trungpq15/lumora-core-web/shared/store/hooks"

/** The caller's chat usage: the session and the week, the same for every tier. */
export function useUsageStatus({
  skip = false,
}: Readonly<{ skip?: boolean }> = {}) {
  return useUsageQuery(undefined, { skip, refetchOnFocus: true })
}

/** Re-reads the usage after a chat message, a plan change or a refused message. */
export function useRefreshUsage() {
  const dispatch = useAppDispatch()
  return useCallback(() => {
    dispatch(billingApi.util.invalidateTags([ApiTag.Usage]))
  }, [dispatch])
}
