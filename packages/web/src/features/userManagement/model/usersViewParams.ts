/** The accounts view of the Users page; products add views next to it (see `UserManagementView`). */
export const accountsView = "users"

/** The invitations of the current workspace (sent, accepted, expired). */
export const invitationsView = "invitations"

/** Reads one query parameter (URLSearchParams or Next's ReadonlyURLSearchParams). */
export type ParamReader = Readonly<{ get(name: string): string | null }>

/** The view the address asks for, when the page knows it; otherwise the accounts view. */
export function parseUsersView(
  params: ParamReader,
  knownViews: readonly string[]
): string {
  const view = params.get("view")
  return view && knownViews.includes(view) ? view : accountsView
}

/**
 * Address of a Users page view. The accounts view always has a clean address; a product view
 * keeps its own parameters (filters) so a link or Back lands on the same list.
 */
export function usersViewHref(
  view: string,
  params: Readonly<Record<string, string>> = {}
): string {
  if (view === accountsView) return "/users"
  return `/users?${new URLSearchParams({ view, ...params }).toString()}`
}
