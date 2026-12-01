// Which user message stays pinned at the top of the thread while its reply is read: the last one that has scrolled
// completely above the top of the view. Once the next user message reaches the top, that one takes over.

/** A user message's position: its id and the bottom edge, in the same coordinates as `viewTop`. */
export type PromptPosition = Readonly<{ id: string; bottom: number }>

/** The id of the prompt to pin, or null when no user message is above the view. `prompts` are in thread order. */
export function pinnedPromptId(
  prompts: readonly PromptPosition[],
  viewTop: number
): string | null {
  let pinned: string | null = null
  for (const prompt of prompts) {
    if (prompt.bottom > viewTop) break
    pinned = prompt.id
  }
  return pinned
}
