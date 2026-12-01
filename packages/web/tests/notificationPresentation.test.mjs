import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import ts from "typescript"

const dataUrl = (code) =>
  `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`
const transpile = async (path) =>
  ts.transpileModule(await readFile(new URL(path, import.meta.url), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  }).outputText
const display = dataUrl(await transpile("../src/shared/lib/displayFormat.ts"))
const contracts = dataUrl(
  (
    await transpile(
      "../src/features/notifications/model/notificationContracts.ts"
    )
  ).replace(/from "zod"/g, `from "${import.meta.resolve("zod")}"`)
)
const presentation = (
  await transpile(
    "../src/features/notifications/components/notificationPresentation.ts"
  )
).replace(
  /from "([^"]+)"/g,
  (_match, specifier) =>
    `from "${
      specifier === "@trungpq15/lumora-core-web/shared/lib/displayFormat"
        ? display
        : specifier ===
            "@trungpq15/lumora-core-web/features/notifications/model/notificationContracts"
          ? contracts
          : import.meta.resolve(specifier)
    }"`
)
const { getNotificationText } = await import(dataUrl(presentation))
const { notificationResponseSchema } = await import(contracts)

const messages = {
  "notifications.approvalRequestedTitle": "Approval requested: {summary}",
  "notifications.approvalRequestedBody":
    "{person} asked to run this in {pack}.",
  "notifications.approvalApprovedTitle": "Approved: {summary}",
  "notifications.approvalApprovedBody":
    "{person} approved your request in {pack}.",
}
const t = (key) => messages[key] ?? key
const base = {
  id: "00000000-0000-4000-8000-000000000001",
  type: "Approval",
  title: "Server title",
  body: "Server body",
  isRead: false,
  createdAt: "2026-11-12T01:00:00Z",
}

test("approval notifications are worded from their values in the user's language", () => {
  const text = getNotificationText(
    {
      ...base,
      data: {
        kind: "approvalRequested",
        summary: "Rename thread: Q3",
        pack: "Activity",
        person: "An",
      },
    },
    t
  )
  assert.deepEqual(text, {
    title: "Approval requested: Rename thread: Q3",
    body: "An asked to run this in Activity.",
  })
  assert.equal(
    getNotificationText(
      {
        ...base,
        data: {
          kind: "approvalApproved",
          summary: "S",
          pack: "P",
          person: "B",
        },
      },
      t
    ).title,
    "Approved: S"
  )
  // Unknown kinds and missing values fall back to the stored text.
  assert.deepEqual(
    getNotificationText({ ...base, data: { kind: "other" } }, t),
    { title: "Server title", body: "Server body" }
  )
  assert.deepEqual(getNotificationText({ ...base, data: null }, t), {
    title: "Server title",
    body: "Server body",
  })
})

test("notification links stay inside the app", () => {
  assert.equal(
    notificationResponseSchema.parse({
      ...base,
      link: "/ontology/packs/x?tab=actions",
    }).link,
    "/ontology/packs/x?tab=actions"
  )
  for (const link of [
    "https://evil.test",
    "//evil.test",
    "/\\evil.test",
    "javascript:alert(1)",
  ])
    assert.throws(
      () => notificationResponseSchema.parse({ ...base, link }),
      link
    )
  assert.equal(notificationResponseSchema.parse(base).link, undefined)
})
