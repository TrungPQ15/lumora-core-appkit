import {
  ApiTag,
  ApiTagId,
  baseApi,
} from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { runAiSdkQuery } from "@trungpq15/lumora-core-web/shared/api/aiSdkQuery"
import type {
  AddAgentMemberRequest,
  AgentCategory,
  AgentId,
  AgentKnowledgeFileResponse,
  AgentKnowledgeFileUploadResponse,
  AgentListItemResponse,
  AgentListQuery,
  AgentMemberCandidateResponse,
  AgentDepartmentCandidateResponse,
  AgentDepartmentGrantResponse,
  AgentMemberResponse,
  AgentOntologyCheck,
  AgentOntologyScopeRequest,
  AgentPermission,
  AgentProviderBindingResponse,
  AgentProvisionRequest,
  AgentRequest,
  AgentResponse,
  AgentMemberRole,
  AgentSessionInputValues,
  AgentSessionPreviewResponse,
  AgentChatSession,
  AgentSessionTimeline,
  OntologyFunction,
  AgentConnector,
  AgentMemory,
  AgentToolGrant,
  AgentPluginCatalog,
  AgentPluginCatalogAdmin,
  AgentPluginCatalogItem,
  SaveAgentPluginCatalogEntryRequest,
  AgentPersonalPlugins,
  SkillPreview,
  SaveAgentConnectorRequest,
} from "@trungpq15/lumora-ai-sdk"

const membersTag = (agentId: AgentId) =>
  ({ type: ApiTag.Agents, id: `MEMBERS-${agentId}` }) as const

export const agentManagementApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listAgents: build.query<AgentListItemResponse[], AgentListQuery>({
      queryFn: (query, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.list(query)
        ),
      providesTags: [{ type: ApiTag.Agents, id: ApiTagId.List }],
    }),
    getAgent: build.query<AgentResponse, AgentId>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.getById(id)
        ),
      providesTags: (_result, _error, agentId) => [
        { type: ApiTag.Agents, id: agentId },
      ],
    }),
    // Name conflicts and what does not fit the instructions, for a selection of ontologies not yet saved.
    checkAgentOntologies: build.query<
      AgentOntologyCheck,
      AgentOntologyScopeRequest
    >({
      queryFn: (body, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.checkOntologies(body)
        ),
    }),
    createAgent: build.mutation<AgentResponse, AgentRequest>({
      queryFn: (body, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.create(body)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: ApiTagId.List }],
    }),
    // Phase 16: the inputs and variables a new session of the saved agent would start with; no model call.
    previewAgentSession: build.mutation<
      AgentSessionPreviewResponse,
      { agentId: AgentId; inputs: AgentSessionInputValues }
    >({
      queryFn: ({ agentId, inputs }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.previewSession(agentId, { inputs })
        ),
    }),
    // Phase 16 (P4): sessions started by automations (never personal chats), and one session's timeline.
    listAgentSessions: build.query<AgentChatSession[], AgentId>({
      queryFn: (agentId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.listSessions(agentId)
        ),
    }),
    getAgentSessionTimeline: build.query<
      AgentSessionTimeline,
      { agentId: AgentId; sessionId: string }
    >({
      queryFn: ({ agentId, sessionId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.getSessionTimeline(agentId, sessionId)
        ),
    }),
    updateAgent: build.mutation<
      AgentResponse,
      AgentRequest & { agentId: AgentId }
    >({
      queryFn: ({ agentId, ...body }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.update(agentId, body)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.Agents, id: ApiTagId.List },
        { type: ApiTag.Agents, id: agentId },
      ],
    }),
    // The function tools the current tenant offers its agents (platform admins narrow the catalog per tenant).
    listOntologyFunctions: build.query<OntologyFunction[], void>({
      queryFn: (_input, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listFunctions()
        ),
      providesTags: [{ type: ApiTag.Agents, id: "FUNCTIONS" }],
    }),
    listAgentCategories: build.query<AgentCategory[], void>({
      queryFn: (_input, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.listCategories()
        ),
      providesTags: [{ type: ApiTag.Agents, id: "CATEGORIES" }],
    }),
    provisionAgent: build.mutation<
      AgentProviderBindingResponse,
      { agentId: AgentId; body: AgentProvisionRequest }
    >({
      queryFn: ({ agentId, body }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.provision(agentId, body)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.Agents, id: ApiTagId.List },
        { type: ApiTag.Agents, id: agentId },
      ],
    }),
    listAgentKnowledgeFiles: build.query<AgentKnowledgeFileResponse[], AgentId>(
      {
        queryFn: (agentId, api, extraOptions, baseQuery) =>
          runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
            client.knowledgeFiles.list(agentId)
          ),
        providesTags: (_result, _error, agentId) => [
          { type: ApiTag.Agents, id: `KNOWLEDGE-${agentId}` },
        ],
      }
    ),
    uploadAgentKnowledgeFile: build.mutation<
      AgentKnowledgeFileUploadResponse,
      { agentId: AgentId; file: File }
    >({
      queryFn: ({ agentId, file }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.knowledgeFiles.upload(agentId, {
            name: file.name,
            contentType: file.type || "application/octet-stream",
            sizeInBytes: file.size,
            source: file,
          })
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.Agents, id: `KNOWLEDGE-${agentId}` },
      ],
    }),
    deleteAgentKnowledgeFile: build.mutation<
      void,
      { agentId: AgentId; knowledgeFileId: string }
    >({
      queryFn: ({ agentId, knowledgeFileId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.knowledgeFiles.remove(agentId, knowledgeFileId)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.Agents, id: `KNOWLEDGE-${agentId}` },
      ],
    }),
    publishAgent: build.mutation<AgentResponse, AgentId>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.publish(id)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: ApiTagId.List }],
    }),
    archiveAgent: build.mutation<void, AgentId>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.archive(id)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: ApiTagId.List }],
    }),
    restoreAgent: build.mutation<AgentResponse, AgentId>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.restore(id)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: ApiTagId.List }],
    }),
    deleteAgent: build.mutation<void, AgentId>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.delete(id)
        ),
      invalidatesTags: [
        { type: ApiTag.Agents, id: ApiTagId.List },
        ApiTag.ChatSessions,
      ],
    }),
    listAgentMembers: build.query<AgentMemberResponse[], AgentId>({
      queryFn: (agentId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentMembers.list(agentId)
        ),
      providesTags: (_result, _error, agentId) => [membersTag(agentId)],
    }),
    listAgentMemberCandidates: build.query<
      AgentMemberCandidateResponse[],
      { agentId: AgentId; search?: string }
    >({
      queryFn: ({ agentId, search }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentMembers.listCandidates(agentId, search ? { search } : {})
        ),
      providesTags: (_result, _error, { agentId }) => [membersTag(agentId)],
    }),
    addAgentMember: build.mutation<
      AgentMemberResponse,
      AddAgentMemberRequest & { agentId: AgentId }
    >({
      queryFn: ({ agentId, ...body }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentMembers.add(agentId, body)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [membersTag(agentId)],
    }),
    // 2026-11-27: exactly these agent permissions (AGENT_USE, …); `role` stays for earlier callers.
    updateAgentMemberRole: build.mutation<
      AgentMemberResponse,
      {
        agentId: AgentId
        userId: string
        role?: AgentMemberRole
        permissions?: AgentPermission[]
      }
    >({
      queryFn: (
        { agentId, userId, role, permissions },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentMembers.updateRole(agentId, userId, { role, permissions })
        ),
      invalidatesTags: (_result, _error, { agentId }) => [membersTag(agentId)],
    }),
    removeAgentMember: build.mutation<
      void,
      { agentId: AgentId; userId: string }
    >({
      queryFn: ({ agentId, userId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentMembers.remove(agentId, userId)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        membersTag(agentId),
        { type: ApiTag.Agents, id: ApiTagId.List },
      ],
    }),
    // Departments invited to the agent (2026-11-20); they share the members tag so one refresh covers both lists.
    listAgentDepartments: build.query<AgentDepartmentGrantResponse[], AgentId>({
      queryFn: (agentId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentMembers.listDepartments(agentId)
        ),
      providesTags: (_result, _error, agentId) => [membersTag(agentId)],
    }),
    listAgentDepartmentCandidates: build.query<
      AgentDepartmentCandidateResponse[],
      { agentId: AgentId; search?: string }
    >({
      queryFn: ({ agentId, search }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentMembers.listDepartmentCandidates(
            agentId,
            search ? { search } : {}
          )
        ),
      providesTags: (_result, _error, { agentId }) => [membersTag(agentId)],
    }),
    addAgentDepartment: build.mutation<
      AgentDepartmentGrantResponse,
      {
        agentId: AgentId
        departmentId: string
        role?: AgentMemberRole
        permissions?: AgentPermission[]
      }
    >({
      queryFn: (
        { agentId, departmentId, role, permissions },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentMembers.addDepartment(agentId, {
            departmentId,
            role,
            permissions,
          })
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        membersTag(agentId),
        { type: ApiTag.Agents, id: ApiTagId.List },
      ],
    }),
    updateAgentDepartmentRole: build.mutation<
      AgentDepartmentGrantResponse,
      {
        agentId: AgentId
        departmentId: string
        role?: AgentMemberRole
        permissions?: AgentPermission[]
      }
    >({
      queryFn: (
        { agentId, departmentId, role, permissions },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentMembers.updateDepartmentRole(agentId, departmentId, {
            role,
            permissions,
          })
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        membersTag(agentId),
        { type: ApiTag.Agents, id: ApiTagId.List },
      ],
    }),
    removeAgentDepartment: build.mutation<
      void,
      { agentId: AgentId; departmentId: string }
    >({
      queryFn: ({ agentId, departmentId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agentMembers.removeDepartment(agentId, departmentId)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        membersTag(agentId),
        { type: ApiTag.Agents, id: ApiTagId.List },
      ],
    }),
    // Phase 18: MCP connectors of the workspace.
    listAgentConnectors: build.query<AgentConnector[], void>({
      queryFn: (_input, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.listConnectors()
        ),
      providesTags: [{ type: ApiTag.Agents, id: "CONNECTORS" }],
    }),
    createAgentConnector: build.mutation<
      AgentConnector,
      SaveAgentConnectorRequest
    >({
      queryFn: (body, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.createConnector(body)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: "CONNECTORS" }],
    }),
    updateAgentConnector: build.mutation<
      AgentConnector,
      { id: string; body: SaveAgentConnectorRequest }
    >({
      queryFn: ({ id, body }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.updateConnector(id, body)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: "CONNECTORS" }],
    }),
    deleteAgentConnector: build.mutation<void, string>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.deleteConnector(id)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: "CONNECTORS" }],
    }),
    // Phase 21: skill packages from a public GitHub folder or an uploaded archive.
    previewSkills: build.mutation<
      SkillPreview,
      { gitHubUrl: string } | { file: File }
    >({
      queryFn: (source, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.previewSkills(
            "gitHubUrl" in source
              ? source
              : {
                  file: {
                    name: source.file.name,
                    contentType: source.file.type || "application/zip",
                    sizeInBytes: source.file.size,
                    source: source.file,
                  },
                }
          )
        ),
    }),
    importSkills: build.mutation<
      AgentConnector[],
      { source: { gitHubUrl: string } | { file: File }; names: string[] | null }
    >({
      queryFn: ({ source, names }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.importSkills(
            "gitHubUrl" in source
              ? source
              : {
                  file: {
                    name: source.file.name,
                    contentType: source.file.type || "application/zip",
                    sizeInBytes: source.file.size,
                    source: source.file,
                  },
                },
            names
          )
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: "CONNECTORS" }],
    }),
    // Phase 20: the plugin catalog and the caller's plugin sign-ins.
    getPluginCatalog: build.query<AgentPluginCatalog, void>({
      queryFn: (_input, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.getPluginCatalog()
        ),
      providesTags: [{ type: ApiTag.Agents, id: "PLUGIN-CATALOG" }],
    }),
    // Phase 22: the platform's plugin catalog (CAN_MANAGE_PLUGIN_CATALOG).
    listPluginCatalogAdmin: build.query<AgentPluginCatalogAdmin, void>({
      queryFn: (_input, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.listPluginCatalogAdmin()
        ),
      providesTags: [{ type: ApiTag.Agents, id: "PLUGIN-CATALOG" }],
    }),
    savePluginCatalogEntry: build.mutation<
      AgentPluginCatalogItem,
      { id: string | null; body: SaveAgentPluginCatalogEntryRequest }
    >({
      queryFn: ({ id, body }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          id
            ? client.agents.updatePluginCatalogEntry(id, body)
            : client.agents.createPluginCatalogEntry(body)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: "PLUGIN-CATALOG" }],
    }),
    deletePluginCatalogEntry: build.mutation<void, string>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.deletePluginCatalogEntry(id)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: "PLUGIN-CATALOG" }],
    }),
    // The caller's own plugins: what the workspace supports, what they added and turned on, and their limit.
    listPersonalPlugins: build.query<AgentPersonalPlugins, void>({
      queryFn: (_input, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.listPersonalPlugins()
        ),
      providesTags: [
        { type: ApiTag.Agents, id: "MY-PLUGINS" },
        { type: ApiTag.Agents, id: "CONNECTORS" },
        { type: ApiTag.Agents, id: "CURRENT-SETTINGS" },
      ],
    }),
    addPersonalPlugin: build.mutation<boolean, string>({
      queryFn: (connectorId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.addPersonalPlugin(connectorId)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: "MY-PLUGINS" }],
    }),
    setPersonalPlugin: build.mutation<
      null,
      { connectorId: string; on: boolean }
    >({
      queryFn: ({ connectorId, on }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, async (client) => {
          await client.agents.setPersonalPlugin(connectorId, on)
          return null
        }),
      invalidatesTags: [{ type: ApiTag.Agents, id: "MY-PLUGINS" }],
    }),
    removePersonalPlugin: build.mutation<null, string>({
      queryFn: (connectorId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, async (client) => {
          await client.agents.removePersonalPlugin(connectorId)
          return null
        }),
      invalidatesTags: [{ type: ApiTag.Agents, id: "MY-PLUGINS" }],
    }),
    connectPlugin: build.mutation<
      string,
      { connectorId: string; returnPath: string }
    >({
      queryFn: ({ connectorId, returnPath }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.connectPlugin(connectorId, returnPath)
        ),
    }),
    disconnectPlugin: build.mutation<void, string>({
      queryFn: (connectorId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.disconnectPlugin(connectorId)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: "MY-PLUGINS" }],
    }),
    // Phase 19: the caller's always-allowed connector tools.
    listAllowedTools: build.query<AgentToolGrant[], void>({
      queryFn: (_input, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.listAllowedTools()
        ),
      providesTags: [{ type: ApiTag.Agents, id: "ALLOWED-TOOLS" }],
    }),
    removeAllowedTool: build.mutation<void, string>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.removeAllowedTool(id)
        ),
      invalidatesTags: [{ type: ApiTag.Agents, id: "ALLOWED-TOOLS" }],
    }),
    // Phase 18: what an agent remembers about the caller.
    listAgentMemories: build.query<AgentMemory[], AgentId>({
      queryFn: (agentId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.listMemories(agentId)
        ),
      providesTags: (_result, _error, agentId) => [
        { type: ApiTag.Agents, id: `MEMORIES-${agentId}` },
      ],
    }),
    forgetAgentMemories: build.mutation<
      void,
      { agentId: AgentId; memoryId?: string }
    >({
      queryFn: ({ agentId, memoryId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.agents.forgetMemories(agentId, memoryId)
        ),
      invalidatesTags: (_result, _error, { agentId }) => [
        { type: ApiTag.Agents, id: `MEMORIES-${agentId}` },
      ],
    }),
  }),
})

export const {
  usePreviewSkillsMutation,
  useImportSkillsMutation,
  useGetPluginCatalogQuery,
  useListPluginCatalogAdminQuery,
  useSavePluginCatalogEntryMutation,
  useDeletePluginCatalogEntryMutation,
  useListPersonalPluginsQuery,
  useAddPersonalPluginMutation,
  useSetPersonalPluginMutation,
  useRemovePersonalPluginMutation,
  useConnectPluginMutation,
  useDisconnectPluginMutation,
  useListAllowedToolsQuery,
  useRemoveAllowedToolMutation,
  useListAgentConnectorsQuery,
  useCreateAgentConnectorMutation,
  useUpdateAgentConnectorMutation,
  useDeleteAgentConnectorMutation,
  useListAgentMemoriesQuery,
  useForgetAgentMemoriesMutation,
  useAddAgentMemberMutation,
  useListAgentDepartmentsQuery,
  useListAgentDepartmentCandidatesQuery,
  useAddAgentDepartmentMutation,
  useUpdateAgentDepartmentRoleMutation,
  useRemoveAgentDepartmentMutation,
  useListAgentMemberCandidatesQuery,
  useListAgentMembersQuery,
  useRemoveAgentMemberMutation,
  useUpdateAgentMemberRoleMutation,
  useRestoreAgentMutation,
  useArchiveAgentMutation,
  useCheckAgentOntologiesQuery,
  useCreateAgentMutation,
  useDeleteAgentMutation,
  useDeleteAgentKnowledgeFileMutation,
  useGetAgentQuery,
  useListAgentsQuery,
  useListAgentSessionsQuery,
  useGetAgentSessionTimelineQuery,
  useListAgentKnowledgeFilesQuery,
  useListOntologyFunctionsQuery,
  useListAgentCategoriesQuery,
  usePreviewAgentSessionMutation,
  useProvisionAgentMutation,
  usePublishAgentMutation,
  useUpdateAgentMutation,
  useUploadAgentKnowledgeFileMutation,
} = agentManagementApi
