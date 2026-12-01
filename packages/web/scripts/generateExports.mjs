import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

export function createExportsMap(indexPaths) {
  const exportsMap = {
    "./*": {
      types: "./dist/*.d.ts",
      import: "./dist/*.js",
    },
  }

  if (
    indexPaths.some(
      (sourcePath) => sourcePath === "index.ts" || sourcePath === "index.tsx"
    )
  ) {
    exportsMap["."] = {
      types: "./dist/index.d.ts",
      import: "./dist/index.js",
    }
  }

  return Object.fromEntries(
    Object.entries(exportsMap).sort(([left], [right]) =>
      left.localeCompare(right)
    )
  )
}

export function createDirectoryReexports(indexPaths) {
  return indexPaths
    .map((sourcePath) => {
      const normalizedPath = sourcePath.split(path.sep).join("/")
      const modulePath = normalizedPath.replace(/\.tsx?$/, "")
      const directory = path.posix.dirname(modulePath)

      if (directory === ".") {
        return undefined
      }

      const aliasPath = `${directory}.js`
      const targetPath = `${modulePath}.js`
      const targetSpecifier = `./${path.posix.relative(
        path.posix.dirname(aliasPath),
        targetPath
      )}`

      return { directory, modulePath, sourcePath, targetSpecifier }
    })
    .filter((entry) => entry !== undefined)
    .sort((left, right) => left.directory.localeCompare(right.directory))
}

export function createDirectoryReexportSource(moduleSource, targetSpecifier) {
  const lines = [`export * from "${targetSpecifier}"`]
  const hasDefaultExport =
    /\bexport\s+default\b/.test(moduleSource) ||
    [...moduleSource.matchAll(/\bexport\s*\{([^}]*)\}/gs)].some(
      ([, specifiers]) =>
        specifiers.split(",").some((specifier) => {
          const item = specifier.trim()
          return item === "default" || item === "default as default"
        })
    )
  if (hasDefaultExport) {
    lines.unshift(`export { default } from "${targetSpecifier}"`)
  }
  return `${lines.join("\n")}\n`
}

function collectIndexPaths(sourceRoot) {
  const indexPaths = []

  function walk(directory) {
    for (const name of readdirSync(directory).sort()) {
      const full = path.join(directory, name)
      if (statSync(full).isDirectory()) {
        walk(full)
        continue
      }

      if (/^index\.tsx?$/.test(name)) {
        indexPaths.push(path.relative(sourceRoot, full))
      }
    }
  }

  walk(sourceRoot)
  return indexPaths
}

function writeGeneratedFile(filePath, content) {
  if (existsSync(filePath) && readFileSync(filePath, "utf8") !== content) {
    throw new Error(`Generated directory export collides with ${filePath}.`)
  }

  writeFileSync(filePath, content)
}

const scriptPath = fileURLToPath(import.meta.url)
if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
  const packageRoot = path.resolve(path.dirname(scriptPath), "..")
  const sourceRoot = path.join(packageRoot, "src")
  const distRoot = path.join(packageRoot, "dist")
  const manifestPath = path.join(packageRoot, "package.json")
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"))
  const indexPaths = collectIndexPaths(sourceRoot)
  const directoryReexports = createDirectoryReexports(indexPaths)
  let generatedDirectoryEntrypoints = 0

  if (existsSync(distRoot)) {
    for (const {
      directory,
      modulePath,
      sourcePath,
      targetSpecifier,
    } of directoryReexports) {
      const moduleSource = readFileSync(
        path.join(sourceRoot, sourcePath),
        "utf8"
      )
      const content = createDirectoryReexportSource(
        moduleSource,
        targetSpecifier
      )
      const targetJavaScript = path.join(distRoot, `${modulePath}.js`)
      const targetTypes = path.join(distRoot, `${modulePath}.d.ts`)

      if (!existsSync(targetJavaScript) || !existsSync(targetTypes)) {
        throw new Error(
          `Build output is missing for directory export ${directory}.`
        )
      }

      writeGeneratedFile(path.join(distRoot, `${directory}.js`), content)
      writeGeneratedFile(path.join(distRoot, `${directory}.d.ts`), content)
      generatedDirectoryEntrypoints += 1
    }
  }

  manifest.exports = createExportsMap(indexPaths)
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(
    `exports: ${Object.keys(manifest.exports).length} patterns; generated ${generatedDirectoryEntrypoints} directory entrypoints`
  )
}
