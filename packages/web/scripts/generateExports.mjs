// Writes the package "exports" map from the compiled output: every module is importable as
// "@trungpq15/lumora-core-web/<path>" and every folder with an index as "@trungpq15/lumora-core-web/<folder>".
// Feature folders (index.ts) are the public API; deeper paths exist for the Core building blocks
// products already use (for example "features/dashboard/widgets").
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const packageRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
)
const dist = path.join(packageRoot, "dist")
const exportsMap = {}

function walk(directory) {
  for (const name of readdirSync(directory).sort()) {
    const full = path.join(directory, name)
    if (statSync(full).isDirectory()) {
      walk(full)
      continue
    }
    if (!name.endsWith(".js")) continue
    const relative = path.relative(dist, full).split(path.sep).join("/")
    const modulePath = relative.slice(0, -".js".length)
    const entry = {
      types: `./dist/${modulePath}.d.ts`,
      import: `./dist/${relative}`,
    }
    exportsMap[`./${modulePath}`] = entry
    if (name === "index.js")
      exportsMap[`./${path.posix.dirname(modulePath)}`] = entry
  }
}

walk(dist)
const manifestPath = path.join(packageRoot, "package.json")
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"))
manifest.exports = Object.fromEntries(
  Object.entries(exportsMap).sort(([left], [right]) =>
    left.localeCompare(right)
  )
)
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
console.log(`exports: ${Object.keys(exportsMap).length} entries`)
