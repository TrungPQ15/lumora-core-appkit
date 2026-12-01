"use client"

import { Spinner } from "@trungpq15/lumora-core-web/components/controls"
import { LumoraMark } from "@trungpq15/lumora-core-web/shared/components/lumoraMark"

/**
 * The full-screen brand splash shown while the app finds out who is signed in (opening the app, the sign-in page of
 * someone already signed in, the workspace before the session is known), so no page flashes before the redirect.
 * <paramref name="overlay"/> covers a page that is already laid out (the sign-in frame).
 */
export function SplashScreen({
  label,
  overlay = false,
}: Readonly<{ label: string; overlay?: boolean }>) {
  return (
    <main
      className={`grid min-h-svh place-items-center bg-background px-6 ${overlay ? "fixed inset-0 z-50" : ""}`}
    >
      <div
        aria-live="polite"
        className="flex flex-col items-center gap-5"
        role="status"
      >
        <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
          <LumoraMark className="size-12" />
        </span>
        <span className="flex items-center gap-2.5 text-sm font-medium text-foreground">
          <Spinner aria-hidden="true" className="size-4 text-primary" />
          {label}
        </span>
        <span
          aria-hidden="true"
          className="h-1 w-36 overflow-hidden rounded-full bg-muted"
        >
          <span className="block h-full w-2/5 animate-pulse rounded-full bg-primary/70" />
        </span>
      </div>
    </main>
  )
}
