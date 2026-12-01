"use client"

import type { CSSProperties, ReactNode } from "react"
import {
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
  WifiOff,
} from "lucide-react"
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  useToastManager,
} from "@trungpq15/lumora-ui"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { appToastManager } from "@trungpq15/lumora-core-web/components/controls/toastManager"
import { NoticeTone } from "@trungpq15/lumora-core-web/shared/lib/notify"

type ToneStyle = Readonly<{ icon: ReactNode; chip: string; bar: string }>

const toneStyles: Readonly<Record<NoticeTone, ToneStyle>> = {
  [NoticeTone.Success]: {
    icon: <CircleCheck />,
    chip: "bg-success/12 text-success",
    bar: "bg-success",
  },
  [NoticeTone.Error]: {
    icon: <CircleAlert />,
    chip: "bg-destructive/10 text-destructive",
    bar: "bg-destructive",
  },
  [NoticeTone.Warning]: {
    icon: <TriangleAlert />,
    chip: "bg-warning/18 text-warning-foreground",
    bar: "bg-warning",
  },
  [NoticeTone.Info]: {
    icon: <Info />,
    chip: "bg-info/12 text-info",
    bar: "bg-info",
  },
  [NoticeTone.Offline]: {
    icon: <WifiOff />,
    chip: "bg-warning/18 text-warning-foreground",
    bar: "bg-warning",
  },
}

function isNoticeTone(value: string | undefined): value is NoticeTone {
  return Object.values<string>(NoticeTone).includes(value ?? "")
}

// The lumora-ui toast stacks from the bottom; these overrides mirror it to stack from the top.
const topStackClassName = [
  "top-0 bottom-auto origin-top rounded-xl border-border/70 bg-popover/95 shadow-lg shadow-black/8 backdrop-blur-md supports-[backdrop-filter]:bg-popover/85",
  "[--offset-y:calc(var(--toast-offset-y)+var(--toast-index)*var(--gap)+var(--toast-swipe-movement-y))]",
  "[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+var(--toast-index)*var(--peek)+var(--shrink)*var(--height)))_scale(var(--scale))]",
  "data-starting-style:[transform:translateY(-150%)]",
  "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(-150%)]",
  "after:top-auto after:bottom-full",
].join(" ")

// Keyframes for the countdown bar; inline so hosts need no extra stylesheet.
const progressKeyframes =
  "@keyframes lumora-toast-progress{from{transform:scaleX(1)}to{transform:scaleX(0)}}"

function AppToastList() {
  const { t } = useLocale()
  const { toasts } = useToastManager()

  return toasts.map((item) => {
    const style = isNoticeTone(item.type)
      ? toneStyles[item.type]
      : toneStyles[NoticeTone.Info]
    const timeout = item.timeout ?? 5_000
    const barStyle: CSSProperties = {
      animation: `lumora-toast-progress ${timeout}ms linear forwards`,
    }

    return (
      <Toast
        className={topStackClassName}
        key={item.id}
        swipeDirection={["up", "right"]}
        toast={item}
      >
        <ToastContent className="relative items-start gap-3 py-3.5 pr-3 pl-3.5">
          <span
            aria-hidden="true"
            className={`grid size-8 shrink-0 place-items-center rounded-lg [&_svg]:size-4 ${style.chip}`}
          >
            {style.icon}
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5 pt-1.5">
            <ToastTitle className="text-sm leading-tight font-medium text-foreground" />
            <ToastDescription className="text-[13px] leading-snug" />
            {item.actionProps ? (
              <div className="pt-2">
                <ToastAction className="h-7 px-2.5 text-xs" />
              </div>
            ) : null}
          </div>
          <ToastClose
            aria-label={t("common.closeNotification")}
            className="-mt-0.5 -mr-1 size-7"
          />
          {timeout > 0 ? (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden rounded-b-xl"
            >
              <span
                className={`block h-full origin-left opacity-60 group-data-expanded/toast:[animation-play-state:paused] ${style.bar}`}
                key={item.updateKey}
                style={barStyle}
              />
            </span>
          ) : null}
        </ToastContent>
      </Toast>
    )
  })
}

/** Renders `notify(...)` messages as a stack in the top-right corner (top centre on phones). */
export function AppToaster() {
  return (
    <ToastProvider limit={4} toastManager={appToastManager}>
      <ToastPortal>
        <style>{progressKeyframes}</style>
        <ToastViewport className="top-4 bottom-auto z-[100] max-w-sm sm:top-5 sm:right-5">
          <AppToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}
