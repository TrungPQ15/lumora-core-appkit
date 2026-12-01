/** "LHMC.LHO | lan@example.com", or only the email when the person has no department. */
export function personSublineText(
  email: string,
  departments: readonly string[] | undefined
): string {
  return departments && departments.length > 0
    ? `${departments.join(", ")} | ${email}`
    : email
}

/** First and last name, or the email when the person has no name. */
export function personDisplayName(
  person: Readonly<{
    firstName?: string | null
    lastName?: string | null
    fullName?: string | null
    email: string
  }>
): string {
  return (
    person.fullName?.trim() ||
    [person.firstName, person.lastName]
      .filter((part) => part?.trim())
      .join(" ") ||
    person.email
  )
}
