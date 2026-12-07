export type AuditOutcome = "Succeeded" | "Failed" | "Denied"
// Known actions; the server may add more (for example ManualGrant for a granted plan), shown as they come.
export type PaymentAuditAction =
  | "Created"
  | "IdempotencyReplay"
  | "IdempotencyConflict"
  | "Succeeded"
  | "Failed"
  | "ManualGrant"
  | (string & {})
export type PaymentStatus = "Pending" | "Succeeded" | "Failed"
export type AuditResult = AuditOutcome | PaymentStatus

type AuditRecordBase = {
  id: string
  createdAt: string
  actorName: string | null
  actorEmail: string | null
  correlationId: string | null
}

export type SystemAuditRecord = AuditRecordBase & {
  source: "system"
  tenantId: string
  userId: string | null
  action: string
  entityType: string
  entityId: string | null
  outcome: AuditOutcome
  ipAddress: string | null
  userAgent: string | null
  metadata: Record<string, unknown> | null
  entityName?: string | null
}

export type PaymentAuditRecord = AuditRecordBase & {
  source: "payment"
  paymentId: string
  userId: string
  idempotencyKey: string | null
  action: PaymentAuditAction
  fromStatus: PaymentStatus | null
  toStatus: PaymentStatus | null
  message: string | null
}

export type AuditRecord = SystemAuditRecord | PaymentAuditRecord
export type AuditSourceFilter = "all" | AuditRecord["source"]
export type AuditOutcomeFilter = "all" | AuditResult

export function getAuditOutcome(record: AuditRecord): AuditResult | null {
  if (record.source === "system") return record.outcome
  return record.toStatus
}
