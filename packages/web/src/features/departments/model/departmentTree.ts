import type { Department } from "./departmentContracts"

export type DepartmentNode = Department & { depth: number; childCount: number }

/** Departments in tree order (each parent followed by its children, siblings by name), with their depth. */
export function flattenTree(
  departments: readonly Department[]
): DepartmentNode[] {
  const byParent = new Map<string | null, Department[]>()
  const ids = new Set(departments.map((department) => department.id))
  for (const department of departments) {
    // A parent outside the list (should not happen) shows the department at the top level.
    const key =
      department.parentId && ids.has(department.parentId)
        ? department.parentId
        : null
    byParent.set(key, [...(byParent.get(key) ?? []), department])
  }
  const result: DepartmentNode[] = []
  const visit = (parentId: string | null, depth: number) => {
    const children = [...(byParent.get(parentId) ?? [])].sort((a, b) =>
      a.name.localeCompare(b.name)
    )
    for (const child of children) {
      result.push({
        ...child,
        depth,
        childCount: byParent.get(child.id)?.length ?? 0,
      })
      visit(child.id, depth + 1)
    }
  }
  visit(null, 0)
  return result
}

/** The department and everything under it: a department cannot move under any of these. */
export function selfAndDescendants(
  departments: readonly Department[],
  id: string
): Set<string> {
  const result = new Set<string>([id])
  let grew = true
  while (grew) {
    grew = false
    for (const department of departments) {
      if (
        department.parentId &&
        result.has(department.parentId) &&
        !result.has(department.id)
      ) {
        result.add(department.id)
        grew = true
      }
    }
  }
  return result
}

/** Names from the top level down to the department, for breadcrumbs. */
export function pathOf(
  departments: readonly Department[],
  id: string
): string[] {
  const byId = new Map(
    departments.map((department) => [department.id, department])
  )
  const names: string[] = []
  let current = byId.get(id)
  const seen = new Set<string>()
  while (current && !seen.has(current.id)) {
    seen.add(current.id)
    names.unshift(current.name)
    current = current.parentId ? byId.get(current.parentId) : undefined
  }
  return names
}
