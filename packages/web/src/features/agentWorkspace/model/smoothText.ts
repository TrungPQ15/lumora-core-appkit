// Live group replies arrive in chunks (each poll brings the text written since the last one). Revealing a chunk a few
// characters per frame makes it read like the streamed direct chat instead of jumping.

/** Slowest reveal speed, so a short chunk still types out visibly. */
export const minRevealCharsPerSecond = 60
/** A new chunk is fully shown within about this long, so the view never lags far behind the server. */
export const revealCatchUpMs = 700

/** Reveal speed for a chunk of `hiddenChars` that just arrived: fast enough to finish within the catch-up time. */
export function revealCharsPerSecond(hiddenChars: number): number {
  return Math.max(
    minRevealCharsPerSecond,
    (hiddenChars * 1000) / revealCatchUpMs
  )
}

/**
 * How much of `target` to show after `elapsedMs` at `charsPerSecond` when `shown` is visible now (at least one more
 * character). Text that does not continue what is shown (another speaker, or the server's tail window moved) is shown
 * at once.
 */
export function nextRevealedText(
  shown: string,
  target: string,
  elapsedMs: number,
  charsPerSecond: number
): string {
  if (!target.startsWith(shown) || shown.length >= target.length) return target
  const step = Math.max(1, Math.ceil((charsPerSecond * elapsedMs) / 1000))
  return target.slice(0, Math.min(target.length, shown.length + step))
}
