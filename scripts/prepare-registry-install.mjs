import { readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { withoutLocalPackageResolutions } from "./registry-dependencies.mjs"

if (process.env.GITHUB_ACTIONS !== "true") {
  throw new Error("This script is only for GitHub Actions registry installs.")
}

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const manifestPath = resolve(repositoryRoot, "package.json")
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"))
const registryManifest = withoutLocalPackageResolutions(manifest)

if (registryManifest !== manifest) {
  writeFileSync(manifestPath, `${JSON.stringify(registryManifest, null, 2)}\n`)
}
