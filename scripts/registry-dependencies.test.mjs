import assert from "node:assert/strict"
import test from "node:test"
import { withoutLocalPackageResolutions } from "./registry-dependencies.mjs"

test("removes local file resolutions and preserves registry resolutions", () => {
  const manifest = {
    name: "lumora-core-appkit",
    resolutions: {
      "@trungpq15/lumora-ui": "file:../lumora-ui",
      "some-package": "npm:^1.0.0",
    },
  }

  assert.deepEqual(withoutLocalPackageResolutions(manifest), {
    name: "lumora-core-appkit",
    resolutions: { "some-package": "npm:^1.0.0" },
  })
  assert.equal(
    manifest.resolutions["@trungpq15/lumora-ui"],
    "file:../lumora-ui"
  )
})

test("removes an empty resolutions field", () => {
  assert.deepEqual(
    withoutLocalPackageResolutions({
      name: "lumora-core-appkit",
      resolutions: { "some-package": "file:../some-package" },
    }),
    { name: "lumora-core-appkit" }
  )
})

test("keeps registry-only resolutions unchanged", () => {
  const manifest = {
    name: "lumora-core-appkit",
    resolutions: { "@trungpq15/lumora-ui": "1.1.1" },
  }

  assert.equal(withoutLocalPackageResolutions(manifest), manifest)
})
