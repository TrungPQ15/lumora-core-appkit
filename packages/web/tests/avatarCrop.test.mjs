import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

// Avatars (2026-12-10): the person frames the picture before it is saved, and it shows wherever they appear.
const loader = createSourceLoader()
const { targetSize } = await loader.importSource(
  "src/shared/lib/brandingImage.ts"
)
const { clampOffset, cropFromView } = await loader.importSource(
  "src/shared/components/avatarCropDialog.tsx"
)
const read = (path) =>
  readFile(new URL(`../src/${path}`, import.meta.url), "utf8")

test("the chosen square is used and kept inside the picture", () => {
  assert.deepEqual(
    targetSize("avatar", 800, 600, { x: 300, y: 50, size: 200 }).crop,
    { x: 300, y: 50, size: 200 }
  )
  // Too far right and too big: moved back inside, at most the picture's short side.
  assert.deepEqual(
    targetSize("avatar", 800, 600, { x: 700, y: -20, size: 900 }).crop,
    { x: 200, y: 0, size: 600 }
  )
  // Logos are never cropped.
  assert.equal(
    targetSize("logo", 800, 600, { x: 1, y: 1, size: 10 }).crop,
    null
  )
})

test("the frame maps back to the picture's own pixels", () => {
  // 1024 × 512 at zoom 1: the short side fills the 256 px frame (half size).
  assert.deepEqual(
    cropFromView({ width: 1024, height: 512 }, 1, { x: -128, y: 0 }),
    { x: 256, y: 0, size: 512 }
  )
  // Zoom 2 shows half as much of the picture.
  assert.deepEqual(
    cropFromView({ width: 1024, height: 512 }, 2, { x: -256, y: -128 }),
    { x: 256, y: 128, size: 256 }
  )
})

test("the picture can move but never leaves an empty edge in the frame", () => {
  assert.deepEqual(
    clampOffset({ x: 40, y: -999 }, { width: 400, height: 300 }),
    {
      x: 0,
      y: -44,
    }
  )
})

test("an avatar is framed before upload, and the uploaded picture is shown on the dashboard and in groups", async () => {
  const field = await read("shared/components/brandingImageField.tsx")
  assert.match(field, /if \(kind === "avatar"\) setFraming\(file\)/)
  assert.match(field, /prepareBrandingImage\(file, kind, crop\)/)
  const page = await read("features/dashboard/components/dashboardPage.tsx")
  assert.match(page, /avatarUrl=\{session\.avatarUrl\}/)
  const welcome = await read(
    "features/dashboard/components/dashboardWelcome.tsx"
  )
  assert.match(welcome, /<AvatarImage[^>]*src=\{avatar\}/)
  const stack = await read(
    "features/agentWorkspace/components/groupAvatarStack.tsx"
  )
  assert.match(stack, /apiAssetUrl\(session\?\.avatarUrl\)/)
})
