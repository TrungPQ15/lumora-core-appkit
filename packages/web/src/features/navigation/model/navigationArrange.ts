import type { NavigationGroup } from "@trungpq15/lumora-core-web/features/navigation/model/navigationLayout"

/**
 * The layout a tenant starts with: everyday pages stay flat; only admin pages that belong together are grouped.
 * Pages a person may not open are skipped, and a group with a single page they may open shows as that page.
 */
export const defaultNavigationGroups: readonly NavigationGroup[] = [
  {
    id: "people",
    labelKey: "nav.group.people",
    hrefs: ["/users", "/departments", "/permissions", "/audit-logs"],
  },
  {
    id: "ai",
    labelKey: "nav.group.ai",
    hrefs: ["/agents", "/ontology", "/admin/ai/model-deployments"],
  },
  {
    id: "email",
    labelKey: "nav.group.email",
    hrefs: [
      "/admin/email-campaigns",
      "/admin/email-templates",
      "/admin/email-settings",
      "/admin/email-deliveries",
    ],
  },
]

export type ArrangedEntry<Link> =
  | Readonly<{ kind: "link"; link: Link }>
  | Readonly<{ kind: "group"; group: NavigationGroup; links: readonly Link[] }>

/**
 * Places the visible links (already in menu order) into the tenant's groups. A group shows where its first visible
 * page would be, with its pages in menu order; a group with one visible page shows that page on its own.
 */
export function arrangeNavigation<Link extends Readonly<{ href: string }>>(
  links: readonly Link[],
  groups: readonly NavigationGroup[]
): ArrangedEntry<Link>[] {
  const groupOf = new Map<string, NavigationGroup>()
  for (const group of groups)
    for (const href of group.hrefs)
      if (!groupOf.has(href)) groupOf.set(href, group)
  const members = new Map<string, Link[]>()
  for (const link of links) {
    const group = groupOf.get(link.href)
    if (group) members.set(group.id, [...(members.get(group.id) ?? []), link])
  }

  const placed = new Set<string>()
  const entries: ArrangedEntry<Link>[] = []
  for (const link of links) {
    const group = groupOf.get(link.href)
    const groupLinks = group ? (members.get(group.id) ?? []) : []
    if (!group || groupLinks.length < 2) {
      entries.push({ kind: "link", link })
    } else if (!placed.has(group.id)) {
      placed.add(group.id)
      entries.push({ kind: "group", group, links: groupLinks })
    }
  }
  return entries
}
