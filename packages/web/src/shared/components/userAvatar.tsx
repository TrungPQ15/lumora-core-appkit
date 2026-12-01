"use client"

import { apiAssetUrl } from "@trungpq15/lumora-core-web/shared/api/apiAssetUrl"

export function initialsOf(name: string): string {
  return (
    name
      .split(/[\s@._-]+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "?"
  )
}

/** A person's profile picture, or their initials on a neutral circle. Decorative: the name is shown next to it. */
export function UserAvatar({
  name,
  avatarUrl,
  className = "size-8 text-[11px]",
}: Readonly<{ name: string; avatarUrl?: string | null; className?: string }>) {
  const src = apiAssetUrl(avatarUrl)
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element -- served by the API with its own cache headers
    return (
      <img
        alt=""
        className={`shrink-0 rounded-full border border-border bg-muted object-cover ${className}`}
        src={src}
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-muted font-semibold text-muted-foreground ${className}`}
    >
      {initialsOf(name)}
    </span>
  )
}
