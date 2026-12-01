export function withoutLocalPackageResolutions(manifest) {
  const resolutions = manifest.resolutions ?? {}
  const registryResolutions = Object.fromEntries(
    Object.entries(resolutions).filter(
      ([, resolution]) =>
        typeof resolution !== "string" || !resolution.startsWith("file:")
    )
  )

  if (
    Object.keys(registryResolutions).length === Object.keys(resolutions).length
  ) {
    return manifest
  }

  const registryManifest = { ...manifest }

  if (Object.keys(registryResolutions).length === 0) {
    delete registryManifest.resolutions
  } else {
    registryManifest.resolutions = registryResolutions
  }

  return registryManifest
}
