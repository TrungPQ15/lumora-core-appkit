"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useConfirmCheckoutMutation } from "@trungpq15/lumora-core-web/features/billing/api/billingApi"
import {
  isSubscriptionProcessing,
  MAX_STATUS_POLLS,
  parseCheckoutReturn,
  STATUS_POLL_DELAY,
  stripCheckoutParams,
} from "@trungpq15/lumora-core-web/features/billing/model/billingState"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"

export type CheckoutReturnState =
  | {
      kind:
        | "none"
        | "confirming"
        | "confirmed"
        | "processing"
        | "cancelled"
        | "invalid"
    }
  | { kind: "failed"; message: string }

const wait = (milliseconds: number) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

/** Reads Stripe's return parameters once, removes them from the URL, and verifies the session server-side. */
export function useCheckoutReturn(
  enabled: boolean,
  fallbackError: string
): CheckoutReturnState {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [initial] = useState(() => parseCheckoutReturn(searchParams))
  const [state, setState] = useState<CheckoutReturnState>(() =>
    initial.kind === "success" ? { kind: "confirming" } : { kind: initial.kind }
  )
  const [confirmCheckout] = useConfirmCheckoutMutation()
  // A ref (not effect cleanup) guards the one-time confirmation so React strict-mode remounts do not drop it.
  const handled = useRef(false)

  useEffect(() => {
    if (!enabled || initial.kind === "none" || handled.current) return
    handled.current = true
    router.replace(stripCheckoutParams(new URL(window.location.href)), {
      scroll: false,
    })
    if (initial.kind !== "success") return

    void (async () => {
      try {
        for (let attempt = 1; ; attempt++) {
          const subscription = await confirmCheckout({
            sessionId: initial.sessionId,
          }).unwrap()
          if (!isSubscriptionProcessing(subscription)) {
            setState({
              kind: subscription.isActive ? "confirmed" : "processing",
            })
            return
          }
          if (attempt >= MAX_STATUS_POLLS) {
            setState({ kind: "processing" })
            return
          }
          await wait(STATUS_POLL_DELAY)
        }
      } catch (error: unknown) {
        setState({
          kind: "failed",
          message: getApiErrorMessage(error, fallbackError),
        })
      }
    })()
  }, [confirmCheckout, enabled, fallbackError, initial, router])

  return state
}
