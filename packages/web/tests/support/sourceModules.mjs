import { readFile } from "node:fs/promises"
import { statSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"

const projectRoot = fileURLToPath(new URL("../../", import.meta.url))
const sourceRoot = path.join(projectRoot, "src")
const resolutionSuffixes = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"]
/** The package imports itself by name; in tests those imports load the TypeScript sources. */
const selfPrefix = "@trungpq15/lumora-core-web/"

const toDataUrl = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`

function isFile(candidate) {
  try {
    return statSync(candidate).isFile()
  } catch {
    return false
  }
}

function resolveSourceFile(specifier, importer) {
  const base = specifier.startsWith(selfPrefix)
    ? path.join(sourceRoot, specifier.slice(selfPrefix.length))
    : path.resolve(path.dirname(importer), specifier)
  const match = resolutionSuffixes
    .map((suffix) => `${base}${suffix}`)
    .find(isFile)
  if (!match)
    throw new Error(`Cannot resolve "${specifier}" imported from ${importer}`)
  return match
}

/**
 * Loads TypeScript/TSX sources as ESM through data URLs, following the package's own imports and relative imports.
 * `overrides` maps an exact import specifier to a replacement module URL, which is how tests
 * substitute feature hooks, the locale hook or the auth session without running Next.js.
 */
export function createSourceLoader(overrides = {}) {
  const cache = new Map()

  async function resolveSpecifier(specifier, importer) {
    if (Object.hasOwn(overrides, specifier)) return overrides[specifier]
    if (specifier.startsWith(selfPrefix) || specifier.startsWith(".")) {
      return loadFile(resolveSourceFile(specifier, importer))
    }
    return import.meta.resolve(specifier)
  }

  function loadFile(file) {
    if (!cache.has(file)) {
      cache.set(
        file,
        (async () => {
          const source = await readFile(file, "utf8")
          const { outputText } = ts.transpileModule(source, {
            compilerOptions: {
              module: ts.ModuleKind.ESNext,
              target: ts.ScriptTarget.ES2022,
              jsx: ts.JsxEmit.ReactJSX,
              removeComments: true,
            },
            fileName: file,
          })
          const specifiers = [
            ...new Set(
              [...outputText.matchAll(/from "([^"]+)"/g)].map(
                (match) => match[1]
              )
            ),
          ]
          const resolved = new Map(
            await Promise.all(
              specifiers.map(async (specifier) => [
                specifier,
                await resolveSpecifier(specifier, file),
              ])
            )
          )
          return toDataUrl(
            outputText.replace(
              /from "([^"]+)"/g,
              (_match, specifier) => `from "${resolved.get(specifier)}"`
            )
          )
        })()
      )
    }
    return cache.get(file)
  }

  return {
    /** Data URL of a source file (project-relative), for composing test doubles that re-export real modules. */
    moduleUrl(projectRelativePath) {
      return loadFile(path.join(projectRoot, projectRelativePath))
    },
    /** Imports a source file by path relative to the project root, e.g. "src/features/x/y.ts". */
    async importSource(projectRelativePath) {
      return import(await loadFile(path.join(projectRoot, projectRelativePath)))
    },
  }
}

export { toDataUrl as inlineModule }
