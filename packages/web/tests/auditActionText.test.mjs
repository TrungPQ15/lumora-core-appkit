import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"
import vi from "../dist/shared/i18n/locales/vi.js"

const inlineModule = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
const source = await readFile(
  new URL(
    "../src/features/auditLogs/model/auditActionText.ts",
    import.meta.url
  ),
  "utf8"
)
const compiled = ts
  .transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  })
  .outputText.replace(
    /from "([^"]+)"/g,
    (_match, specifier) => `from "${import.meta.resolve(specifier)}"`
  )
const { auditActionText, auditSubjectText } = await import(
  inlineModule(compiled)
)
const t = (key) => vi[key] ?? key

test("Core and product audit actions read as Vietnamese phrases", () => {
  assert.equal(
    auditActionText("SupportTicketAssigned", t),
    "Đã giao yêu cầu hỗ trợ"
  )
  assert.equal(
    auditActionText("OntologyPackDataPurged", t),
    "Đã xoá dữ liệu gói ontology"
  )
  assert.equal(
    auditActionText("AgentMemberRoleChanged", t),
    "Đã đổi vai trò thành viên agent"
  )
  assert.equal(
    auditActionText("reading_listening.lessons.reordered", t),
    "Đã sắp xếp lại bài đọc nghe"
  )
  assert.equal(
    auditActionText("integrated_study.question.upserted", t),
    "Đã lưu câu hỏi học tích hợp"
  )
  assert.equal(auditActionText("ManualGrant", t), "Cấp gói thủ công")
})

test("unknown actions stay readable and entity types start with a capital", () => {
  assert.equal(
    auditActionText("SomethingNewHappened", t),
    "Something New Happened"
  )
  assert.equal(auditSubjectText("SupportTicket", t), "Yêu cầu hỗ trợ")
  assert.equal(auditSubjectText("AgentEntity", t), "Agent")
})
