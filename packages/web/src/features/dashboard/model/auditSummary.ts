import type {
  AuditLogPage,
  AuditRecord,
} from "@trungpq15/lumora-core-web/features/auditLogs"

export type AuditOutcomeValue = "Succeeded" | "Failed" | "Denied" | "Pending"

export type AuditSummary = Readonly<{
  total: number
  system: number
  payment: number
  exceptions: number
  recent: readonly AuditRecord[]
}>

/** The API returns newest entries first and its summary already covers every record, not just this page. */
export function summarizeAudit(
  page: AuditLogPage,
  recentLimit = 6
): AuditSummary {
  return {
    total: page.summary.total,
    system: page.summary.system,
    payment: page.summary.payment,
    exceptions: page.summary.exceptions,
    recent: page.items.slice(0, recentLimit),
  }
}

/** System entries report their outcome; payment entries report the status they moved to. */
export function auditOutcomeOf(record: AuditRecord): AuditOutcomeValue | null {
  return record.source === "system" ? record.outcome : record.toStatus
}
