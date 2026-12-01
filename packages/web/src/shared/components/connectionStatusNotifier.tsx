"use client"

import { useEffect, useRef } from "react"
import {
  ConnectionStatus,
  probeConnection,
} from "@trungpq15/lumora-core-web/shared/api/connectionMonitor"
import { useConnectionStatus } from "@trungpq15/lumora-core-web/shared/hooks/useConnectionStatus"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"

const connectionToastId = "lumora-connection"

/** Keeps one flash message on screen while the network or the API is down, then says it is back. */
export function ConnectionStatusNotifier() {
  const { t } = useLocale()
  const status = useConnectionStatus()
  const wasDisconnected = useRef(false)

  useEffect(() => {
    if (status === ConnectionStatus.Online) {
      if (!wasDisconnected.current) return
      wasDisconnected.current = false
      notify.success(t("connection.restored"), {
        id: connectionToastId,
        description: t("connection.restoredDescription"),
      })
      return
    }

    wasDisconnected.current = true
    const offline = status === ConnectionStatus.Offline
    notify.offline(
      t(offline ? "connection.offlineTitle" : "connection.serverTitle"),
      {
        id: connectionToastId,
        description: t(
          offline
            ? "connection.offlineDescription"
            : "connection.serverDescription"
        ),
        action: {
          label: t("connection.retry"),
          onClick: () => void probeConnection(),
        },
      }
    )
  }, [status, t])

  return null
}
