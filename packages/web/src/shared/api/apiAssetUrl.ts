import { clientEnv } from "@trungpq15/lumora-core-web/shared/config/clientEnv"

/**
 * Turns an image path the API returns ("/api/users/{id}/avatar?v=…") into a URL the browser can load: on the API's own
 * origin when the API base is absolute, as is when the web app proxies "/api".
 */
export function apiAssetUrl(path: string | null | undefined): string | null {
  if (!path) return null
  try {
    return new URL(path, new URL(clientEnv.apiBaseUrl).origin).toString()
  } catch {
    return path
  }
}
