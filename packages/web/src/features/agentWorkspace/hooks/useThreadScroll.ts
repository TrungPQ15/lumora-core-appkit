"use client"

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type TouchEvent,
  type UIEvent,
  type WheelEvent,
} from "react"
import { pinnedPromptId } from "@trungpq15/lumora-core-web/features/agentChat"

const loadOlderThresholdPx = 80

/**
 * Scrolling of a chat thread, as in the direct agent chat: the view follows new content until the reader scrolls up,
 * then offers "scroll to bottom"; the user message whose replies are being read is pinned; older messages loaded above
 * keep the reader's place. User messages carry `data-user-message-id`.
 */
export function useThreadScroll({
  canLoadOlder,
  onLoadOlder,
}: Readonly<{ canLoadOlder: boolean; onLoadOlder: () => void }>) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const followRef = useRef(true)
  const intentRef = useRef(false)
  const lastTopRef = useRef(0)
  const heightRef = useRef(0)
  const firstIdRef = useRef<string | undefined>(undefined)
  const lastUserIdRef = useRef<string | undefined>(undefined)
  const touchYRef = useRef<number | null>(null)
  const frameRef = useRef<number | null>(null)
  const [showScrollToBottom, setShowScrollToBottom] = useState(false)
  const [pinnedId, setPinnedId] = useState<string | null>(null)

  const follow = useCallback(() => {
    if (frameRef.current !== null) return
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null
      const node = scrollRef.current
      if (!node || !followRef.current) return
      node.scrollTop = node.scrollHeight
      lastTopRef.current = node.scrollTop
      heightRef.current = node.scrollHeight
    })
  }, [])

  useEffect(() => {
    const node = scrollRef.current
    const content = contentRef.current
    if (!node || !content) return
    const observer = new ResizeObserver(() => {
      if (followRef.current) follow()
    })
    observer.observe(node)
    observer.observe(content)
    return () => {
      observer.disconnect()
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
      frameRef.current = null
    }
  }, [follow])

  const scrollToBottom = useCallback(() => {
    const node = scrollRef.current
    if (!node) return
    followRef.current = true
    intentRef.current = false
    setShowScrollToBottom(false)
    node.scrollTop = node.scrollHeight
    lastTopRef.current = node.scrollTop
  }, [])

  const updatePinned = useCallback((node: HTMLDivElement) => {
    const prompts = Array.from(
      node.querySelectorAll<HTMLElement>("[data-user-message-id]"),
      (element) => ({
        id: element.dataset.userMessageId ?? "",
        bottom: element.getBoundingClientRect().bottom,
      })
    )
    setPinnedId(pinnedPromptId(prompts, node.getBoundingClientRect().top))
  }, [])

  /**
   * Call from a layout effect whenever the thread changes. Older messages added above keep the reader's place; a new
   * message from the user always brings the view back to the bottom.
   */
  const afterRender = useCallback(
    (firstId: string | undefined, lastUserId: string | undefined) => {
      const node = scrollRef.current
      if (!node) return
      const prepended =
        firstIdRef.current !== undefined &&
        firstId !== firstIdRef.current &&
        heightRef.current > 0
      const userSent =
        lastUserIdRef.current !== undefined &&
        lastUserId !== undefined &&
        lastUserId !== lastUserIdRef.current
      if (userSent) {
        followRef.current = true
        intentRef.current = false
        setShowScrollToBottom(false)
      }
      if (prepended && !followRef.current)
        node.scrollTop += node.scrollHeight - heightRef.current
      else if (followRef.current) follow()
      else if (node.scrollHeight - node.scrollTop - node.clientHeight > 2)
        setShowScrollToBottom(true)
      firstIdRef.current = firstId
      lastUserIdRef.current = lastUserId
      heightRef.current = node.scrollHeight
      lastTopRef.current = node.scrollTop
    },
    [follow]
  )

  const pauseFollow = useCallback(() => {
    intentRef.current = true
    followRef.current = false
  }, [])

  const jumpTo = useCallback(
    (id: string) => {
      const node = scrollRef.current
      const target = node
        ? Array.from(
            node.querySelectorAll<HTMLElement>("[data-user-message-id]")
          ).find((element) => element.dataset.userMessageId === id)
        : undefined
      if (!node || !target) return
      pauseFollow()
      setShowScrollToBottom(true)
      const reduceMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)"
      ).matches
      node.scrollTo({
        top:
          node.scrollTop +
          target.getBoundingClientRect().top -
          node.getBoundingClientRect().top -
          12,
        behavior: reduceMotion ? "auto" : "smooth",
      })
    },
    [pauseFollow]
  )

  const onScroll = useCallback(
    (event: UIEvent<HTMLDivElement>) => {
      const node = event.currentTarget
      const upward = intentRef.current && node.scrollTop < lastTopRef.current
      const downward = intentRef.current && node.scrollTop > lastTopRef.current
      lastTopRef.current = node.scrollTop
      heightRef.current = node.scrollHeight
      const atBottom =
        node.scrollHeight - node.scrollTop - node.clientHeight <= 2
      if (atBottom && (!intentRef.current || downward)) {
        followRef.current = true
        intentRef.current = false
        setShowScrollToBottom(false)
      } else if (upward) {
        followRef.current = false
        setShowScrollToBottom(true)
      }
      if (upward && node.scrollTop < loadOlderThresholdPx && canLoadOlder)
        onLoadOlder()
      updatePinned(node)
    },
    [canLoadOlder, onLoadOlder, updatePinned]
  )

  // Only real reading gestures stop following; clicking a button inside the thread does not.
  const containerProps = {
    ref: scrollRef,
    onScroll,
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
      if (["ArrowUp", "PageUp", "Home"].includes(event.key)) pauseFollow()
    },
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) pauseFollow()
    },
    onTouchStart: (event: TouchEvent<HTMLDivElement>) => {
      touchYRef.current = event.touches[0]?.clientY ?? null
    },
    onTouchMove: (event: TouchEvent<HTMLDivElement>) => {
      const y = event.touches[0]?.clientY
      if (
        y !== undefined &&
        touchYRef.current !== null &&
        y > touchYRef.current
      )
        pauseFollow()
      touchYRef.current = y ?? null
    },
    onWheel: (event: WheelEvent<HTMLDivElement>) => {
      if (event.deltaY < 0) pauseFollow()
    },
  }

  return {
    containerProps,
    contentRef,
    afterRender,
    scrollToBottom,
    showScrollToBottom,
    pinnedId,
    jumpTo,
  } as const
}
