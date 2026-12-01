"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { useGetDepartmentUserPathsQuery } from "@trungpq15/lumora-core-web/features/departments/api/departmentApi"

type PersonDepartments = Readonly<{
  request: (userId: string) => void
  paths: ReadonlyMap<string, readonly string[]>
}>

const PersonDepartmentsContext = createContext<PersonDepartments | null>(null)
const maxTracked = 200

/**
 * Looks up the departments of every person shown on the page in one request: each person component registers its
 * user id, and the ids are fetched together a moment later. Placed once in the workspace shell; outside it (or for
 * viewers who may not see departments) people show their email only.
 */
export function PersonDepartmentsProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const session = useAuthSession()
  const canView = hasPermission(session, PermissionCode.DepartmentView)
  const [ids, setIds] = useState<readonly string[]>([])
  const pending = useRef(new Set<string>())
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const request = useCallback(
    (userId: string) => {
      if (!canView) return
      pending.current.add(userId)
      if (timer.current) return
      timer.current = setTimeout(() => {
        timer.current = null
        const added = [...pending.current]
        pending.current.clear()
        setIds((current) => {
          const next = [...new Set([...current, ...added])]
          if (next.length === current.length) return current
          // The most recently shown people win when a session has seen very many.
          return next.slice(-maxTracked).sort()
        })
      }, 40)
    },
    [canView]
  )

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    []
  )

  const query = useGetDepartmentUserPathsQuery(ids, {
    skip: !canView || ids.length === 0,
  })
  const value = useMemo<PersonDepartments>(
    () => ({
      request,
      paths: new Map(Object.entries(query.data ?? {})),
    }),
    [request, query.data]
  )

  return (
    <PersonDepartmentsContext.Provider value={value}>
      {children}
    </PersonDepartmentsContext.Provider>
  )
}

/** The person's departments as dot-joined paths ("LHMC.LHO"); empty outside the provider or while loading. */
export function usePersonDepartments(
  userId: string | null | undefined
): readonly string[] | undefined {
  const context = useContext(PersonDepartmentsContext)
  const request = context?.request
  useEffect(() => {
    if (request && userId) request(userId)
  }, [request, userId])
  return userId ? context?.paths.get(userId) : undefined
}
