import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"

const page = await readFile(
  new URL(
    "../src/features/emailTemplates/components/emailTemplatesPage.tsx",
    import.meta.url
  ),
  "utf8"
)

test("the email templates list is paged and every tab starts on page one", () => {
  assert.match(page, /useClientPagination\(rows\)/)
  assert.match(page, /pagination\.pageItems\.map\(/)
  assert.doesNotMatch(page, /\{rows\.map\(/)
  assert.match(
    page,
    /<TablePagination[\s\S]*?totalItems=\{pagination\.totalItems\}/
  )
  // switching tab or typing a search goes back to the first page
  assert.equal(page.match(/pagination\.setPage\(1\)/g)?.length, 2)
})

test("a workspace's own templates list the latest changes first", () => {
  assert.match(
    page,
    /view === "custom"\s*\?\s*\[\.\.\.filtered\]\.sort\(\(a, b\) =>\s*\(b\.lastModifiedAt \?\? ""\)\.localeCompare\(a\.lastModifiedAt \?\? ""\)/
  )
})
