import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

const inlineModule = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
const react = inlineModule(`
  let slots = [], cursor = 0, layouts = [];
  export const reset = () => { slots = []; cursor = 0; layouts = []; };
  export const begin = () => { cursor = 0; };
  export const commit = () => { const pending = layouts; layouts = []; pending.forEach(effect => effect()); };
  export const useState = initial => {
    const index = cursor++;
    if (!(index in slots)) slots[index] = initial;
    return [slots[index], value => { slots[index] = typeof value === "function" ? value(slots[index]) : value; }];
  };
  export const useRef = initial => {
    const index = cursor++;
    if (!(index in slots)) slots[index] = {current: initial};
    return slots[index];
  };
  export const useEffect = () => {};
  export const useLayoutEffect = (effect, deps) => {
    const index = cursor++;
    if (!slots[index] || deps.some((value, i) => value !== slots[index][i])) layouts.push(effect);
    slots[index] = deps;
  };
`)
const source = await readFile(
  new URL(
    "../src/features/agentChat/hooks/useFloatingChatDrag.ts",
    import.meta.url
  ),
  "utf8"
)
const compiled = ts
  .transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  })
  .outputText.replace(
    /from "([^"]+)"/g,
    (_match, specifier) =>
      `from "${specifier === "react" ? react : new URL("../src/features/agentChat/model/floatingChatPosition.ts", import.meta.url).href}"`
  )
const { useFloatingChatDrag: runDragHook } = await import(
  inlineModule(compiled)
)
const runtime = await import(react)

function fixture(reducedMotion = false) {
  runtime.reset()
  const animations = []
  let closed = 0
  let rect = { x: 1200, y: 700 }
  const element = {
    getBoundingClientRect: () => rect,
    setPointerCapture() {},
    hasPointerCapture: () => false,
  }
  const previousWindow = globalThis.window
  globalThis.window = {
    innerWidth: 1280,
    innerHeight: 900,
    matchMedia: () => ({ matches: reducedMotion }),
  }
  const render = () => {
    runtime.begin()
    const hook = runDragHook(() => closed++)
    hook.launcherRef.current = {
      animate(keyframes, options) {
        const animation = {
          keyframes,
          options,
          playState: "running",
          cancelled: false,
          cancel() {
            this.cancelled = true
            this.playState = "idle"
          },
        }
        animations.push(animation)
        return animation
      },
    }
    runtime.commit()
    return hook
  }
  const event = (x, y) => ({
    isPrimary: true,
    button: 0,
    pointerId: 1,
    clientX: x,
    clientY: y,
    currentTarget: element,
  })
  return {
    render,
    event,
    animations,
    closed: () => closed,
    setRect: (value) => {
      rect = value
    },
    restore: () => {
      globalThis.window = previousWindow
    },
  }
}

test("drag follows immediately, then docks with a 280ms compositor animation and suppresses release click", () => {
  const f = fixture()
  try {
    let hook = f.render()
    hook.handlers.onPointerDown(f.event(1224, 724))
    hook.handlers.onPointerMove(f.event(424, 424))
    hook = f.render()
    assert.deepEqual(hook.position, { x: 400, y: 400 })
    assert.equal(f.animations.length, 0)
    hook.handlers.onPointerUp(f.event(424, 424))
    hook = f.render()
    assert.deepEqual(hook.position, { x: 16, y: 400 })
    assert.equal(f.animations[0].options.duration, 280)
    assert.deepEqual(f.animations[0].keyframes, [
      { transform: "translate(384px, 0px)" },
      { transform: "translate(0, 0)" },
    ])
    let prevented = false
    hook.handlers.onClickCapture({
      detail: 1,
      preventDefault() {
        prevented = true
      },
      stopPropagation() {},
    })
    assert.ok(prevented)
    assert.equal(f.closed(), 1)
    f.setRect({ x: 180, y: 400 })
    hook.handlers.onPointerDown(f.event(204, 424))
    hook = f.render()
    assert.ok(f.animations[0].cancelled)
    assert.deepEqual(
      hook.position,
      { x: 180, y: 400 },
      "interruption starts at the animated visual position"
    )
  } finally {
    f.restore()
  }
})

test("reduced motion docks immediately without animation", () => {
  const f = fixture(true)
  try {
    let hook = f.render()
    hook.handlers.onPointerDown(f.event(1224, 724))
    hook.handlers.onPointerMove(f.event(424, 424))
    hook = f.render()
    hook.handlers.onPointerUp(f.event(424, 424))
    hook = f.render()
    assert.deepEqual(hook.position, { x: 16, y: 400 })
    assert.equal(f.animations.length, 0)
  } finally {
    f.restore()
  }
})
