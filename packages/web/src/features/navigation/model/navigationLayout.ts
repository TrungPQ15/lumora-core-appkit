import { z } from "zod"

/** A menu group of the tenant: a name written by an administrator, or a message key for the default groups. */
export const navigationGroupSchema = z.object({
  id: z.string(),
  label: z.string().nullish(),
  labelKey: z.string().nullish(),
  hrefs: z.array(z.string()),
})
export type NavigationGroup = z.infer<typeof navigationGroupSchema>

/** `groups` is null while the tenant uses the default layout. */
export const navigationLayoutSchema = z.object({
  groups: z.array(navigationGroupSchema).nullable(),
  updatedAt: z.string().nullish(),
  /** Who saved the groups last (their name, or email without one). */
  updatedByName: z.string().nullish(),
})
export type NavigationLayout = z.infer<typeof navigationLayoutSchema>

export const navigationLimits = {
  groups: 20,
  label: 40,
  pagesPerGroup: 40,
} as const

export {
  arrangeNavigation,
  defaultNavigationGroups,
  type ArrangedEntry,
} from "@trungpq15/lumora-core-web/features/navigation/model/navigationArrange"
