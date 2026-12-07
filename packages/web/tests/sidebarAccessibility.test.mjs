import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"

test("sidebar labels avoid the observed low-contrast treatment and search has an explicit name", async () => {
  const shell = await readFile(
    new URL(
      "../src/features/workspaceShell/components/workspaceShell.tsx",
      import.meta.url
    ),
    "utf8"
  )
  assert.doesNotMatch(shell, /text-sidebar-foreground\/50/)
  // Whitespace-tolerant: the formatter puts each attribute on its own line.
  assert.match(shell, /<Input\s+aria-label=\{t\("common.search"\)\}/)
})
