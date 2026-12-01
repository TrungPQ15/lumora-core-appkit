import assert from "node:assert/strict"
import { test } from "node:test"
import {
  catalogForm,
  connectorRequest,
  emptyConnectorForm,
  suggestConnectorLabel,
} from "../src/features/agentManagement/model/agentConnectorForm.ts"
import {
  readMetadataFlag,
  writeMetadataFlag,
} from "../src/features/aiModelDeploymentManagement/model/metadataFlags.ts"
import { cleanSessionSetup } from "../src/features/agentManagement/model/agentSessionSetupForm.ts"

test("connector labels are suggested from the name in the API's format", () => {
  assert.equal(suggestConnectorLabel("Tài liệu sản phẩm"), "tai_lieu_san_pham")
  assert.equal(
    suggestConnectorLabel("2026 Bike-Rental Docs!"),
    "bike_rental_docs"
  )
  assert.equal(suggestConnectorLabel("Đường dẫn"), "duong_dan")
  assert.match(suggestConnectorLabel("x".repeat(80)), /^x{40}$/)
})

test("a connector request keeps or removes the stored token and lists tools once", () => {
  const form = {
    ...emptyConnectorForm,
    name: " Docs ",
    label: "docs",
    serverUrl: " https://learn.example.com/mcp ",
    tools: "search, get_page\nsearch",
  }
  assert.deepEqual(connectorRequest(form, false), {
    name: "Docs",
    label: "docs",
    serverUrl: "https://learn.example.com/mcp",
    description: "",
    token: null,
    readOnlyOnly: false,
    allowedTools: ["search", "get_page"],
    isEnabled: true,
    approvalMode: "Assisted",
    publisher: "",
    category: "",
    iconUrl: null,
    authMode: "Shared",
    skills: null,
    oAuthScopes: null,
    oAuthAppName: null,
  })
  assert.equal(connectorRequest(form, true).token, null)
  assert.equal(connectorRequest({ ...form, removeToken: true }, true).token, "")
  assert.equal(
    connectorRequest({ ...form, token: " secret " }, true).token,
    "secret"
  )
})

test("the thinking switch edits only its metadata key and refuses text that is not a JSON object", () => {
  assert.equal(readMetadataFlag("", "supportsReasoningSummary"), false)
  const on = writeMetadataFlag(
    '{"supportsTemperature":false}',
    "supportsReasoningSummary",
    true
  )
  assert.deepEqual(JSON.parse(on), {
    supportsTemperature: false,
    supportsReasoningSummary: true,
  })
  assert.equal(readMetadataFlag(on, "supportsReasoningSummary"), true)
  assert.equal(
    writeMetadataFlag(
      '{"supportsReasoningSummary":true}',
      "supportsReasoningSummary",
      false
    ),
    ""
  )
  assert.equal(writeMetadataFlag("[1]", "supportsReasoningSummary", true), null)
  assert.equal(
    writeMetadataFlag("{oops", "supportsReasoningSummary", true),
    null
  )
})

test("chosen connectors survive cleaning once each (Phase 18)", () => {
  const id = "0195f3c2-0000-7000-8000-000000000001"
  assert.deepEqual(cleanSessionSetup({ connectors: [id, id] }).connectors, [id])
  assert.equal(cleanSessionSetup({ connectors: [] }).connectors, null)
})

test("a catalog entry prefills a plugin with a free label and each person's sign-in (Phase 20)", () => {
  const entry = {
    key: "canva",
    name: "Canva",
    publisher: "Canva",
    category: "Design",
    serverUrl: "https://mcp.canva.com/mcp",
    description: "Designs.",
    authMode: "Personal",
    needsRegisteredApp: false,
  }
  const form = catalogForm(entry, ["canva", "canva_2"])
  assert.equal(form.label, "canva_3")
  const request = connectorRequest({ ...form, appName: " " }, false)
  assert.equal(request.authMode, "Personal")
  // Phase 22: sign-in secrets are never sent; an empty app lets Lumora register itself.
  assert.equal(request.oAuthAppName, null)
  assert.equal("oAuthClientSecret" in request, false)
  assert.equal(request.publisher, "Canva")
  const shared = connectorRequest(
    { ...form, authMode: "Shared", appName: "ignored" },
    false
  )
  assert.equal(shared.oAuthAppName, null)
  const skills = connectorRequest(
    {
      ...form,
      skills: [
        { name: " brand-voice ", description: " Voice. ", content: " Short. " },
      ],
    },
    false
  ).skills
  assert.deepEqual(skills, [
    {
      name: "brand-voice",
      description: "Voice.",
      content: "Short.",
      license: null,
    },
  ])
  const licensed = connectorRequest(
    {
      ...form,
      skills: [
        {
          name: "pdf-kit",
          description: "PDFs.",
          content: "Steps.",
          license: "MIT",
        },
      ],
    },
    true
  ).skills
  assert.equal(licensed[0].license, "MIT")
})

test("a catalog entry's scopes prefill the plugin and are sent cleaned only for each person's sign-in (Phase 22)", () => {
  const entry = {
    key: "gmail",
    name: "Gmail",
    publisher: "Google",
    category: "Email & calendar",
    serverUrl: "https://gmailmcp.googleapis.com/mcp/v1",
    description: "Mail.",
    authMode: "Personal",
    needsRegisteredApp: true,
    scopes: "https://www.googleapis.com/auth/gmail.readonly",
  }
  const form = catalogForm(
    { ...entry, appName: "google", iconUrl: "https://example.com/gmail.png" },
    []
  )
  assert.equal(form.scopes, "https://www.googleapis.com/auth/gmail.readonly")
  assert.equal(connectorRequest(form, false).oAuthAppName, "google")
  assert.equal(form.iconUrl, "https://example.com/gmail.png")
  assert.equal(
    connectorRequest({ ...form, scopes: "  a \n b  " }, false).oAuthScopes,
    "a b"
  )
  assert.equal(
    connectorRequest({ ...form, scopes: " " }, false).oAuthScopes,
    null
  )
  assert.equal(
    connectorRequest({ ...form, authMode: "Shared" }, false).oAuthScopes,
    null
  )
})
