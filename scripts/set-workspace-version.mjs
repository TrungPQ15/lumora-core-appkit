import { readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const version = process.argv[2]

if (!version || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)) {
  throw new Error("A valid release version is required.")
}

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const manifestPath = resolve(repositoryRoot, "packages/web/package.json")
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"))
manifest.version = version

writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
