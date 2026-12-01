import assert from "node:assert/strict"
import { test } from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

const loader = createSourceLoader()
const messages = await loader.importSource(
  "src/features/agentWorkspace/model/groupMessages.ts"
)
const mentions = await loader.importSource(
  "src/features/agentWorkspace/model/groupMentions.ts"
)
const form = await loader.importSource(
  "src/features/agentWorkspace/model/groupForm.ts"
)
const selection = await loader.importSource(
  "src/features/agentWorkspace/model/workspaceSelection.ts"
)
const smooth = await loader.importSource(
  "src/features/agentWorkspace/model/smoothText.ts"
)

const message = (sequence, overrides = {}) => ({
  id: `m${sequence}`,
  conversationId: "c1",
  sequence,
  sender: "Agent",
  kind: "Message",
  agentId: "a1",
  agentName: "Planner",
  content: `message ${sequence}`,
  createdAt: `2026-01-01T00:00:${String(sequence).padStart(2, "0")}Z`,
  ...overrides,
})
const run = (status) => ({ id: "r1", status })

test("group messages merge by id, stay in sequence order and keep the array when nothing changed", () => {
  const current = [message(1), message(3)]
  const merged = messages.mergeGroupMessages(current, [message(2), message(3)])
  assert.deepEqual(
    merged.map((item) => item.sequence),
    [1, 2, 3]
  )
  assert.equal(
    messages.mergeGroupMessages(merged, [message(2), message(3)]),
    merged
  )
  assert.equal(messages.mergeGroupMessages(merged, []), merged)
  const edited = messages.mergeGroupMessages(merged, [
    message(2, { content: "updated" }),
  ])
  assert.equal(edited.length, 3)
  assert.equal(edited[1].content, "updated")
  assert.equal(messages.latestGroupSequence(edited), 3)
  assert.equal(messages.latestGroupSequence([]), 0)
})

test("group agent names keep removed members readable and let current members win", () => {
  const names = messages.groupAgentNames(
    new Map([["a1", "Planner (renamed)"]]),
    [
      message(1),
      message(2, { agentId: "gone", agentName: "Former writer" }),
      message(3, { agentId: null, agentName: null }),
    ],
    [
      { id: "gone", name: "Stale list name" },
      { id: "other", name: "Reviewer" },
    ]
  )
  assert.equal(names.get("a1"), "Planner (renamed)")
  assert.equal(names.get("gone"), "Former writer")
  assert.equal(names.get("other"), "Reviewer")
  assert.equal(names.get("missing"), undefined)
  assert.equal(messages.groupAgentNames(new Map(), []).size, 0)
})

test("only queued or running runs poll, and only failed or stopped runs can be retried", () => {
  assert.equal(messages.isGroupRunActive(run("Queued")), true)
  assert.equal(messages.isGroupRunActive(run("Running")), true)
  for (const status of ["WaitingForUser", "Completed", "Stopped", "Failed"])
    assert.equal(messages.isGroupRunActive(run(status)), false)
  assert.equal(messages.isGroupRunActive(null), false)
  assert.equal(messages.canRetryGroupRun(run("Failed")), true)
  assert.equal(messages.canRetryGroupRun(run("Stopped")), true)
  assert.equal(messages.canRetryGroupRun(run("Completed")), false)
  assert.equal(messages.groupPollDelay(0), 1_500)
  assert.equal(messages.groupPollDelay(1), 3_000)
  assert.equal(messages.groupPollDelay(10), messages.groupPollMaxBackoffMs)
})

test("mentions are detected at the caret, inserted as @Name and resolved to one non-coordinator target", () => {
  assert.deepEqual(mentions.findMentionQuery("Hi @Rev", 7), {
    start: 3,
    query: "Rev",
  })
  assert.deepEqual(mentions.findMentionQuery("@", 1), { start: 0, query: "" })
  assert.equal(mentions.findMentionQuery("mail@example", 12), null)
  assert.equal(mentions.findMentionQuery("Hi @Rev done", 12), null)

  const inserted = mentions.insertMention(
    "Hi @Rev please",
    { start: 3, query: "Rev" },
    7,
    "Reviewer"
  )
  assert.deepEqual(inserted, { text: "Hi @Reviewer please", caret: 13 })

  const candidates = [
    { agentId: "pm", name: "Điều phối", isCoordinator: true },
    { agentId: "rev", name: "Code Reviewer", isCoordinator: false },
    { agentId: "dev", name: "Developer", isCoordinator: false },
  ]
  assert.deepEqual(
    mentions
      .filterMentionCandidates(candidates, "dieu")
      .map((item) => item.agentId),
    ["pm"]
  )
  assert.deepEqual(
    mentions
      .filterMentionCandidates(candidates, "rev")
      .map((item) => item.agentId),
    ["rev"]
  )
  assert.deepEqual(mentions.filterMentionCandidates(candidates, "").length, 3)

  assert.equal(
    mentions.resolveMentionTarget("@Code Reviewer check this", candidates),
    "rev"
  )
  assert.equal(
    mentions.resolveMentionTarget("@Code Reviewer and @Developer", candidates),
    undefined
  )
  assert.equal(
    mentions.resolveMentionTarget("@Điều phối plan", candidates),
    undefined
  )
  assert.equal(
    mentions.resolveMentionTarget("mention removed", candidates),
    undefined
  )
  assert.equal(
    mentions.resolveMentionTarget("@Code Reviewers", candidates),
    undefined
  )
})

test("group form picks a coordinator-like default and validates the contract limits", () => {
  const agents = [
    { id: "dev", name: "Developer", description: "Writes code" },
    {
      id: "pm",
      name: "Aria",
      description: "Product manager who plans releases",
    },
    { id: "qa", name: "Tester" },
  ]
  assert.equal(form.pickDefaultCoordinator(agents), "pm")
  assert.equal(
    form.pickDefaultCoordinator([{ id: "x", name: "Trưởng nhóm" }, ...agents]),
    "x"
  )
  assert.equal(form.pickDefaultCoordinator([agents[0], agents[2]]), "dev")
  assert.equal(form.pickDefaultCoordinator([]), "")

  let values = form.toggleGroupMember(form.emptyGroupForm, agents, "dev")
  values = form.toggleGroupMember(values, agents, "pm")
  assert.equal(values.coordinatorAgentId, "dev")
  values = form.toggleGroupMember(values, agents, "dev")
  assert.equal(values.coordinatorAgentId, "pm")

  const invalid = form.validateGroupForm({
    ...values,
    name: "  ",
    description: "x".repeat(1_001),
  })
  assert.equal(invalid.name, form.GroupFormError.NameRequired)
  assert.equal(invalid.description, form.GroupFormError.DescriptionTooLong)
  assert.equal(invalid.members, form.GroupFormError.MembersRange)
  assert.equal(form.hasGroupFormErrors(invalid), true)
  assert.equal(
    form.validateGroupForm({ ...values, name: "x".repeat(121) }).name,
    form.GroupFormError.NameTooLong
  )

  const nine = Array.from({ length: 9 }, (_, index) => ({
    agentId: `a${index}`,
  }))
  assert.equal(
    form.validateGroupForm({
      ...values,
      name: "Team",
      members: nine,
      coordinatorAgentId: "a0",
    }).members,
    form.GroupFormError.MembersRange
  )

  const valid = {
    name: "  Launch team ",
    description: " ",
    coordinatorAgentId: "pm",
    members: [{ agentId: "pm" }, { agentId: "qa" }],
  }
  assert.equal(form.hasGroupFormErrors(form.validateGroupForm(valid)), false)
  assert.equal(
    form.validateGroupForm({ ...valid, coordinatorAgentId: "dev" }).coordinator,
    form.GroupFormError.CoordinatorMissing
  )
  // Roles come from each agent's profile, so the request only names the members.
  assert.deepEqual(form.toGroupRequest(valid), {
    name: "Launch team",
    coordinatorAgentId: "pm",
    members: [{ agentId: "pm" }, { agentId: "qa" }],
  })
  const saved = {
    name: "Launch team",
    description: null,
    coordinatorAgentId: "pm",
    members: [
      { agentId: "qa", name: "Tester", sortOrder: 1 },
      { agentId: "pm", name: "Aria", sortOrder: 0 },
    ],
  }
  assert.deepEqual(form.groupToFormValues(saved).members, [
    { agentId: "pm" },
    { agentId: "qa" },
  ])
})

test("the member count includes the user alongside the agents", () => {
  assert.equal(
    form.groupParticipantCount({
      members: [{ agentId: "pm" }, { agentId: "qa" }],
    }),
    3
  )
  assert.equal(form.groupParticipantCount({ members: [] }), 1)
})

test("the workspace route decides the highlighted inbox item and the narrow-screen view", () => {
  assert.deepEqual(selection.resolveWorkspaceView("/chat", null), {
    selection: { kind: "agent", id: null },
    conversationOpen: false,
  })
  assert.deepEqual(selection.resolveWorkspaceView("/chat", "a1"), {
    selection: { kind: "agent", id: "a1" },
    conversationOpen: true,
  })
  assert.equal(
    selection.resolveWorkspaceView("/c/t1", null).conversationOpen,
    true
  )
  assert.deepEqual(selection.resolveWorkspaceView("/g/group%201", null), {
    selection: { kind: "group", id: "group 1" },
    conversationOpen: true,
  })
  assert.equal(
    selection.resolveWorkspaceView("/g/%E0%A4%A", null).selection.kind,
    "agent"
  )
})

test("group avatar stacks always start with the user and collapse extra agents into +N", () => {
  const agents = ["pm", "dev", "qa", "ops", "ux"]
  const names = (split) => [split.visible.join(","), split.hidden.join(",")]
  // Two agents plus the user are three participants: all three circles are drawn.
  assert.deepEqual(names(form.splitGroupAvatars(agents.slice(0, 2), 4)), [
    "pm,dev",
    "",
  ])
  assert.deepEqual(names(form.splitGroupAvatars(agents.slice(0, 3), 4)), [
    "pm,dev,qa",
    "",
  ])
  // Five participants in four circles: user, two agents and "+2".
  assert.deepEqual(names(form.splitGroupAvatars(agents.slice(0, 4), 4)), [
    "pm,dev",
    "qa,ops",
  ])
  assert.deepEqual(names(form.splitGroupAvatars(agents, 5)), [
    "pm,dev,qa",
    "ops,ux",
  ])
  assert.deepEqual(names(form.splitGroupAvatars(agents, 2)), [
    "",
    "pm,dev,qa,ops,ux",
  ])
  assert.equal(form.groupParticipantCount({ members: agents.slice(0, 2) }), 3)
})

test("live replies are revealed a few characters per frame and catch up within the poll window", () => {
  const target = "x".repeat(700)
  const speed = smooth.revealCharsPerSecond(target.length)
  const first = smooth.nextRevealedText("", target, 16, speed)
  assert.ok(
    first.length > 0 && first.length < target.length,
    "a frame shows part of the new text"
  )
  let shown = ""
  let elapsed = 0
  for (; shown.length < target.length; elapsed += 16)
    shown = smooth.nextRevealedText(shown, target, 16, speed)
  assert.ok(
    elapsed <= smooth.revealCatchUpMs + 32,
    `a chunk is shown within the catch-up time (${elapsed} ms)`
  )
  assert.equal(
    smooth.revealCharsPerSecond(3),
    smooth.minRevealCharsPerSecond,
    "short chunks still type visibly"
  )
  assert.equal(
    smooth.nextRevealedText("ab", "abc", 1, 60),
    "abc",
    "at least one character per frame"
  )
  assert.equal(
    smooth.nextRevealedText("Hello", "Other speaker", 16, 60),
    "Other speaker",
    "unrelated text replaces at once"
  )
  assert.equal(smooth.nextRevealedText("abc", "abc", 16, 60), "abc")
  assert.equal(smooth.nextRevealedText("abc", "", 16, 60), "")
})
