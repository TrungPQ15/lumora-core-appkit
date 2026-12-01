import assert from "node:assert/strict"
import { test } from "node:test"
import {
  CHAT_LAUNCHER_SIZE,
  constrainChatLauncher,
} from "../src/features/agentChat/model/floatingChatPosition.ts"

test("launcher is 48px and remains fully inside desktop and mobile viewport boundaries", () => {
  assert.equal(CHAT_LAUNCHER_SIZE, 48)
  for (const viewport of [
    { width: 1280, height: 900 },
    { width: 390, height: 844 },
    { width: 320, height: 400 },
  ]) {
    for (const point of [
      { x: -100, y: -100 },
      { x: 2000, y: 2000 },
    ]) {
      const position = constrainChatLauncher(point, viewport)
      assert.ok(position.x >= 16 && position.y >= 16)
      assert.ok(position.x + CHAT_LAUNCHER_SIZE <= viewport.width - 16)
      assert.ok(position.y + CHAT_LAUNCHER_SIZE <= viewport.height - 16)
    }
  }
})

test("release docks to the closest horizontal edge while retaining vertical position", () => {
  const viewport = { width: 1280, height: 900 }
  assert.deepEqual(constrainChatLauncher({ x: 200, y: 330 }, viewport, true), {
    x: 16,
    y: 330,
  })
  assert.deepEqual(constrainChatLauncher({ x: 900, y: 220 }, viewport, true), {
    x: 1216,
    y: 220,
  })
})

test("resize clamps an old desktop position into a smaller viewport", () => {
  assert.deepEqual(
    constrainChatLauncher(
      { x: 1216, y: 800 },
      { width: 390, height: 600 },
      true
    ),
    { x: 326, y: 536 }
  )
  assert.deepEqual(
    constrainChatLauncher({ x: 20, y: 20 }, { width: 40, height: 40 }, true),
    { x: 0, y: 0 }
  )
})
