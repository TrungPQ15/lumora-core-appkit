"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { ZoomIn, ZoomOut } from "lucide-react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
  Slider,
} from "@trungpq15/lumora-core-web/components/controls"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import type { SquareCrop } from "@trungpq15/lumora-core-web/shared/lib/brandingImage"

/** The frame's size on screen, in CSS pixels; the saved picture is redrawn at 256 px. */
const frame = 256
const maxZoom = 4
const keyStep = 12

type Size = Readonly<{ width: number; height: number }>
type Offset = Readonly<{ x: number; y: number }>

/** Keeps the image covering the whole frame: it can move, but never leave an empty edge. */
export function clampOffset(offset: Offset, shown: Size): Offset {
  return {
    x: Math.min(0, Math.max(frame - shown.width, offset.x)),
    y: Math.min(0, Math.max(frame - shown.height, offset.y)),
  }
}

/** The part of the image inside the frame, in the image's own pixels. */
export function cropFromView(
  natural: Size,
  zoom: number,
  offset: Offset
): SquareCrop {
  const scale = (frame / Math.min(natural.width, natural.height)) * zoom
  return {
    x: (0 - offset.x) / scale,
    y: (0 - offset.y) / scale,
    size: frame / scale,
  }
}

function shownSize(natural: Size, zoom: number): Size {
  const scale = (frame / Math.min(natural.width, natural.height)) * zoom
  return { width: natural.width * scale, height: natural.height * scale }
}

/**
 * Choose the part of a picture to use as an avatar (2026-12-10): drag (mouse, touch or pen) or use the arrow keys to
 * move it, and the slider or +/- to zoom. The circle shows what others see.
 */
export function AvatarCropDialog({
  file,
  onCancel,
  onConfirm,
}: Readonly<{
  file: File
  onCancel: () => void
  onConfirm: (crop: SquareCrop) => void
}>) {
  const { t } = useLocale()
  const [url, setUrl] = useState<string | null>(null)
  const [natural, setNatural] = useState<Size | null>(null)
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 })
  const drag = useRef<{ pointer: number; x: number; y: number } | null>(null)

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file)
    // The address only exists while the dialog shows this file; it is released with it.
    const timer = window.setTimeout(() => setUrl(objectUrl), 0)
    return () => {
      window.clearTimeout(timer)
      URL.revokeObjectURL(objectUrl)
    }
  }, [file])

  const shown = natural ? shownSize(natural, zoom) : null

  function changeZoom(next: number) {
    if (!natural) return
    const value = Math.min(maxZoom, Math.max(1, next))
    const before = shownSize(natural, zoom)
    const after = shownSize(natural, value)
    // Zoom around the frame's centre, so the part in the middle stays in the middle.
    const ratio = after.width / before.width
    const centre = frame / 2
    setZoom(value)
    setOffset(
      clampOffset(
        {
          x: centre - (centre - offset.x) * ratio,
          y: centre - (centre - offset.y) * ratio,
        },
        after
      )
    )
  }

  function move(dx: number, dy: number) {
    if (!shown) return
    setOffset((current) =>
      clampOffset({ x: current.x + dx, y: current.y + dy }, shown)
    )
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [keyStep, 0],
      ArrowRight: [-keyStep, 0],
      ArrowUp: [0, keyStep],
      ArrowDown: [0, -keyStep],
    }
    if (event.key in moves) {
      event.preventDefault()
      const [dx, dy] = moves[event.key]
      move(dx, dy)
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault()
      changeZoom(zoom + 0.2)
    } else if (event.key === "-") {
      event.preventDefault()
      changeZoom(zoom - 0.2)
    }
  }

  return (
    <Dialog onOpenChange={(open) => (open ? undefined : onCancel())} open>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("branding.crop.title")}</DialogTitle>
          <DialogDescription>
            {t("branding.crop.description")}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4">
          <div
            aria-label={t("branding.crop.area")}
            className="relative cursor-grab touch-none overflow-hidden rounded-lg bg-muted outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing"
            onKeyDown={onKeyDown}
            onPointerCancel={() => (drag.current = null)}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId)
              drag.current = {
                pointer: event.pointerId,
                x: event.clientX,
                y: event.clientY,
              }
            }}
            onPointerMove={(event) => {
              const start = drag.current
              if (!start || start.pointer !== event.pointerId) return
              drag.current = {
                pointer: start.pointer,
                x: event.clientX,
                y: event.clientY,
              }
              move(event.clientX - start.x, event.clientY - start.y)
            }}
            onPointerUp={() => (drag.current = null)}
            onWheel={(event) => changeZoom(zoom - event.deltaY / 500)}
            role="group"
            style={{ width: frame, height: frame }}
            tabIndex={0}
          >
            {url ? (
              // eslint-disable-next-line @next/next/no-img-element -- a local file the person chose, not a served image
              <img
                alt=""
                className="pointer-events-none absolute top-0 left-0 max-w-none"
                draggable={false}
                onLoad={(event) => {
                  const image = event.currentTarget
                  const size = {
                    width: image.naturalWidth,
                    height: image.naturalHeight,
                  }
                  const cover = shownSize(size, 1)
                  setNatural(size)
                  setZoom(1)
                  setOffset({
                    x: (frame - cover.width) / 2,
                    y: (frame - cover.height) / 2,
                  })
                }}
                src={url}
                style={
                  shown
                    ? {
                        width: shown.width,
                        height: shown.height,
                        transform: `translate(${offset.x}px, ${offset.y}px)`,
                      }
                    : { opacity: 0 }
                }
              />
            ) : null}
            {/* The round guide: the corners outside it are dimmed. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full shadow-[0_0_0_999px_rgb(0_0_0/0.45)] ring-2 ring-white/80"
            />
          </div>
          <div className="flex w-full max-w-64 items-center gap-3">
            <Button
              aria-label={t("branding.crop.zoomOut")}
              disabled={!natural || zoom <= 1}
              onClick={() => changeZoom(zoom - 0.2)}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <ZoomOut aria-hidden="true" />
            </Button>
            <div className="min-w-0 flex-1">
              <Label className="sr-only" id="avatar-crop-zoom">
                {t("branding.crop.zoom")}
              </Label>
              <Slider
                aria-labelledby="avatar-crop-zoom"
                disabled={!natural}
                max={maxZoom}
                min={1}
                onValueChange={(value) =>
                  changeZoom(Array.isArray(value) ? value[0] : value)
                }
                step={0.01}
                value={zoom}
              />
            </div>
            <Button
              aria-label={t("branding.crop.zoomIn")}
              disabled={!natural || zoom >= maxZoom}
              onClick={() => changeZoom(zoom + 0.2)}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <ZoomIn aria-hidden="true" />
            </Button>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={onCancel} type="button" variant="outline">
            {t("common.cancel")}
          </Button>
          <Button
            disabled={!natural}
            onClick={() =>
              natural && onConfirm(cropFromView(natural, zoom, offset))
            }
            type="button"
          >
            {t("branding.crop.save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
