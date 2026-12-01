"use client"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type KeyboardEvent,
} from "react"
import {
  constrainChatLauncher,
  type ChatLauncherPosition,
} from "@trungpq15/lumora-core-web/features/agentChat/model/floatingChatPosition"

export function useFloatingChatDrag(onDragStart: () => void) {
  const [position, setPosition] = useState<ChatLauncherPosition | null>(null)
  const [align, setAlign] = useState<"start" | "end">("end")
  const dragRef = useRef<{
    id: number
    x: number
    y: number
    origin: ChatLauncherPosition
    latest: ChatLauncherPosition
    moved: boolean
  } | null>(null)
  const suppressClickRef = useRef(false)
  const launcherRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<Animation | null>(null)
  const animateFromRef = useRef<ChatLauncherPosition | null>(null)
  const viewport = () => ({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const resize = () => {
      animationRef.current?.cancel()
      animateFromRef.current = null
      setPosition(
        (current) => current && constrainChatLauncher(current, viewport(), true)
      )
    }
    window.addEventListener("resize", resize)
    return () => {
      window.removeEventListener("resize", resize)
      animationRef.current?.cancel()
    }
  }, [])

  useLayoutEffect(() => {
    const from = animateFromRef.current
    animateFromRef.current = null
    if (
      !from ||
      !position ||
      !launcherRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return
    // Animate the visual offset, not layout, so docking stays on the compositor.
    animationRef.current = launcherRef.current.animate(
      [
        {
          transform: `translate(${from.x - position.x}px, ${from.y - position.y}px)`,
        },
        { transform: "translate(0, 0)" },
      ],
      { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    )
  }, [position])

  function moveTo(next: ChatLauncherPosition, from: ChatLauncherPosition) {
    animationRef.current?.cancel()
    animateFromRef.current = from
    setPosition(next)
    setAlign(next.x < window.innerWidth / 2 ? "start" : "end")
  }

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const rect = event.currentTarget.getBoundingClientRect()
    const animating = animationRef.current?.playState === "running"
    animationRef.current?.cancel()
    suppressClickRef.current = false
    const origin = { x: rect.x, y: rect.y }
    if (animating) setPosition(origin)
    dragRef.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      origin,
      latest: origin,
      moved: false,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    const dx = event.clientX - drag.x
    const dy = event.clientY - drag.y
    if (!drag.moved && Math.hypot(dx, dy) < 6) return
    if (!drag.moved) {
      drag.moved = true
      suppressClickRef.current = true
      onDragStart()
    }
    drag.latest = constrainChatLauncher(
      { x: drag.origin.x + dx, y: drag.origin.y + dy },
      viewport()
    )
    setPosition(drag.latest)
  }

  function onPointerEnd(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    if (drag.moved) {
      const next = constrainChatLauncher(drag.latest, viewport(), true)
      moveTo(next, drag.latest)
    }
    dragRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId)
  }

  function onClickCapture(event: MouseEvent<HTMLButtonElement>) {
    if (!suppressClickRef.current || event.detail === 0) return
    suppressClickRef.current = false
    event.preventDefault()
    event.stopPropagation()
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (
      !event.altKey ||
      !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)
    )
      return
    event.preventDefault()
    const rect = event.currentTarget.getBoundingClientRect()
    const next = constrainChatLauncher(
      {
        x:
          rect.x +
          (event.key === "ArrowLeft"
            ? -32
            : event.key === "ArrowRight"
              ? 32
              : 0),
        y:
          rect.y +
          (event.key === "ArrowUp" ? -32 : event.key === "ArrowDown" ? 32 : 0),
      },
      viewport()
    )
    onDragStart()
    moveTo(next, { x: rect.x, y: rect.y })
  }

  return {
    position,
    align,
    launcherRef,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
      onLostPointerCapture: onPointerEnd,
      onClickCapture,
      onKeyDown,
    },
  }
}
