/** The API's limit for logos and avatars. */
export const maxBrandingImageBytes = 1024 * 1024
export const brandingImageTypes = [
  "image/png",
  "image/jpeg",
  "image/webp",
] as const

export type BrandingImageKind = "avatar" | "logo"

/** Why an image could not be prepared; the field words each reason. */
export type BrandingImageProblem = "type" | "canvas" | "encode" | "size"

export class BrandingImageError extends Error {
  constructor(readonly problem: BrandingImageProblem) {
    super(problem)
    this.name = "BrandingImageError"
  }
}

/** Avatars become a 256 px square (centre crop); logos keep their shape within 512 px. */
export function targetSize(
  kind: BrandingImageKind,
  width: number,
  height: number
): {
  width: number
  height: number
  crop: { x: number; y: number; size: number } | null
} {
  if (kind === "avatar") {
    const size = Math.min(width, height)
    return {
      width: 256,
      height: 256,
      crop: { x: (width - size) / 2, y: (height - size) / 2, size },
    }
  }
  const scale = Math.min(1, 512 / Math.max(width, height))
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
    crop: null,
  }
}

/**
 * Reads a chosen image and redraws it at its upload size as PNG (keeps transparency for logos). The server still
 * checks the type and size; this only keeps uploads small and avatars square.
 */
export async function prepareBrandingImage(
  file: File,
  kind: BrandingImageKind
): Promise<Blob> {
  if (!(brandingImageTypes as readonly string[]).includes(file.type))
    throw new BrandingImageError("type")
  const bitmap = await createImageBitmap(file)
  try {
    const size = targetSize(kind, bitmap.width, bitmap.height)
    const canvas = document.createElement("canvas")
    canvas.width = size.width
    canvas.height = size.height
    const context = canvas.getContext("2d")
    if (!context) throw new BrandingImageError("canvas")
    if (size.crop)
      context.drawImage(
        bitmap,
        size.crop.x,
        size.crop.y,
        size.crop.size,
        size.crop.size,
        0,
        0,
        size.width,
        size.height
      )
    else context.drawImage(bitmap, 0, 0, size.width, size.height)
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/png")
    )
    if (!blob) throw new BrandingImageError("encode")
    if (blob.size > maxBrandingImageBytes) throw new BrandingImageError("size")
    return blob
  } finally {
    bitmap.close()
  }
}
