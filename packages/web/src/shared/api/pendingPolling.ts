/**
 * Progress screens ask the API again only while something they show is still pending (queued, running, indexing), and
 * not while the tab is hidden. With nothing pending they do not ask at all: the action that starts work refreshes the
 * list (its mutation invalidates it), which starts the polling again.
 */
export function pollWhilePending(pending: boolean, intervalMs: number) {
  return {
    pollingInterval: pending ? intervalMs : 0,
    skipPollingIfUnfocused: true,
  } as const
}

/** True when any item has one of the pending statuses. */
export function anyPending<T extends { status: string }>(
  items: readonly T[] | undefined,
  pending: ReadonlySet<string>
): boolean {
  return Boolean(items?.some((item) => pending.has(item.status)))
}
