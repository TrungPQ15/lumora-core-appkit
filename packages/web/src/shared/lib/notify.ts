"use client"

import { appToastManager } from "@trungpq15/lumora-core-web/components/controls/toastManager"

/** How a flash message looks and how long it stays. */
export enum NoticeTone {
  Success = "success",
  Error = "error",
  Warning = "warning",
  Info = "info",
  Offline = "offline",
}

export type NotifyOptions = Readonly<{
  /** A second line under the title. */
  description?: string
  /** Milliseconds before it closes; `0` keeps it until closed. */
  timeout?: number
  /** Reusing an id replaces that message instead of stacking another one. */
  id?: string
  action?: Readonly<{ label: string; onClick: () => void }>
}>

const defaultTimeouts: Readonly<Record<NoticeTone, number>> = {
  [NoticeTone.Success]: 4_000,
  [NoticeTone.Info]: 5_000,
  [NoticeTone.Warning]: 6_000,
  [NoticeTone.Error]: 7_000,
  [NoticeTone.Offline]: 0,
}

function show(
  tone: NoticeTone,
  title: string,
  options: NotifyOptions = {}
): string {
  return appToastManager.add({
    id: options.id,
    title,
    description: options.description,
    type: tone,
    timeout: options.timeout ?? defaultTimeouts[tone],
    priority:
      tone === NoticeTone.Error || tone === NoticeTone.Offline ? "high" : "low",
    actionProps: options.action
      ? { children: options.action.label, onClick: options.action.onClick }
      : undefined,
  })
}

/** Flash messages shown in the top-right corner. */
export const notify = {
  success: (title: string, options?: NotifyOptions) =>
    show(NoticeTone.Success, title, options),
  error: (title: string, options?: NotifyOptions) =>
    show(NoticeTone.Error, title, options),
  warning: (title: string, options?: NotifyOptions) =>
    show(NoticeTone.Warning, title, options),
  info: (title: string, options?: NotifyOptions) =>
    show(NoticeTone.Info, title, options),
  offline: (title: string, options?: NotifyOptions) =>
    show(NoticeTone.Offline, title, options),
  dismiss: (id?: string) => appToastManager.close(id),
} as const
