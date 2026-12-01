import {
  AgentConnectorApprovalMode,
  AgentConnectorAuthMode,
  type AgentConnector,
  type AgentPluginCatalogEntry,
  type PluginSkill,
  type SaveAgentConnectorRequest,
} from "@trungpq15/lumora-ai-sdk"

/** Phase 18: the connector dialog's form values. */
export type ConnectorForm = Readonly<{
  name: string
  label: string
  serverUrl: string
  description: string
  token: string
  removeToken: boolean
  readOnlyOnly: boolean
  tools: string
  isEnabled: boolean
  approvalMode: AgentConnectorApprovalMode
  // Phase 20: the plugin's details, sign-in and skills.
  publisher: string
  category: string
  iconUrl: string
  authMode: AgentConnectorAuthMode
  // Phase 22: the sign-in app from the server configuration ("" lets Lumora register itself); secrets never reach the browser.
  appName: string
  // Phase 22: the scopes asked for at sign-in (space-separated); empty asks for every scope the server lists.
  scopes: string
  skills: PluginSkill[]
}>

export const emptyConnectorForm: ConnectorForm = {
  // Phase 19: calls that change data can be confirmed, so a new connector offers all its tools in Assisted mode.
  name: "",
  label: "",
  serverUrl: "",
  description: "",
  token: "",
  removeToken: false,
  readOnlyOnly: false,
  tools: "",
  isEnabled: true,
  approvalMode: AgentConnectorApprovalMode.Assisted,
  publisher: "",
  category: "",
  iconUrl: "",
  authMode: AgentConnectorAuthMode.Shared,
  appName: "",
  scopes: "",
  skills: [],
}

/** The form for a stored plugin (secrets stay on the server). */
export function connectorForm(connector: AgentConnector): ConnectorForm {
  return {
    ...emptyConnectorForm,
    name: connector.name,
    label: connector.label,
    serverUrl: connector.serverUrl,
    description: connector.description,
    readOnlyOnly: connector.readOnlyOnly,
    tools: connector.allowedTools.join("\n"),
    isEnabled: connector.isEnabled,
    approvalMode: connector.approvalMode,
    publisher: connector.publisher,
    category: connector.category,
    iconUrl: connector.iconUrl ?? "",
    authMode: connector.authMode,
    appName: connector.oAuthAppName ?? "",
    scopes: connector.oAuthScopes ?? "",
    skills: [...(connector.skills ?? [])],
  }
}

/** A new plugin prefilled from a catalog entry; the label is free of the workspace's labels. */
export function catalogForm(
  entry: AgentPluginCatalogEntry,
  takenLabels: readonly string[]
): ConnectorForm {
  let label = entry.key
  for (let index = 2; takenLabels.includes(label); index++)
    label = `${entry.key}_${index}`
  return {
    ...emptyConnectorForm,
    name: entry.name,
    label,
    serverUrl: entry.serverUrl,
    description: entry.description,
    publisher: entry.publisher,
    category: entry.category,
    authMode: entry.authMode,
    scopes: entry.scopes ?? "",
    appName: entry.appName ?? "",
    iconUrl: entry.iconUrl ?? "",
  }
}

/** A label suggested from the name: lowercase letters, digits and '_', starting with a letter. */
export function suggestConnectorLabel(name: string): string {
  const base = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^[^a-z]+/, "")
    .replace(/_+$/, "")
  return base.slice(0, 40).replace(/_+$/, "")
}

/** The request for a form: a blank token keeps the stored one unless removal was chosen. */
export function connectorRequest(
  form: ConnectorForm,
  editing: boolean
): SaveAgentConnectorRequest {
  const token = form.token.trim()
  return {
    name: form.name.trim(),
    label: form.label.trim(),
    serverUrl: form.serverUrl.trim(),
    description: form.description.trim(),
    token: token ? token : editing ? (form.removeToken ? "" : null) : null,
    readOnlyOnly: form.readOnlyOnly,
    allowedTools: [
      ...new Set(
        form.tools
          .split(/[\s,]+/)
          .map((tool) => tool.trim())
          .filter(Boolean)
      ),
    ],
    isEnabled: form.isEnabled,
    approvalMode: form.approvalMode,
    publisher: form.publisher.trim(),
    category: form.category.trim(),
    iconUrl: form.iconUrl.trim() || null,
    authMode: form.authMode,
    oAuthScopes:
      form.authMode === AgentConnectorAuthMode.Personal
        ? form.scopes.split(/\s+/).filter(Boolean).join(" ") || null
        : null,
    // No app: Lumora registers itself when the service allows it.
    oAuthAppName:
      form.authMode === AgentConnectorAuthMode.Personal
        ? form.appName.trim() || null
        : null,
    // Imported packages keep their licence when the plugin is edited.
    skills: form.skills.length
      ? form.skills.map((skill) => ({
          name: skill.name.trim(),
          description: skill.description.trim(),
          content: skill.content.trim(),
          license: skill.license ?? null,
        }))
      : null,
  }
}
