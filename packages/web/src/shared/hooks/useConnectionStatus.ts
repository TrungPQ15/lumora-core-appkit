"use client"

import { useSyncExternalStore } from "react"
import {
  getConnectionSnapshot,
  getServerConnectionSnapshot,
  subscribeToConnection,
  type ConnectionStatus,
} from "@trungpq15/lumora-core-web/shared/api/connectionMonitor"

/** Whether the browser is online and the API answers; updates live. */
export function useConnectionStatus(): ConnectionStatus {
  return useSyncExternalStore(
    subscribeToConnection,
    getConnectionSnapshot,
    getServerConnectionSnapshot
  )
}
