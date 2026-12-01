/** Files of any kind together in one message, and the size limit of each file (images too). Matches the API. */
export const MAX_CHAT_ATTACHMENTS = 5
const fileLimit = 10 * 1024 * 1024
// Images are resized to this long edge in their own format; smaller or larger sides are refused.
const maxImageEdge = 2400
const imageQuality = 0.9
const minImageSide = 10
const maxImageSide = 10_000

const excelType =
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
const wordType =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
const powerPointType =
  "application/vnd.openxmlformats-officedocument.presentationml.presentation"
const imageTypes = new Map([
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".png", "image/png"],
  [".webp", "image/webp"],
])
// Every other type comes from the extension: browsers report them inconsistently (Windows labels .csv as
// application/vnd.ms-excel, and .ts as an MPEG video). The API checks the content either way.
const documentTypes = new Map([
  [".pdf", "application/pdf"],
  [".doc", "application/msword"],
  [".docx", wordType],
  [".pptx", powerPointType],
  [".xlsx", excelType],
  [".csv", "text/csv"],
  [".md", "text/markdown"],
  [".txt", "text/plain"],
  [".html", "text/html"],
  [".json", "application/json"],
  [".xml", "application/xml"],
  [".css", "text/css"],
  [".js", "text/javascript"],
  [".ts", "text/x-typescript"],
])

export const chatAttachmentAccept = [
  ...imageTypes.keys(),
  ...documentTypes.keys(),
].join(",")

/** Identifies a file the person picked, so the same file is not attached twice (name, size and type). */
export function chatFileKey(
  file: Readonly<{ name: string; size: number; type: string }>
): string {
  return `${file.name}\u0000${file.size}\u0000${file.type}`
}

function extensionOf(name: string): string {
  const dot = name.lastIndexOf(".")
  return dot < 0 ? "" : name.slice(dot).toLowerCase()
}

/**
 * Checks a picked, dropped or pasted file and prepares it for upload: documents get their type from the extension;
 * images are checked (readable, 10 to 10,000 px a side) and resized to 2400 px in their own format when that makes
 * them smaller. The 10 MB limit applies to the original file.
 */
export async function prepareChatFile(file: File): Promise<File> {
  const extension = extensionOf(file.name)
  const imageType = imageTypes.get(extension)
  const type = imageType ?? documentTypes.get(extension)
  // An image must also be reported as an image of the same kind; a renamed file is refused.
  if (
    !type ||
    file.size === 0 ||
    file.size > fileLimit ||
    (imageType && file.type && file.type !== imageType)
  )
    throw new Error("CHAT_FILE_LIMIT")
  if (!imageType) return new File([file], file.name, { type })

  let image: ImageBitmap
  try {
    image = await createImageBitmap(file)
  } catch {
    throw new Error("CHAT_IMAGE_UNREADABLE")
  }
  try {
    if (
      Math.min(image.width, image.height) < minImageSide ||
      Math.max(image.width, image.height) > maxImageSide
    )
      throw new Error("CHAT_IMAGE_SIZE")
    const original = new File([file], file.name, { type: imageType })
    const resized = await resizeImage(image, imageType).catch(() => null)
    // A failed or larger result keeps the original, which is already within the limit.
    return resized && resized.size < original.size
      ? new File([resized], file.name, { type: imageType })
      : original
  } finally {
    image.close()
  }
}

async function resizeImage(
  image: ImageBitmap,
  type: string
): Promise<Blob | null> {
  const scale = Math.min(1, maxImageEdge / Math.max(image.width, image.height))
  const canvas = document.createElement("canvas")
  canvas.width = Math.max(1, Math.round(image.width * scale))
  canvas.height = Math.max(1, Math.round(image.height * scale))
  const context = canvas.getContext("2d")
  if (!context) return null
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, type, imageQuality)
  )
  // A browser that cannot write this format returns another one (usually PNG); keep the original then.
  return blob && blob.type === type ? blob : null
}

export function uploadChatBlob(
  url: string,
  file: File,
  onProgress: (value: number) => void,
  signal: AbortSignal
): Promise<void> {
  const target = new URL(url)
  if (target.protocol !== "https:")
    return Promise.reject(new Error("CHAT_UPLOAD_URL"))
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest()
    const abort = () => request.abort()
    const cleanup = () => signal.removeEventListener("abort", abort)
    request.open("PUT", url)
    request.setRequestHeader("x-ms-blob-type", "BlockBlob")
    request.setRequestHeader("Content-Type", file.type)
    request.upload.onprogress = (event) => {
      if (event.lengthComputable)
        onProgress(Math.round((event.loaded / event.total) * 100))
    }
    request.onload = () => {
      cleanup()
      if (request.status >= 200 && request.status < 300) resolve()
      else reject(new Error("CHAT_UPLOAD_FAILED"))
    }
    request.onerror = () => {
      cleanup()
      reject(new Error("CHAT_UPLOAD_FAILED"))
    }
    request.onabort = () => {
      cleanup()
      reject(new DOMException("Upload cancelled.", "AbortError"))
    }
    if (signal.aborted) {
      reject(new DOMException("Upload cancelled.", "AbortError"))
      return
    }
    signal.addEventListener("abort", abort, { once: true })
    request.send(file)
  })
}
