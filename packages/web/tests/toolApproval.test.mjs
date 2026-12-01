import assert from "node:assert/strict"
import { test } from "node:test"
import {
  approvalSubmission,
  formatToolArguments,
  localizeApprovalNote,
} from "../src/features/agentChat/model/toolApproval.ts"

const requests = [
  {
    id: "apr_1",
    serverLabel: "tracker",
    toolName: "create_issue",
    arguments: '{"title":"Flat tyre"}',
  },
  {
    id: "apr_2",
    serverLabel: "docs",
    toolName: "delete_page",
    arguments: null,
  },
]
const labels = { allowed: "Allowed", denied: "Denied" }

test("decisions are sent only when every waiting call has a choice", () => {
  assert.equal(approvalSubmission(requests, { apr_1: "allow" }, labels), null)
  assert.equal(approvalSubmission([], {}, labels), null)
  const submission = approvalSubmission(
    requests,
    { apr_1: "always", apr_2: "deny" },
    labels
  )
  assert.deepEqual(submission.decisions, [
    { requestId: "apr_1", approved: true, remember: true },
    { requestId: "apr_2", approved: false },
  ])
  assert.equal(
    submission.message,
    "Allowed: tracker.create_issue; Denied: docs.delete_page"
  )
})

test("arguments are pretty JSON when they are JSON", () => {
  assert.equal(formatToolArguments('{"a":1}'), '{\n  "a": 1\n}')
  assert.equal(formatToolArguments("not json"), "not json")
  assert.equal(formatToolArguments(null), "")
})

test("the server's English waiting note is shown in the person's language", () => {
  const note = (tools) => `Đang chờ bạn cho phép dùng: ${tools}.`
  assert.equal(
    localizeApprovalNote(
      "Waiting for your approval to use: tracker.create_issue.",
      note
    ),
    "Đang chờ bạn cho phép dùng: tracker.create_issue."
  )
  assert.equal(
    localizeApprovalNote(
      "I will file it.\n\nWaiting for your approval to use: a.b, c.d.",
      note
    ),
    "I will file it.\n\nĐang chờ bạn cho phép dùng: a.b, c.d."
  )
  assert.equal(localizeApprovalNote("Plain answer.", note), "Plain answer.")
})
