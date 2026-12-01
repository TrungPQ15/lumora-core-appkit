export const tenantIdHeaderName = "X-Tenant-Id"

let currentTenantId: string | null = null

export function getCurrentTenantId(): string | null {
  return currentTenantId
}

export function setCurrentTenantId(tenantId: string | null): void {
  currentTenantId = tenantId
}

export function clearCurrentTenantId(): void {
  currentTenantId = null
}
