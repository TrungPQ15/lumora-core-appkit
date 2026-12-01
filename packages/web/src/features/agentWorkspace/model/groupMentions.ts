export type MentionCandidate = Readonly<{
  agentId: string
  name: string
  isCoordinator: boolean
}>
export type MentionQuery = Readonly<{ start: number; query: string }>

const mentionPattern = /(?:^|\s)@([^\s@]{0,40})$/u

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim()
}

/** Returns the active `@query` that ends at the caret, if the user is typing a mention. */
export function findMentionQuery(
  text: string,
  caret: number
): MentionQuery | null {
  const before = text.slice(0, Math.max(0, Math.min(caret, text.length)))
  const match = mentionPattern.exec(before)
  if (!match) return null
  const query = match[1] ?? ""
  return { start: before.length - query.length - 1, query }
}

export function filterMentionCandidates<T extends MentionCandidate>(
  candidates: readonly T[],
  query: string
): T[] {
  const needle = normalizeSearchText(query)
  if (!needle) return [...candidates]
  const scored = candidates.flatMap((candidate) => {
    const name = normalizeSearchText(candidate.name)
    const score = name.startsWith(needle)
      ? 0
      : name.split(/\s+/).some((word) => word.startsWith(needle))
        ? 1
        : name.includes(needle)
          ? 2
          : -1
    return score < 0 ? [] : [{ candidate, score }]
  })
  return scored
    .sort((left, right) => left.score - right.score)
    .map((entry) => entry.candidate)
}

/** Replaces the active `@query` with `@Name ` and returns the new text plus caret position. */
export function insertMention(
  text: string,
  mention: MentionQuery,
  caret: number,
  name: string
): Readonly<{ text: string; caret: number }> {
  const end = Math.max(mention.start, Math.min(caret, text.length))
  const inserted = `@${name} `
  const after = text.slice(end).replace(/^\s+/, "")
  return {
    text: `${text.slice(0, mention.start)}${inserted}${after}`,
    caret: mention.start + inserted.length,
  }
}

function containsMention(text: string, name: string): boolean {
  const needle = `@${name}`.toLowerCase()
  const haystack = text.toLowerCase()
  let index = haystack.indexOf(needle)
  while (index >= 0) {
    const before = index === 0 ? " " : (haystack[index - 1] ?? " ")
    const after = haystack[index + needle.length] ?? " "
    if (/\s/u.test(before) && !/[\p{L}\p{N}_-]/u.test(after)) return true
    index = haystack.indexOf(needle, index + 1)
  }
  return false
}

/**
 * Picks the explicit `targetAgentId` for a send. Only mentions chosen in the picker count, they must still be in
 * the text, and exactly one non-coordinator member must remain; otherwise the coordinator routes the request.
 */
export function resolveMentionTarget(
  text: string,
  picked: readonly MentionCandidate[]
): string | undefined {
  const targets = new Map<string, MentionCandidate>()
  for (const candidate of picked) {
    if (!candidate.isCoordinator && containsMention(text, candidate.name))
      targets.set(candidate.agentId, candidate)
  }
  return targets.size === 1 ? [...targets.keys()][0] : undefined
}
