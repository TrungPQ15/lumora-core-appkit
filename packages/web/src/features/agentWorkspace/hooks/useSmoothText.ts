"use client"

import { useEffect, useRef, useState } from "react"
import {
  nextRevealedText,
  revealCharsPerSecond,
} from "@trungpq15/lumora-core-web/features/agentWorkspace/model/smoothText"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
  )
}

/**
 * Reveals growing text a few characters per frame. Text already there on mount is shown at once (opening a
 * conversation mid-reply does not replay it); with reduced motion every update is shown at once.
 */
export function useSmoothText(target: string): string {
  const [shown, setShown] = useState(target)
  const shownRef = useRef(target)

  useEffect(() => {
    if (prefersReducedMotion() || !target.startsWith(shownRef.current)) {
      shownRef.current = target
      setShown(target)
      return
    }
    let frame = 0
    let last = performance.now()
    const speed = revealCharsPerSecond(target.length - shownRef.current.length)
    const step = (now: number) => {
      const next = nextRevealedText(shownRef.current, target, now - last, speed)
      last = now
      shownRef.current = next
      setShown(next)
      if (next.length < target.length) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target])

  return shown
}
