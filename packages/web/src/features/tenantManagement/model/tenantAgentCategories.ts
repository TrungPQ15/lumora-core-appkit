import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import {
  agentCategoryLimits,
  type TenantAgentCategory,
} from "./tenantContracts"

/** A category row being edited: saved ones keep their id, new ones have none until saved. */
export type CategoryDraft = { key: string; id: string | null; name: string }

/** Moves the row at `index` one place up (-1) or down (1); the list is unchanged at the ends. */
export function moveDraft(
  drafts: readonly CategoryDraft[],
  index: number,
  step: -1 | 1
): CategoryDraft[] {
  const target = index + step
  if (
    index < 0 ||
    index >= drafts.length ||
    target < 0 ||
    target >= drafts.length
  )
    return [...drafts]
  const next = [...drafts]
  ;[next[index], next[target]] = [next[target]!, next[index]!]
  return next
}

/** How many agents lose their category when the drafts are saved (their category was removed). */
export function removedAgentCount(
  saved: readonly TenantAgentCategory[],
  drafts: readonly CategoryDraft[]
): number {
  const kept = new Set(drafts.map((draft) => draft.id).filter(Boolean))
  return saved
    .filter((category) => !kept.has(category.id))
    .reduce((total, category) => total + category.agentCount, 0)
}

/** The first problem that would make the API refuse the list, or null. */
export function categoryDraftError(
  drafts: readonly CategoryDraft[]
): MessageKey | null {
  if (drafts.length > agentCategoryLimits.maxCategories)
    return "tenants.agentTooMany"
  const names = drafts.map((draft) => draft.name.trim())
  if (
    names.some(
      (name) =>
        name.length === 0 || name.length > agentCategoryLimits.maxNameLength
    )
  )
    return "tenants.agentNameInvalid"
  if (
    new Set(names.map((name) => name.toLocaleLowerCase())).size !== names.length
  )
    return "tenants.agentNameDuplicate"
  return null
}
