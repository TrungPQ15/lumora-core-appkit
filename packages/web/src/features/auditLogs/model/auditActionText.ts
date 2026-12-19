import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import type { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { humanizeIdentifier } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardFormat"

type Translate = ReturnType<typeof useLocale>["t"]

const subjects = {
  Tenant: "audit.subject.tenant",
  TenantDomain: "audit.subject.tenantDomain",
  TenantUser: "audit.subject.tenantUser",
  TenantAgentCategories: "audit.subject.tenantAgentCategories",
  TenantAgentFunctions: "audit.subject.tenantAgentFunctions",
  User: "audit.subject.user",
  UserInvitation: "audit.subject.userInvitation",
  Agent: "audit.subject.agent",
  AgentRetentionSettings: "audit.subject.agentRetentionSettings",
  AgentProviderProvisioning: "audit.subject.agentProviderProvisioning",
  AgentKnowledgeFile: "audit.subject.agentKnowledgeFile",
  AgentKnowledgeFileIngestion: "audit.subject.agentKnowledgeFileIngestion",
  AgentFunctionMapping: "audit.subject.agentFunctionMapping",
  AgentMember: "audit.subject.agentMember",
  AgentDepartment: "audit.subject.agentDepartment",
  Department: "audit.subject.department",
  DepartmentMember: "audit.subject.departmentMember",
  IngestionJob: "audit.subject.ingestionJob",
  ChatSession: "audit.subject.chatSession",
  LearningUnit: "audit.subject.learningUnit",
  Course: "audit.subject.course",
  Level: "audit.subject.level",
  Unit: "audit.subject.unit",
  Lesson: "audit.subject.lesson",
  Workbook: "audit.subject.workbook",
  GrammarTopic: "audit.subject.grammarTopic",
  StudyPath: "audit.subject.studyPath",
  StudyLearningSettings: "audit.subject.studyLearningSettings",
  StudyLesson: "audit.subject.studyLesson",
  StudyQuestion: "audit.subject.studyQuestion",
  ReadingListeningLesson: "audit.subject.readingListeningLesson",
  IntegratedStudyLevel: "audit.subject.integratedStudyLevel",
  IntegratedStudyUnit: "audit.subject.integratedStudyUnit",
  IntegratedStudyQuestion: "audit.subject.integratedStudyQuestion",
  Leaderboard: "audit.subject.leaderboard",
  LeaderboardSchedule: "audit.subject.leaderboardSchedule",
  LeaderboardRefresh: "audit.subject.leaderboardRefresh",
  BillingSettings: "audit.subject.billingSettings",
  BillingPromotion: "audit.subject.billingPromotion",
  Subscription: "audit.subject.subscription",
  Payment: "audit.subject.payment",
  HelpArticle: "audit.subject.helpArticle",
  SupportTicket: "audit.subject.supportTicket",
  SupportRouting: "audit.subject.supportRouting",
  Workspace: "audit.subject.workspace",
  WorkspaceMember: "audit.subject.workspaceMember",
  OntologyPack: "audit.subject.ontologyPack",
  OntologyPackVersion: "audit.subject.ontologyPackVersion",
  OntologyVersion: "audit.subject.ontologyVersion",
  OntologyModelFile: "audit.subject.ontologyModelFile",
  OntologyAction: "audit.subject.ontologyAction",
  OntologyActionProposal: "audit.subject.ontologyActionProposal",
  OntologyActionLogEntry: "audit.subject.ontologyActionLogEntry",
  Platform: "audit.subject.platform",
  Role: "audit.subject.role",
  UserRole: "audit.subject.userRole",
  RolePermissions: "audit.subject.rolePermission",
} as const satisfies Record<string, MessageKey>

const verbs = {
  Created: "audit.verb.created",
  Updated: "audit.verb.updated",
  Deleted: "audit.verb.deleted",
  Archived: "audit.verb.archived",
  Published: "audit.verb.published",
  Unpublished: "audit.verb.unpublished",
  Added: "audit.verb.added",
  Removed: "audit.verb.removed",
  RoleChanged: "audit.verb.roleChanged",
  Imported: "audit.verb.imported",
  Uploaded: "audit.verb.uploaded",
  Shared: "audit.verb.shared",
  Applied: "audit.verb.applied",
  Requested: "audit.verb.requested",
  Approved: "audit.verb.approved",
  Rejected: "audit.verb.rejected",
  Reverted: "audit.verb.reverted",
  Reordered: "audit.verb.reordered",
  Granted: "audit.verb.granted",
  Answered: "audit.verb.answered",
  Closed: "audit.verb.closed",
  Assigned: "audit.verb.assigned",
  Succeeded: "audit.verb.succeeded",
  Failed: "audit.verb.failed",
  Started: "audit.verb.started",
  Completed: "audit.verb.completed",
  Resent: "audit.verb.resent",
  Revoked: "audit.verb.revoked",
  DataPurged: "audit.verb.dataPurged",
  LoggedIn: "audit.verb.loggedIn",
  LoggedOut: "audit.verb.loggedOut",
  Registered: "audit.verb.registered",
  Resolved: "audit.verb.resolved",
  AccessDenied: "audit.verb.accessDenied",
  Queued: "audit.verb.queued",
  Upserted: "audit.verb.upserted",
  Moved: "audit.verb.moved",
  Activated: "audit.verb.activated",
  Deactivated: "audit.verb.deactivated",
} as const satisfies Record<string, MessageKey>

const wholes = {
  PlatformSystemEvent: "audit.whole.platformSystemEvent",
  ManualGrant: "audit.whole.manualGrant",
} as const satisfies Record<string, MessageKey>

type Subject = keyof typeof subjects
type Verb = keyof typeof verbs
const verbNames = (Object.keys(verbs) as Verb[]).sort(
  (left, right) => right.length - left.length
)
const pascal = (value: string) =>
  value
    .split(/[_.\s-]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("")
const singular = (value: string) =>
  value.endsWith("s") && !(value in subjects) && value.slice(0, -1) in subjects
    ? value.slice(0, -1)
    : value
const isSubject = (value: string): value is Subject => value in subjects

/** An entity type ("OntologyPack", "AgentEntity") in the reader's language, or the raw name made readable. */
export function auditSubjectText(entityType: string, t: Translate): string {
  const name = singular(entityType.replace(/Entity$/, ""))
  const text = isSubject(name) ? t(subjects[name]) : humanizeIdentifier(name)
  // Subjects are lower case inside phrases ("Đã tạo agent"); on their own they start with a capital.
  return text.charAt(0).toLocaleUpperCase() + text.slice(1)
}

/**
 * An audit action in the reader's language: "SupportTicketAssigned" and "reading_listening.lesson.published" become
 * "Đã giao yêu cầu hỗ trợ" / "Reading & listening lesson published". Unknown actions are shown readable as they are.
 */
export function auditActionText(action: string, t: Translate): string {
  if (action in wholes) return t(wholes[action as keyof typeof wholes])
  // "domain.subject.verb" (product actions) or "SubjectVerb" (Core actions).
  const parts = action.split(".")
  const [rawSubject, rawVerb] =
    parts.length >= 2
      ? [
          singular(pascal(parts.slice(0, -1).join("_"))),
          pascal(parts[parts.length - 1]),
        ]
      : (() => {
          const verb = verbNames.find(
            (candidate) =>
              action.endsWith(candidate) && action.length > candidate.length
          )
          return verb ? [action.slice(0, -verb.length), verb] : [action, ""]
        })()
  const subject = isSubject(rawSubject) ? rawSubject : undefined
  const verb = rawVerb in verbs ? (rawVerb as Verb) : undefined
  if (!subject || !verb) return humanizeIdentifier(action)
  return fillMessage(t("audit.phrase"), {
    subject: t(subjects[subject]),
    verb: t(verbs[verb]),
  })
}

const nameKeys = ["name", "title", "displayName"] as const
const maxNameLength = 60

/**
 * A readable name for the audited object from the entry's metadata ("Repairs North" for a department), or undefined.
 * Long names are cut so the table column stays one line.
 */
export function auditEntityName(
  metadata: Record<string, unknown> | null | undefined
): string | undefined {
  if (!metadata) return undefined
  for (const key of nameKeys) {
    const value = metadata[key]
    if (typeof value === "string" && value.trim()) {
      const name = value.trim()
      return name.length > maxNameLength
        ? `${name.slice(0, maxNameLength - 1)}…`
        : name
    }
  }
  return undefined
}
