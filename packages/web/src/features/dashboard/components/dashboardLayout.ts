/** Keeps the stat row balanced for however many cards the user's permissions allow. */
export function statGridClass(count: number): string {
  // Compact stats fit one row on wide screens; below that they wrap into balanced rows.
  if (count >= 7) return "grid-cols-2 lg:grid-cols-4"
  if (count === 6) return "grid-cols-2 md:grid-cols-3 2xl:grid-cols-6"
  if (count === 5) return "grid-cols-2 md:grid-cols-3 2xl:grid-cols-5"
  if (count === 4) return "grid-cols-2 lg:grid-cols-4"
  if (count === 3) return "grid-cols-1 sm:grid-cols-3"
  if (count === 2) return "grid-cols-2"
  return "grid-cols-1 sm:max-w-xs"
}
