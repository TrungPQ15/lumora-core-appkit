/** Time zones for the job schedule: offsets and the list a person picks from. */

/** "GMT+07:00" for a zone right now (empty when the browser cannot tell). */
export function zoneOffset(timeZone: string, locale = "en"): string {
  try {
    const part = new Intl.DateTimeFormat(locale, {
      timeZone,
      timeZoneName: "longOffset",
    })
      .formatToParts(new Date())
      .find((item) => item.type === "timeZoneName")
    return part?.value === "GMT" ? "GMT+00:00" : (part?.value ?? "")
  } catch {
    return ""
  }
}

const fallbackZones = [
  "UTC",
  "Asia/Ho_Chi_Minh",
  "Asia/Bangkok",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Asia/Shanghai",
  "Europe/London",
  "Europe/Paris",
  "America/New_York",
  "America/Los_Angeles",
  "Australia/Sydney",
]
/** Browsers list some zones by their old IANA names; show the current name (the old one still matches a search). */
const currentNames: Readonly<Record<string, string>> = {
  "Asia/Saigon": "Asia/Ho_Chi_Minh",
  "Asia/Calcutta": "Asia/Kolkata",
  "Asia/Katmandu": "Asia/Kathmandu",
  "Asia/Rangoon": "Asia/Yangon",
  "Europe/Kiev": "Europe/Kyiv",
  "America/Buenos_Aires": "America/Argentina/Buenos_Aires",
  "Atlantic/Faeroe": "Atlantic/Faroe",
  "Pacific/Truk": "Pacific/Chuuk",
  "Pacific/Ponape": "Pacific/Pohnpei",
}
type ZoneOption = Readonly<{ id: string; offset: string; search: string }>

/** Every zone the browser knows, by current name, plus the fallback list and the saved zone. */
export function timeZoneOptions(
  current: string,
  listed?: readonly string[]
): ZoneOption[] {
  let zones: readonly string[] = listed ?? fallbackZones
  if (!listed) {
    try {
      zones =
        (
          Intl as unknown as { supportedValuesOf?: (key: string) => string[] }
        ).supportedValuesOf?.("timeZone") ?? fallbackZones
    } catch {
      zones = fallbackZones
    }
  }
  const options = new Map<string, string>()
  for (const zone of [...zones, ...fallbackZones, current]) {
    if (!zone) continue
    const id = currentNames[zone] ?? zone
    options.set(id, `${options.get(id) ?? ""} ${zone}`.trim())
  }
  return [...options].map(([id, names]) => {
    const offset = zoneOffset(id, "en").replace("GMT", "UTC")
    return { id, offset, search: `${names} ${id} ${offset}`.toLowerCase() }
  })
}
