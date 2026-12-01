import {
  ApiTag,
  ApiTagId,
  baseApi,
} from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { runAiSdkQuery } from "@trungpq15/lumora-core-web/shared/api/aiSdkQuery"
import type {
  ActionLog,
  ActionParameters,
  ActionProposal,
  ActionResult,
  ActionTypes,
  AddOutboundHostRequest,
  AutomationRun,
  AutomationRuns,
  Connector,
  ConnectorSync,
  CreateWebhookRequest,
  CreatedWebhook,
  Integrations,
  OutboundHost,
  SaveConnectorRequest,
  OntologyActionProposalStatus,
  CreateOntologyPackRequest,
  ImportOntologyResponse,
  JsonValue,
  ObjectQueryRequest,
  ObjectQueryResponse,
  ObjectRow,
  OntologyDefinitionBody,
  OntologyDefinitionKind,
  OntologyPack,
  OntologyPackPurgeResult,
  OntologyPackVersion,
  OntologyModelFileKind,
  OntologyModelFiles,
  OntologyPackPerson,
  OntologyPackShares,
  OntologyPackDepartment,
  OntologySourceFile,
  OntologySources,
  OntologyValidation,
  SelectableOntologyPack,
  OntologyDatabases,
  OntologyPackAgent,
  LumoraDefaultStatus,
  LumoraDefaultApply,
  OntologyDatabaseSchema,
  CreatePackFromDatabaseRequest,
  UpdateOntologyPackRequest,
  UpdateOntologyVersionRequest,
} from "@trungpq15/lumora-ai-sdk"

const packsTag = { type: ApiTag.Ontology, id: ApiTagId.List } as const
const packTag = (packId: string) =>
  ({ type: ApiTag.Ontology, id: `PACK-${packId}` }) as const
const versionTag = (versionId: string) =>
  ({ type: ApiTag.Ontology, id: `VERSION-${versionId}` }) as const
const sharesTag = (packId: string) =>
  ({ type: ApiTag.Ontology, id: `SHARES-${packId}` }) as const
const sharedWithMeTag = { type: ApiTag.Ontology, id: "SHARED-WITH-ME" } as const
const modelFilesTag = (packId: string) =>
  ({ type: ApiTag.Ontology, id: `MODEL-FILES-${packId}` }) as const
const sourcesTag = (packId: string) =>
  ({ type: ApiTag.Ontology, id: `SOURCES-${packId}` }) as const
const objectsTag = (packId: string) =>
  ({ type: ApiTag.Ontology, id: `OBJECTS-${packId}` }) as const
const actionsTag = (packId: string) =>
  ({ type: ApiTag.Ontology, id: `ACTIONS-${packId}` }) as const
const proposalsTag = (packId: string) =>
  ({ type: ApiTag.Ontology, id: `PROPOSALS-${packId}` }) as const
const logTag = (packId: string) =>
  ({ type: ApiTag.Ontology, id: `LOG-${packId}` }) as const
const automationsTag = (packId: string) =>
  ({ type: ApiTag.Ontology, id: `AUTOMATIONS-${packId}` }) as const
const syncsTag = (packId: string) =>
  ({ type: ApiTag.Ontology, id: `SYNCS-${packId}` }) as const
const integrationsTag = { type: ApiTag.Ontology, id: "INTEGRATIONS" } as const
// An action changes objects, proposals and the log at once.
const actionResultTags = (packId: string) => [
  objectsTag(packId),
  proposalsTag(packId),
  logTag(packId),
]

type VersionArgs = Readonly<{ packId: string; versionId: string }>
type DefinitionArgs = VersionArgs &
  Readonly<{ kind: OntologyDefinitionKind; apiName: string }>

export const ontologyManagementApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // ── Phase 8: automations, connector syncs, tenant integrations ──
    listOntologyAutomations: build.query<AutomationRuns, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.listAutomations(packId)
        ),
      providesTags: (_result, _error, packId) => [automationsTag(packId)],
    }),
    runOntologyAutomation: build.mutation<
      AutomationRun,
      Readonly<{ packId: string; automation: string }>
    >({
      queryFn: ({ packId, automation }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.runAutomation(packId, automation)
        ),
      invalidatesTags: (_result, _error, { packId }) => [
        automationsTag(packId),
      ],
    }),
    listOntologyConnectorSyncs: build.query<ConnectorSync[], string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.listConnectorSyncs(packId)
        ),
      providesTags: (_result, _error, packId) => [syncsTag(packId)],
    }),
    syncOntologyConnectors: build.mutation<ConnectorSync[], string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.syncConnectors(packId)
        ),
      invalidatesTags: (_result, _error, packId) => [
        syncsTag(packId),
        objectsTag(packId),
      ],
    }),
    getOntologyIntegrations: build.query<Integrations, void>({
      queryFn: (_arg, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.getIntegrations()
        ),
      providesTags: [integrationsTag],
    }),
    addOutboundHost: build.mutation<OutboundHost, AddOutboundHostRequest>({
      queryFn: (body, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.addOutboundHost(body)
        ),
      invalidatesTags: [integrationsTag],
    }),
    removeOutboundHost: build.mutation<void, string>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.removeOutboundHost(id)
        ),
      invalidatesTags: [integrationsTag],
    }),
    createWebhook: build.mutation<CreatedWebhook, CreateWebhookRequest>({
      queryFn: (body, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.createWebhook(body)
        ),
      invalidatesTags: [integrationsTag],
    }),
    rotateWebhookSecret: build.mutation<CreatedWebhook, string>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.rotateWebhookSecret(id)
        ),
    }),
    deleteWebhook: build.mutation<void, string>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.deleteWebhook(id)
        ),
      invalidatesTags: [integrationsTag],
    }),
    saveConnector: build.mutation<
      Connector,
      Readonly<{ id?: string; body: SaveConnectorRequest }>
    >({
      queryFn: ({ id, body }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          id
            ? client.ontologyOperations.updateConnector(id, body)
            : client.ontologyOperations.createConnector(body)
        ),
      invalidatesTags: [integrationsTag],
    }),
    deleteConnector: build.mutation<void, string>({
      queryFn: (id, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontologyOperations.deleteConnector(id)
        ),
      invalidatesTags: [integrationsTag],
    }),
    // Every ontology the caller may view: their own, shared with them, or all with CAN_MANAGE_ONTOLOGY.
    listOntologyPacks: build.query<OntologyPack[], void>({
      queryFn: (_arg, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listPacks()
        ),
      providesTags: [packsTag],
    }),
    getOntologyPack: build.query<OntologyPack, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.getPack(packId)
        ),
      providesTags: (_result, _error, packId) => [packTag(packId)],
    }),
    createOntologyPack: build.mutation<OntologyPack, CreateOntologyPackRequest>(
      {
        queryFn: (body, api, extraOptions, baseQuery) =>
          runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
            client.ontology.createPack(body)
          ),
        invalidatesTags: [packsTag],
      }
    ),
    updateOntologyPack: build.mutation<
      OntologyPack,
      { packId: string; body: UpdateOntologyPackRequest }
    >({
      queryFn: ({ packId, body }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.updatePack(packId, body)
        ),
      invalidatesTags: (_result, _error, { packId }) => [
        packsTag,
        packTag(packId),
      ],
    }),
    archiveOntologyPack: build.mutation<void, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.archivePack(packId)
        ),
      invalidatesTags: (_result, _error, packId) => [packsTag, packTag(packId)],
    }),
    purgeOntologyPackData: build.mutation<OntologyPackPurgeResult, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.purgePackData(packId)
        ),
      invalidatesTags: (_result, _error, packId) => [
        packTag(packId),
        sourcesTag(packId),
        objectsTag(packId),
        actionsTag(packId),
      ],
    }),
    getOntologyVersion: build.query<OntologyPackVersion, VersionArgs>({
      queryFn: ({ packId, versionId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.getVersion(packId, versionId)
        ),
      providesTags: (_result, _error, { versionId }) => [versionTag(versionId)],
    }),
    createOntologyDraft: build.mutation<OntologyPackVersion, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.createDraft(packId)
        ),
      invalidatesTags: (_result, _error, packId) => [packsTag, packTag(packId)],
    }),
    updateOntologyDraft: build.mutation<
      OntologyPackVersion,
      VersionArgs & { body: UpdateOntologyVersionRequest }
    >({
      queryFn: ({ packId, versionId, body }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.updateDraft(packId, versionId, body)
        ),
      invalidatesTags: (_result, _error, { versionId }) => [
        versionTag(versionId),
      ],
    }),
    discardOntologyDraft: build.mutation<void, VersionArgs>({
      queryFn: ({ packId, versionId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.discardDraft(packId, versionId)
        ),
      invalidatesTags: (_result, _error, { packId }) => [
        packsTag,
        packTag(packId),
      ],
    }),
    upsertOntologyDefinition: build.mutation<
      OntologyPackVersion,
      DefinitionArgs & { body: OntologyDefinitionBody }
    >({
      queryFn: (
        { packId, versionId, kind, apiName, body },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.upsertDefinition(
            packId,
            versionId,
            kind,
            apiName,
            body
          )
        ),
      invalidatesTags: (_result, _error, { versionId }) => [
        versionTag(versionId),
      ],
    }),
    deleteOntologyDefinition: build.mutation<
      OntologyPackVersion,
      DefinitionArgs
    >({
      queryFn: (
        { packId, versionId, kind, apiName },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.deleteDefinition(packId, versionId, kind, apiName)
        ),
      invalidatesTags: (_result, _error, { versionId }) => [
        versionTag(versionId),
      ],
    }),
    validateOntologyVersion: build.mutation<OntologyValidation, VersionArgs>({
      queryFn: ({ packId, versionId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.validate(packId, versionId)
        ),
    }),
    publishOntologyVersion: build.mutation<OntologyPackVersion, VersionArgs>({
      queryFn: ({ packId, versionId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.publish(packId, versionId)
        ),
      // Publishing re-indexes the pack's source files with the new version.
      invalidatesTags: (_result, _error, { packId, versionId }) => [
        packsTag,
        packTag(packId),
        versionTag(versionId),
        sourcesTag(packId),
        objectsTag(packId),
        actionsTag(packId),
      ],
    }),
    exportOntologyVersion: build.mutation<JsonValue, VersionArgs>({
      queryFn: ({ packId, versionId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.exportVersion(packId, versionId)
        ),
    }),
    importOntologyPack: build.mutation<
      ImportOntologyResponse,
      { ontology: JsonValue; mapping?: JsonValue | null }
    >({
      queryFn: (body, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.importPack(body)
        ),
      invalidatesTags: [packsTag],
    }),
    // Phase 13: sharing one ontology with people; the spec generated from the files.
    listOntologiesSharedWithMe: build.query<OntologyPack[], void>({
      queryFn: (_arg, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listSharedWithMe()
        ),
      providesTags: [sharedWithMeTag],
    }),
    getOntologyShares: build.query<OntologyPackShares, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.getShares(packId)
        ),
      providesTags: (_result, _error, packId) => [sharesTag(packId)],
    }),
    listOntologyShareCandidates: build.query<
      OntologyPackPerson[],
      { packId: string; search: string }
    >({
      queryFn: ({ packId, search }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listShareCandidates(packId, search)
        ),
      providesTags: (_result, _error, { packId }) => [sharesTag(packId)],
    }),
    setOntologyShare: build.mutation<
      OntologyPackShares,
      { packId: string; userId: string; permissions: string[] }
    >({
      queryFn: (
        { packId, userId, permissions },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.setShare(packId, userId, permissions)
        ),
      // The list's "Shared with" column follows the change.
      invalidatesTags: (_result, _error, { packId }) => [
        sharesTag(packId),
        packsTag,
      ],
    }),
    removeOntologyShare: build.mutation<
      OntologyPackShares,
      { packId: string; userId: string }
    >({
      queryFn: ({ packId, userId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.removeShare(packId, userId)
        ),
      // The list's "Shared with" column follows the change.
      invalidatesTags: (_result, _error, { packId }) => [
        sharesTag(packId),
        packsTag,
      ],
    }),
    // 2026-11-27: sharing with departments (their direct members hold what the department is given).
    listOntologyDepartmentShareCandidates: build.query<
      OntologyPackDepartment[],
      { packId: string; search: string }
    >({
      queryFn: ({ packId, search }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listDepartmentShareCandidates(packId, search)
        ),
      providesTags: (_result, _error, { packId }) => [sharesTag(packId)],
    }),
    setOntologyDepartmentShare: build.mutation<
      OntologyPackShares,
      { packId: string; departmentId: string; permissions: string[] }
    >({
      queryFn: (
        { packId, departmentId, permissions },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.setDepartmentShare(packId, departmentId, permissions)
        ),
      invalidatesTags: (_result, _error, { packId }) => [
        sharesTag(packId),
        packsTag,
      ],
    }),
    removeOntologyDepartmentShare: build.mutation<
      OntologyPackShares,
      { packId: string; departmentId: string }
    >({
      queryFn: ({ packId, departmentId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.removeDepartmentShare(packId, departmentId)
        ),
      invalidatesTags: (_result, _error, { packId }) => [
        sharesTag(packId),
        packsTag,
      ],
    }),
    regenerateOntologySpec: build.mutation<OntologyModelFiles, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.regenerateSpec(packId)
        ),
      invalidatesTags: (result, _error, packId) => [
        modelFilesTag(packId),
        ...(result?.draftVersionId ? [versionTag(result.draftVersionId)] : []),
      ],
    }),
    // Phase 12: the uploaded model (.ttl) and mapping (.r2rml.ttl); an upload rebuilds the draft version.
    getOntologyModelFiles: build.query<OntologyModelFiles, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.getModelFiles(packId)
        ),
      providesTags: (_result, _error, packId) => [modelFilesTag(packId)],
    }),
    uploadOntologyModelFile: build.mutation<
      OntologyModelFiles,
      { packId: string; kind: OntologyModelFileKind; file: File }
    >({
      queryFn: ({ packId, kind, file }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.uploadModelFile(packId, kind, {
            name: file.name,
            contentType: file.type || "text/turtle",
            sizeInBytes: file.size,
            source: file,
          })
        ),
      invalidatesTags: (result, _error, { packId }) => [
        modelFilesTag(packId),
        packTag(packId),
        packsTag,
        ...(result?.draftVersionId ? [versionTag(result.draftVersionId)] : []),
      ],
    }),
    deleteOntologyModelFile: build.mutation<
      OntologyModelFiles,
      { packId: string; kind: OntologyModelFileKind }
    >({
      queryFn: ({ packId, kind }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.deleteModelFile(packId, kind)
        ),
      invalidatesTags: (result, _error, { packId }) => [
        modelFilesTag(packId),
        packTag(packId),
        packsTag,
        ...(result?.draftVersionId ? [versionTag(result.draftVersionId)] : []),
      ],
    }),
    listOntologySources: build.query<OntologySources, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listSources(packId)
        ),
      providesTags: (_result, _error, packId) => [sourcesTag(packId)],
    }),
    uploadOntologySource: build.mutation<
      OntologySourceFile,
      { packId: string; file: File }
    >({
      queryFn: ({ packId, file }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.uploadSource(packId, {
            name: file.name,
            contentType: file.type || "application/octet-stream",
            sizeInBytes: file.size,
            source: file,
          })
        ),
      invalidatesTags: (_result, _error, { packId }) => [
        sourcesTag(packId),
        objectsTag(packId),
      ],
    }),
    reindexOntologySource: build.mutation<
      OntologySourceFile,
      { packId: string; fileId: string }
    >({
      queryFn: ({ packId, fileId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.reindexSource(packId, fileId)
        ),
      invalidatesTags: (_result, _error, { packId }) => [
        sourcesTag(packId),
        objectsTag(packId),
      ],
    }),
    deleteOntologySource: build.mutation<
      void,
      { packId: string; fileId: string }
    >({
      queryFn: ({ packId, fileId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.deleteSource(packId, fileId)
        ),
      invalidatesTags: (_result, _error, { packId }) => [
        sourcesTag(packId),
        objectsTag(packId),
      ],
    }),
    queryOntologyObjects: build.query<
      ObjectQueryResponse,
      { packId: string; request: ObjectQueryRequest }
    >({
      queryFn: ({ packId, request }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.queryObjects(packId, request)
        ),
      providesTags: (_result, _error, { packId }) => [objectsTag(packId)],
    }),
    getOntologyObject: build.query<
      ObjectRow,
      { packId: string; objectType: string; primaryKey: string }
    >({
      queryFn: (
        { packId, objectType, primaryKey },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.getObject(packId, objectType, primaryKey)
        ),
      providesTags: (_result, _error, { packId }) => [objectsTag(packId)],
    }),
    listOntologyActionTypes: build.query<
      ActionTypes,
      { packId: string; objectType?: string }
    >({
      queryFn: ({ packId, objectType }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listActionTypes(packId, objectType)
        ),
      providesTags: (_result, _error, { packId }) => [actionsTag(packId)],
    }),
    applyOntologyAction: build.mutation<
      ActionResult,
      { packId: string; actionType: string; parameters: ActionParameters }
    >({
      queryFn: (
        { packId, actionType, parameters },
        api,
        extraOptions,
        baseQuery
      ) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.applyAction(packId, actionType, parameters)
        ),
      invalidatesTags: (_result, _error, { packId }) =>
        actionResultTags(packId),
    }),
    listOntologyProposals: build.query<
      ActionProposal[],
      { packId: string; status?: OntologyActionProposalStatus }
    >({
      queryFn: ({ packId, status }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listProposals(packId, status)
        ),
      providesTags: (_result, _error, { packId }) => [proposalsTag(packId)],
    }),
    decideOntologyProposal: build.mutation<
      ActionResult | ActionProposal,
      { proposal: ActionProposal; approve: boolean }
    >({
      queryFn: ({ proposal, approve }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(
          baseQuery,
          api,
          extraOptions,
          async (client): Promise<ActionResult | ActionProposal> =>
            approve
              ? await client.ontology.confirmProposal(proposal.id)
              : await client.ontology.rejectProposal(proposal.id)
        ),
      invalidatesTags: (_result, _error, { proposal }) =>
        actionResultTags(proposal.packId),
    }),
    listOntologyActionLog: build.query<
      ActionLog,
      { packId: string; before?: string }
    >({
      queryFn: ({ packId, before }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listActionLog(packId, before)
        ),
      providesTags: (_result, _error, { packId }) => [logTag(packId)],
    }),
    revertOntologyAction: build.mutation<
      ActionResult,
      { packId: string; entryId: string }
    >({
      queryFn: ({ packId, entryId }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.revertAction(packId, entryId)
        ),
      invalidatesTags: (_result, _error, { packId }) =>
        actionResultTags(packId),
    }),
    listSelectableOntologyPacks: build.query<SelectableOntologyPack[], void>({
      queryFn: (_arg, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listSelectablePacks()
        ),
      providesTags: [packsTag],
    }),
    // Phase 24: a Lumora pack compared with its default; applying an update or restoring makes a draft.
    getLumoraDefault: build.query<LumoraDefaultStatus, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.getLumoraDefault(packId)
        ),
      providesTags: (_result, _error, packId) => [packTag(packId)],
    }),
    applyLumoraDefault: build.mutation<LumoraDefaultApply, string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.applyLumoraDefault(packId)
        ),
      invalidatesTags: (result, _error, packId) => [
        packsTag,
        packTag(packId),
        ...(result ? [versionTag(result.versionId)] : []),
      ],
    }),
    restoreLumoraDefault: build.mutation<
      LumoraDefaultApply,
      { packId: string; key?: string | null }
    >({
      queryFn: ({ packId, key }, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.restoreLumoraDefault(packId, key)
        ),
      invalidatesTags: (result, _error, { packId }) => [
        packsTag,
        packTag(packId),
        ...(result ? [versionTag(result.versionId)] : []),
      ],
    }),
    // Phase 23: the agents that read a pack.
    listOntologyPackAgents: build.query<OntologyPackAgent[], string>({
      queryFn: (packId, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listPackAgents(packId)
        ),
      providesTags: (_result, _error, packId) => [packTag(packId)],
    }),
    // Phase 23: databases this organization may read (names only), their schema, and a draft pack from chosen tables.
    listOntologyDatabases: build.query<OntologyDatabases, void>({
      queryFn: (_arg, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.listDatabases()
        ),
    }),
    getOntologyDatabaseSchema: build.query<OntologyDatabaseSchema, string>({
      queryFn: (name, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.getDatabaseSchema(name)
        ),
    }),
    createOntologyPackFromDatabase: build.mutation<
      ImportOntologyResponse,
      CreatePackFromDatabaseRequest
    >({
      queryFn: (body, api, extraOptions, baseQuery) =>
        runAiSdkQuery(baseQuery, api, extraOptions, (client) =>
          client.ontology.createPackFromDatabase(body)
        ),
      invalidatesTags: [packsTag],
    }),
  }),
})

export const {
  useListOntologyAutomationsQuery,
  useRunOntologyAutomationMutation,
  useListOntologyConnectorSyncsQuery,
  useSyncOntologyConnectorsMutation,
  useGetOntologyIntegrationsQuery,
  useAddOutboundHostMutation,
  useRemoveOutboundHostMutation,
  useCreateWebhookMutation,
  useDeleteWebhookMutation,
  useRotateWebhookSecretMutation,
  useSaveConnectorMutation,
  useDeleteConnectorMutation,
  usePurgeOntologyPackDataMutation,
  useApplyOntologyActionMutation,
  useDecideOntologyProposalMutation,
  useListOntologyActionLogQuery,
  useListOntologyActionTypesQuery,
  useListOntologyProposalsQuery,
  useRevertOntologyActionMutation,
  useArchiveOntologyPackMutation,
  useCreateOntologyDraftMutation,
  useCreateOntologyPackMutation,
  useDeleteOntologyDefinitionMutation,
  useDeleteOntologySourceMutation,
  useDiscardOntologyDraftMutation,
  useExportOntologyVersionMutation,
  useGetOntologyObjectQuery,
  useGetOntologyPackQuery,
  useGetOntologyVersionQuery,
  useImportOntologyPackMutation,
  useListOntologyPacksQuery,
  useListOntologySourcesQuery,
  useGetOntologyModelFilesQuery,
  useListOntologiesSharedWithMeQuery,
  useGetOntologySharesQuery,
  useListOntologyShareCandidatesQuery,
  useSetOntologyShareMutation,
  useRemoveOntologyShareMutation,
  useListOntologyDepartmentShareCandidatesQuery,
  useSetOntologyDepartmentShareMutation,
  useRemoveOntologyDepartmentShareMutation,
  useRegenerateOntologySpecMutation,
  useUploadOntologyModelFileMutation,
  useDeleteOntologyModelFileMutation,
  useListSelectableOntologyPacksQuery,
  useListOntologyDatabasesQuery,
  useListOntologyPackAgentsQuery,
  useGetLumoraDefaultQuery,
  useApplyLumoraDefaultMutation,
  useRestoreLumoraDefaultMutation,
  useGetOntologyDatabaseSchemaQuery,
  useCreateOntologyPackFromDatabaseMutation,
  usePublishOntologyVersionMutation,
  useQueryOntologyObjectsQuery,
  useReindexOntologySourceMutation,
  useUpdateOntologyDraftMutation,
  useUpdateOntologyPackMutation,
  useUploadOntologySourceMutation,
  useUpsertOntologyDefinitionMutation,
  useValidateOntologyVersionMutation,
} = ontologyManagementApi
