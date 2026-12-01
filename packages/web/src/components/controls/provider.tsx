"use client"

import type { ReactNode } from "react"
import { ControlsProvider as UiControlsProvider } from "@trungpq15/lumora-ui"
import { AppToaster } from "@trungpq15/lumora-core-web/components/controls/appToaster"
import { ConnectionStatusNotifier } from "@trungpq15/lumora-core-web/shared/components/connectionStatusNotifier"

/** lumora-ui's providers plus Core's top-right flash messages and the connection watcher. */
export function ControlsProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <UiControlsProvider>
      {children}
      <AppToaster />
      <ConnectionStatusNotifier />
    </UiControlsProvider>
  )
}
