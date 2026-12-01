import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import os from "node:os"
import path from "node:path"
import test from "node:test"
import {
  createDirectoryReexportSource,
  createDirectoryReexports,
  createExportsMap,
} from "../scripts/generateExports.mjs"

test("exports a package root only when its source entrypoint exists", () => {
  const exportsMap = createExportsMap(["index.ts"])

  assert.deepEqual(exportsMap["."], {
    types: "./dist/index.d.ts",
    import: "./dist/index.js",
  })

  assert.deepEqual(
    createExportsMap(["features/agentChat/index.ts"])["."],
    undefined
  )
})

test("maps all file subpaths through one wildcard", () => {
  assert.deepEqual(createExportsMap([]), {
    "./*": {
      types: "./dist/*.d.ts",
      import: "./dist/*.js",
    },
  })
})

test("generates folder entrypoint shims for index modules", () => {
  assert.deepEqual(
    createDirectoryReexports([
      "index.ts",
      "components/controls/index.ts",
      "features/agentChat/index.ts",
    ]),
    [
      {
        directory: "components/controls",
        modulePath: "components/controls/index",
        sourcePath: "components/controls/index.ts",
        targetSpecifier: "./controls/index.js",
      },
      {
        directory: "features/agentChat",
        modulePath: "features/agentChat/index",
        sourcePath: "features/agentChat/index.ts",
        targetSpecifier: "./agentChat/index.js",
      },
    ]
  )
})

test("retains default exports in generated directory entrypoints", () => {
  assert.equal(
    createDirectoryReexportSource(
      'export { default } from "./view.js"\nexport const value = 1',
      "./agentChat/index.js"
    ),
    'export { default } from "./agentChat/index.js"\nexport * from "./agentChat/index.js"\n'
  )
})

test("does not invent a default export for a named default re-export", () => {
  assert.equal(
    createDirectoryReexportSource(
      'export { default as View } from "./view.js"',
      "./agentChat/index.js"
    ),
    'export * from "./agentChat/index.js"\n'
  )
})

test("omits a nonexistent root entrypoint for Core", () => {
  assert.deepEqual(createExportsMap(["features/agentChat/index.ts"]), {
    "./*": {
      types: "./dist/*.d.ts",
      import: "./dist/*.js",
    },
  })
  assert.equal(
    createExportsMap(["features/agentChat/index.ts"])["."],
    undefined
  )
})

test("wildcard package exports resolve folder shims and deep modules", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "core-export-test-"))
  const packageRoot = path.join(tempRoot, "node_modules/@test/core")
  const write = (filePath, content) => {
    mkdirSync(path.dirname(filePath), { recursive: true })
    writeFileSync(filePath, content)
  }

  try {
    write(
      path.join(packageRoot, "package.json"),
      JSON.stringify({
        name: "@test/core",
        type: "module",
        exports: createExportsMap([]),
      })
    )
    write(
      path.join(packageRoot, "dist/features/agentChat/index.js"),
      "export const folderEntry = true\n"
    )
    write(
      path.join(packageRoot, "dist/features/agentChat.js"),
      createDirectoryReexportSource(
        "export const folderEntry = true",
        "./agentChat/index.js"
      )
    )
    write(
      path.join(packageRoot, "dist/features/agentChat/api/chatApi.js"),
      "export const deepEntry = true\n"
    )
    write(
      path.join(tempRoot, "check.mjs"),
      [
        'import { folderEntry } from "@test/core/features/agentChat"',
        'import { deepEntry } from "@test/core/features/agentChat/api/chatApi"',
        "if (!folderEntry || !deepEntry) throw new Error('Export failed')",
      ].join("\n")
    )

    execFileSync(process.execPath, ["check.mjs"], {
      cwd: tempRoot,
      stdio: "pipe",
    })
  } finally {
    rmSync(tempRoot, { recursive: true, force: true })
  }
})
