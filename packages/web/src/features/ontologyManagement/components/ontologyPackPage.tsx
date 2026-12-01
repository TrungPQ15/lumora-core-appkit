"use client"

import { useState, type ComponentType } from "react"
import Link from "next/link"
import { skipToken } from "@reduxjs/toolkit/query"
import {
  Archive,
  ArrowLeft,
  Bot,
  Boxes,
  Braces,
  GitBranch,
  LayoutDashboard,
  Plug,
  Table2,
  Zap,
  History,
  Link2,
  List,
  Network,
  Pencil,
  Eye,
  MoreVertical,
  Plus,
  RefreshCw,
  Send,
  Settings2,
  Share2,
  ShieldCheck,
  Trash2,
  Type,
  Workflow,
} from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  Button,
  Card,
  CardContent,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  MarkdownEditor,
} from "@trungpq15/lumora-core-web/components/controls"
import { AssistantMarkdown } from "@trungpq15/lumora-core-web/features/agentChat"
import {
  useArchiveOntologyPackMutation,
  useCreateOntologyDraftMutation,
  useDeleteOntologyDefinitionMutation,
  useDiscardOntologyDraftMutation,
  useGetOntologyPackQuery,
  useGetOntologySharesQuery,
  useGetOntologyVersionQuery,
  useListOntologyPackAgentsQuery,
  usePublishOntologyVersionMutation,
  usePurgeOntologyPackDataMutation,
  useUpdateOntologyDraftMutation,
  useUpsertOntologyDefinitionMutation,
  useValidateOntologyVersionMutation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import {
  OntologyDefinitionKind,
  OntologyPackVersionStatus,
  type OntologyDefinitionBody,
  type OntologyPack,
  type OntologyPackVersion,
  type OntologyValidation,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import {
  definitionApiName,
  definitionsOfKind,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyEditing"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import {
  pillTabClass,
  pillTabListClass,
} from "@trungpq15/lumora-core-web/shared/components/pillTabs"
import {
  hasPermission,
  PermissionCode,
} from "@trungpq15/lumora-core-web/features/accessControl"
import { useAuthSession } from "@trungpq15/lumora-core-web/features/auth"
import { notify } from "@trungpq15/lumora-core-web/shared/lib/notify"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"
import { DefinitionEditorDialog, kindLabels } from "./definitionEditorDialog"
import {
  OntologyAutomationsPanel,
  OntologyConnectorSyncs,
} from "./ontologyAutomationsPanel"
import { OntologyActionsPanel } from "./ontologyActionsPanel"
import { OntologyIntegrationsDialog } from "./ontologyIntegrationsDialog"
import { OntologyObjectBrowser } from "./ontologyObjectBrowser"
import { OntologyDataPanel } from "./ontologyDataPanel"
import { EditPackDialog } from "./ontologyDialogs"
import {
  OntologyPoliciesSection,
  OntologyPublicationsSection,
  OntologyVersionsSection,
} from "./ontologyGovernanceSections"
import { OntologyIssueList } from "./ontologyIssueList"
import { OntologyModelCanvas } from "./ontologyModelCanvas"
import {
  LineageSection,
  LinkTypesSection,
  ObjectTypeSheet,
  ObjectTypesSection,
  PropertiesSection,
  ValueTypesSection,
} from "./ontologyModelSections"
import { OntologySettingsSection } from "./ontologySettingsSection"
import { OntologyImportsSection } from "./ontologyImportsSection"
import { LumoraDefaultCard } from "./ontologyLumoraDefaultCard"
import { OntologyShareDialog } from "./ontologyShareDialog"

// Phase 23 (owner feedback, 2026-11-25): one page per ontology with four tabs, one concern each. Overview says what the
// ontology is, where its data comes from, which agents read it and whether a draft waits; Data browses the records;
// Structure is the model; Advanced holds governance and the definitions most people never touch.
type Tab = "overview" | "data" | "structure" | "advanced"
type StructureView =
  "objectTypes" | "properties" | "linkTypes" | "valueTypes" | "model"
type AdvancedView =
  "versions" | "access" | "actions" | "automations" | "sources" | "more"

const tabs: readonly {
  tab: Tab
  label: MessageKey
  icon: ComponentType<{ className?: string }>
}[] = [
  {
    tab: "overview",
    label: "ontology.pack.tab.overview",
    icon: LayoutDashboard,
  },
  { tab: "data", label: "ontology.pack.tab.data", icon: Table2 },
  { tab: "structure", label: "ontology.pack.tab.structure", icon: Network },
  { tab: "advanced", label: "ontology.pack.tab.advanced", icon: Settings2 },
]
const structureViews: readonly {
  view: StructureView
  label: MessageKey
  icon: ComponentType<{ className?: string }>
}[] = [
  { view: "objectTypes", label: "ontology.model.objectTypes", icon: Boxes },
  { view: "properties", label: "ontology.model.properties", icon: List },
  { view: "linkTypes", label: "ontology.model.linkTypes", icon: Link2 },
  { view: "valueTypes", label: "ontology.model.valueTypes", icon: Type },
  { view: "model", label: "ontology.model.model", icon: Network },
]
const advancedViews: readonly {
  view: AdvancedView
  label: MessageKey
  icon: ComponentType<{ className?: string }>
}[] = [
  { view: "versions", label: "ontology.versions.title", icon: History },
  { view: "access", label: "ontology.policies.title", icon: ShieldCheck },
  { view: "actions", label: "ontology.tab.actions", icon: Zap },
  { view: "automations", label: "ontology.tab.automations", icon: GitBranch },
  { view: "sources", label: "ontology.pack.advanced.sources", icon: Workflow },
  { view: "more", label: "ontology.pack.advanced.more", icon: Braces },
]

export type OntologyPackView = Readonly<{
  tab?: string | null
  objectType?: string | null
  objectKey?: string | null
}>

type Confirm =
  | { action: "publish" | "discard"; versionId: string; number: number }
  | "archive"
  | "purge"
  | { kind: OntologyDefinitionKind; apiName: string }
  | null

// Older links (section names, /ontology/objects, agent citations) open the matching tab.
function initialView(tab: string | null | undefined): {
  tab: Tab
  structure: StructureView
  advanced: AdvancedView
} {
  const structure = structureViews.some((item) => item.view === tab)
    ? (tab as StructureView)
    : "objectTypes"
  const advanced: AdvancedView =
    tab === "policies"
      ? "access"
      : tab === "versions" || tab === "publications"
        ? "versions"
        : tab === "actions"
          ? "actions"
          : tab === "automations"
            ? "automations"
            : tab === "lineage" || tab === "settings"
              ? "sources"
              : tab === "more"
                ? "more"
                : "versions"
  const target: Tab =
    tab === "data" || tab === "objects"
      ? "data"
      : structureViews.some((item) => item.view === tab)
        ? "structure"
        : [
              "policies",
              "versions",
              "publications",
              "actions",
              "automations",
              "lineage",
              "settings",
              "advanced",
              "more",
            ].includes(tab ?? "")
          ? "advanced"
          : "overview"
  return { tab: target, structure, advanced }
}

export function OntologyPackPage({
  packId,
  view,
}: Readonly<{ packId: string; view?: OntologyPackView }>) {
  const { t } = useLocale()
  const packQuery = useGetOntologyPackQuery(packId)
  const pack = packQuery.data

  if (packQuery.isLoading)
    return (
      <div
        className="flex items-center gap-2 text-sm text-muted-foreground"
        role="status"
      >
        <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
        {t("ontology.loading")}
      </div>
    )
  if (packQuery.isError || !pack) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(packQuery.error, t("ontology.loadFailed"))}
        </p>
        <Button
          nativeButton={false}
          render={<Link href="/ontology" />}
          size="sm"
          variant="outline"
        >
          {t("ontology.backToOntology")}
        </Button>
      </div>
    )
  }
  return <PackDetail key={pack.id} pack={pack} view={view} />
}

function PackDetail({
  pack,
  view,
}: Readonly<{ pack: OntologyPack; view?: OntologyPackView }>) {
  const { t } = useLocale()
  const draft = pack.versions.find(
    (version) => version.status === OntologyPackVersionStatus.Draft
  )
  const [selectedId, setSelectedId] = useState<string | null>(null)
  // The working model (the draft) is shown unless another version is chosen in Versions.
  const selected =
    pack.versions.find((version) => version.id === selectedId) ??
    draft ??
    [...pack.versions].sort((a, b) => b.number - a.number)[0]
  const versionQuery = useGetOntologyVersionQuery(
    selected ? { packId: pack.id, versionId: selected.id } : skipToken
  )
  const version =
    versionQuery.data?.id === selected?.id ? versionQuery.data : undefined
  const isDraft = selected?.status === OntologyPackVersionStatus.Draft
  const archived = Boolean(pack.archivedAt)
  // Phase 24: a Lumora pack is a default the owner may customize like any pack; it remembers where it came from.
  const system = Boolean(pack.systemKey)
  const editable = pack.access.canEdit && !archived
  const canEditDraft = isDraft && editable
  const start = initialView(view?.tab)
  const [tab, setTab] = useState<Tab>(start.tab)
  const [structureView, setStructureView] = useState<StructureView>(
    start.structure
  )
  const [advancedView, setAdvancedView] = useState<AdvancedView>(start.advanced)
  const session = useAuthSession()
  const canViewIntegrations =
    hasPermission(session, PermissionCode.OntologyView) &&
    hasPermission(session, PermissionCode.SettingsView)
  const canEditIntegrations =
    canViewIntegrations && hasPermission(session, PermissionCode.SettingsUpdate)
  const [integrationsOpen, setIntegrationsOpen] = useState(false)
  const [openType, setOpenType] = useState<string | null>(null)
  const [shareOpen, setShareOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  // Private until shared with someone (the earlier product's Private/Public label).
  const sharesQuery = useGetOntologySharesQuery(pack.id, {
    skip: !pack.access.canShare || archived,
  })
  const shared = (sharesQuery.data?.shares.length ?? 0) > 0
  // Phase 13: archive and purge need ONTO_DELETE (older responses only say canPublish).
  const canDelete = pack.access.canDelete ?? pack.access.canPublish
  const [validation, setValidation] = useState<OntologyValidation | null>(null)
  const [confirm, setConfirm] = useState<Confirm>(null)
  const [editor, setEditor] = useState<{
    kind: OntologyDefinitionKind
    body: OntologyDefinitionBody | null
  } | null>(null)
  const [createDraft, createState] = useCreateOntologyDraftMutation()
  const [discardDraft, discardState] = useDiscardOntologyDraftMutation()
  const [validate, validateState] = useValidateOntologyVersionMutation()
  const [publish, publishState] = usePublishOntologyVersionMutation()
  const [archive, archiveState] = useArchiveOntologyPackMutation()
  const [purgeData, purgeState] = usePurgeOntologyPackDataMutation()
  const [upsert] = useUpsertOntologyDefinitionMutation()
  const [deleteDefinition, deleteState] = useDeleteOntologyDefinitionMutation()
  // Object reads and source indexing always use the latest published version.
  const published = pack.versions
    .filter((item) => item.status === OntologyPackVersionStatus.Published)
    .sort((a, b) => b.number - a.number)[0]
  const busy =
    discardState.isLoading ||
    publishState.isLoading ||
    archiveState.isLoading ||
    deleteState.isLoading ||
    purgeState.isLoading ||
    createState.isLoading ||
    validateState.isLoading
  const definitions = version?.definitions
  const counts: Partial<Record<StructureView, number>> = definitions
    ? {
        objectTypes: definitions.objectTypes.length,
        properties: definitions.objectTypes.reduce(
          (sum, type) =>
            sum +
            type.properties.filter(
              (property) => property.visibility !== "Hidden"
            ).length,
          0
        ),
        linkTypes: definitions.linkTypes.length,
        valueTypes: definitions.valueTypes.length,
      }
    : {}

  async function run(action: () => Promise<unknown>, success?: string) {
    try {
      await action()
      if (success) notify.success(success)
      return true
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, t("ontology.saveFailed")))
      return false
    }
  }

  async function confirmAction() {
    const current = confirm
    if (!current) return
    if (current === "archive") {
      await run(() => archive(pack.id).unwrap(), t("ontology.archived"))
    } else if (current === "purge") {
      try {
        const result = await purgeData(pack.id).unwrap()
        notify.success(
          fillMessage(t("ontology.purged"), {
            files: result.sourceFiles,
            objects: result.objects,
          })
        )
      } catch (error: unknown) {
        notify.error(getApiErrorMessage(error, t("ontology.saveFailed")))
      }
    } else if ("action" in current) {
      if (current.action === "publish") {
        if (
          await run(
            () =>
              publish({
                packId: pack.id,
                versionId: current.versionId,
              }).unwrap(),
            fillMessage(t("ontology.published"), { number: current.number })
          )
        )
          setValidation(null)
        else
          setValidation(
            await validate({ packId: pack.id, versionId: current.versionId })
              .unwrap()
              .catch(() => null)
          )
      } else if (
        await run(() =>
          discardDraft({
            packId: pack.id,
            versionId: current.versionId,
          }).unwrap()
        )
      ) {
        setSelectedId(null)
      }
    } else if (selected) {
      if (
        await run(() =>
          deleteDefinition({
            packId: pack.id,
            versionId: selected.id,
            kind: current.kind,
            apiName: current.apiName,
          }).unwrap()
        )
      )
        setValidation(null)
    }
    setConfirm(null)
  }

  async function saveDefinition(
    body: OntologyDefinitionBody
  ): Promise<string | null> {
    if (!selected || !editor) return null
    const originalName = editor.body
      ? definitionApiName(editor.kind, editor.body)
      : definitionApiName(editor.kind, body)
    try {
      await upsert({
        packId: pack.id,
        versionId: selected.id,
        kind: editor.kind,
        apiName: originalName || "new",
        body,
      }).unwrap()
      setValidation(null)
      return null
    } catch (error: unknown) {
      return getApiErrorMessage(error, t("ontology.saveFailed"))
    }
  }

  const loadingVersion =
    selected && !version ? (
      versionQuery.isError ? (
        <p className="text-sm text-destructive" role="alert">
          {getApiErrorMessage(versionQuery.error, t("ontology.loadFailed"))}
        </p>
      ) : (
        <div
          className="flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
          {t("ontology.loading")}
        </div>
      )
    ) : null
  const visibleTabs = tabs
  const viewingDraft = isDraft
    ? fillMessage(t("ontology.pack.viewingDraft"), {
        number: selected?.number ?? 0,
      })
    : selected
      ? fillMessage(t("ontology.pack.viewingVersion"), {
          number: selected.number,
        })
      : null

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <Button
            aria-label={t("ontology.backToOntology")}
            className="mt-1"
            nativeButton={false}
            render={<Link href="/ontology" />}
            size="icon-sm"
            variant="ghost"
          >
            <ArrowLeft aria-hidden="true" />
          </Button>
          <div className="min-w-0">
            <h1 className="flex flex-wrap items-center gap-2 text-2xl font-semibold text-foreground">
              {pack.displayName}
              {system ? (
                <Badge variant="secondary">{t("ontology.system.badge")}</Badge>
              ) : null}
              {!system &&
              pack.access.canShare &&
              !archived &&
              sharesQuery.isSuccess ? (
                <Badge variant="secondary">
                  {t(
                    shared
                      ? "ontology.visibility.shared"
                      : "ontology.visibility.private"
                  )}
                </Badge>
              ) : null}
              {archived ? (
                <Badge variant="outline">{t("ontology.status.archived")}</Badge>
              ) : null}
            </h1>
            <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
              {pack.description || t("ontology.pack.noDescription")}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {pack.access.canShare ? (
            <Button
              onClick={() => setShareOpen(true)}
              size="sm"
              type="button"
              variant="outline"
            >
              <Share2 aria-hidden="true" />
              {t("ontology.share.button")}
            </Button>
          ) : null}
          {editable ? (
            <Button
              onClick={() => setEditOpen(true)}
              size="sm"
              type="button"
              variant="outline"
            >
              <Pencil aria-hidden="true" />
              {t("ontology.edit")}
            </Button>
          ) : null}
          {canDelete ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    aria-label={t("ontology.moreActions")}
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  />
                }
              >
                <MoreVertical aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 p-1">
                {!archived ? (
                  <DropdownMenuItem
                    className="gap-2 px-2 py-2"
                    onClick={() => setConfirm("archive")}
                  >
                    <Archive aria-hidden="true" className="size-4" />
                    {t("ontology.archivePack")}
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem
                    className="gap-2 px-2 py-2 text-destructive"
                    onClick={() => setConfirm("purge")}
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                    {t("ontology.purgePack")}
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
        </div>
      </div>

      <div
        aria-label={t("ontology.menu")}
        className={pillTabListClass}
        role="tablist"
      >
        {visibleTabs.map((item) => {
          const Icon = item.icon
          return (
            <Button
              aria-selected={tab === item.tab}
              className={`${pillTabClass(tab === item.tab)} h-full rounded-md`}
              key={item.tab}
              onClick={() => setTab(item.tab)}
              role="tab"
              type="button"
              variant="ghost"
            >
              <Icon aria-hidden="true" />
              {t(item.label)}
            </Button>
          )
        })}
      </div>

      {validation ? (
        <Card>
          <CardContent className="py-3">
            <OntologyIssueList validation={validation} />
          </CardContent>
        </Card>
      ) : null}

      {tab === "overview" && system ? (
        <LumoraDefaultCard
          editable={editable}
          onDraft={(versionId) => {
            setSelectedId(versionId)
            setValidation(null)
          }}
          packId={pack.id}
        />
      ) : null}
      {tab === "overview" ? (
        <PackOverview
          busy={busy}
          definitions={definitions}
          draft={draft}
          editable={editable}
          onGo={(next) => setTab(next)}
          onCreateDraft={() =>
            void run(async () =>
              setSelectedId((await createDraft(pack.id).unwrap()).id)
            )
          }
          onDiscard={(versionId, number) =>
            setConfirm({ action: "discard", versionId, number })
          }
          onPublish={(versionId, number) =>
            setConfirm({ action: "publish", versionId, number })
          }
          onValidate={(versionId) =>
            void run(async () =>
              setValidation(
                await validate({ packId: pack.id, versionId }).unwrap()
              )
            )
          }
          pack={pack}
          published={published}
        />
      ) : null}

      {tab === "data" ? (
        <PackData pack={pack} published={published} view={view} />
      ) : null}

      {tab === "structure" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <SubTabs
              active={structureView}
              items={structureViews.map((item) => ({
                ...item,
                count: counts[item.view],
              }))}
              label={t("ontology.pack.tab.structure")}
              onSelect={setStructureView}
            />
            {viewingDraft ? (
              <span className="text-xs text-muted-foreground">
                {viewingDraft}
              </span>
            ) : null}
          </div>
          {!selected ? (
            <p className="text-sm text-muted-foreground">
              {t("ontology.noVersions")}
            </p>
          ) : (
            loadingVersion
          )}
          {definitions && version ? (
            <>
              {structureView === "objectTypes" ? (
                <ObjectTypesSection
                  definitions={definitions}
                  onOpen={setOpenType}
                />
              ) : null}
              {structureView === "properties" ? (
                <PropertiesSection definitions={definitions} />
              ) : null}
              {structureView === "linkTypes" ? (
                <LinkTypesSection definitions={definitions} />
              ) : null}
              {structureView === "valueTypes" ? (
                <ValueTypesSection definitions={definitions} />
              ) : null}
              {structureView === "model" ? (
                <OntologyModelCanvas definitions={definitions} />
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      {tab === "advanced" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <SubTabs
              active={advancedView}
              items={advancedViews}
              label={t("ontology.pack.tab.advanced")}
              onSelect={setAdvancedView}
            />
            {advancedView === "automations" && canViewIntegrations ? (
              <Button
                onClick={() => setIntegrationsOpen(true)}
                size="sm"
                type="button"
                variant="outline"
              >
                <Plug aria-hidden="true" />
                {t("ontology.integrations.title")}
              </Button>
            ) : null}
          </div>
          {advancedView === "versions" ? (
            <>
              <OntologyVersionsSection
                busy={busy}
                onCreateDraft={() =>
                  void run(async () =>
                    setSelectedId((await createDraft(pack.id).unwrap()).id)
                  )
                }
                onDiscard={(versionId) =>
                  setConfirm({
                    action: "discard",
                    versionId,
                    number:
                      pack.versions.find((item) => item.id === versionId)
                        ?.number ?? 0,
                  })
                }
                onPublish={(versionId) =>
                  setConfirm({
                    action: "publish",
                    versionId,
                    number:
                      pack.versions.find((item) => item.id === versionId)
                        ?.number ?? 0,
                  })
                }
                onSelect={(versionId) => {
                  setSelectedId(versionId)
                  setValidation(null)
                }}
                onValidate={(versionId) =>
                  void run(async () =>
                    setValidation(
                      await validate({ packId: pack.id, versionId }).unwrap()
                    )
                  )
                }
                pack={pack}
                selectedId={selected?.id ?? null}
              />
              <OntologyPublicationsSection pack={pack} />
            </>
          ) : null}
          {advancedView === "access" ? (
            definitions && version ? (
              <OntologyPoliciesSection
                definitions={definitions}
                editable={canEditDraft}
                packId={pack.id}
                versionId={version.id}
              />
            ) : (
              loadingVersion
            )
          ) : null}
          {advancedView === "actions" ? (
            <>
              {version ? (
                <AdvancedSection
                  canEditDraft={canEditDraft}
                  hasPublished={Boolean(published)}
                  kinds={[OntologyDefinitionKind.ActionType]}
                  onDelete={(kind, apiName) => setConfirm({ kind, apiName })}
                  onEdit={(kind, body) => setEditor({ kind, body })}
                  pack={pack}
                  version={version}
                />
              ) : (
                loadingVersion
              )}
              {published ? (
                <OntologyActionsPanel packId={pack.id} />
              ) : (
                <p className="text-sm text-muted-foreground">
                  {t("ontology.data.noPublished")}
                </p>
              )}
            </>
          ) : null}
          {advancedView === "automations" ? (
            <>
              {version ? (
                <AdvancedSection
                  canEditDraft={canEditDraft}
                  hasPublished={Boolean(published)}
                  kinds={[OntologyDefinitionKind.Automation]}
                  onDelete={(kind, apiName) => setConfirm({ kind, apiName })}
                  onEdit={(kind, body) => setEditor({ kind, body })}
                  pack={pack}
                  version={version}
                />
              ) : (
                loadingVersion
              )}
              {published ? <OntologyAutomationsPanel packId={pack.id} /> : null}
            </>
          ) : null}
          {advancedView === "sources" ? (
            <>
              {version ? (
                <OntologyImportsSection
                  editable={canEditDraft}
                  pack={pack}
                  version={version}
                />
              ) : null}
              <OntologySettingsSection canEdit={editable} packId={pack.id} />
              {version ? (
                <AdvancedSection
                  canEditDraft={canEditDraft}
                  hasPublished={Boolean(published)}
                  kinds={[]}
                  onDelete={(kind, apiName) => setConfirm({ kind, apiName })}
                  onEdit={(kind, body) => setEditor({ kind, body })}
                  pack={pack}
                  showData
                  version={version}
                />
              ) : null}
              {definitions ? (
                <LineageSection
                  definitions={definitions}
                  onOpenSettings={() => setAdvancedView("sources")}
                />
              ) : null}
            </>
          ) : null}
          {advancedView === "more" ? (
            version ? (
              <AdvancedSection
                canEditDraft={canEditDraft}
                hasPublished={Boolean(published)}
                kinds={[
                  OntologyDefinitionKind.Function,
                  OntologyDefinitionKind.Interface,
                ]}
                onDelete={(kind, apiName) => setConfirm({ kind, apiName })}
                onEdit={(kind, body) => setEditor({ kind, body })}
                pack={pack}
                showSpec
                version={version}
              />
            ) : (
              loadingVersion
            )
          ) : null}
        </div>
      ) : null}

      {canViewIntegrations ? (
        <OntologyIntegrationsDialog
          canEdit={canEditIntegrations}
          onOpenChange={setIntegrationsOpen}
          open={integrationsOpen}
        />
      ) : null}
      {editable ? (
        <EditPackDialog
          key={`${pack.id}-${pack.updatedAt}`}
          onOpenChange={setEditOpen}
          open={editOpen}
          pack={pack}
        />
      ) : null}
      {pack.access.canShare ? (
        <OntologyShareDialog
          onOpenChange={setShareOpen}
          open={shareOpen}
          ownPermissions={pack.access.permissions ?? []}
          packId={pack.id}
        />
      ) : null}
      {definitions ? (
        <ObjectTypeSheet
          apiName={openType}
          definitions={definitions}
          onClose={() => setOpenType(null)}
        />
      ) : null}
      {editor && version ? (
        <DefinitionEditorDialog
          definitions={version.definitions}
          initial={editor.body}
          key={`${editor.kind}-${editor.body ? definitionApiName(editor.kind, editor.body) : "new"}`}
          kind={editor.kind}
          onOpenChange={(open) => {
            if (!open) setEditor(null)
          }}
          onSave={saveDefinition}
          open
          readOnly={!canEditDraft}
        />
      ) : null}

      <AlertDialog
        onOpenChange={(open) => {
          if (!open && !busy) setConfirm(null)
        }}
        open={confirm !== null}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {confirm === "archive"
                ? t("ontology.archiveConfirmTitle")
                : confirm === "purge"
                  ? t("ontology.purgeConfirmTitle")
                  : confirm && "action" in confirm
                    ? confirm.action === "publish"
                      ? fillMessage(t("ontology.publishConfirmTitle"), {
                          number: confirm.number,
                        })
                      : t("ontology.discardConfirmTitle")
                    : confirm
                      ? fillMessage(t("ontology.deleteConfirmTitle"), {
                          name: confirm.apiName,
                        })
                      : null}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {confirm === "archive"
                ? t("ontology.archiveConfirmDescription")
                : confirm === "purge"
                  ? t("ontology.purgeConfirmDescription")
                  : confirm && "action" in confirm
                    ? t(
                        confirm.action === "publish"
                          ? "ontology.publishConfirmDescription"
                          : "ontology.discardConfirmDescription"
                      )
                    : t("ontology.deleteConfirmDescription")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={busy}>
              {t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={busy}
              loading={busy}
              onClick={() => void confirmAction()}
              variant={
                confirm &&
                typeof confirm === "object" &&
                "action" in confirm &&
                confirm.action === "publish"
                  ? "default"
                  : "destructive"
              }
            >
              {confirm === "archive"
                ? t("ontology.archivePack")
                : confirm === "purge"
                  ? t("ontology.purgePack")
                  : confirm && "action" in confirm
                    ? t(
                        confirm.action === "publish"
                          ? "ontology.publish"
                          : "ontology.discardDraft"
                      )
                    : t("ontology.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

/** Definitions authored in Lumora (not in the uploaded model): the chosen kinds, optionally the operational spec or the source files. */
function AdvancedSection({
  pack,
  version,
  kinds,
  canEditDraft,
  hasPublished,
  showSpec = false,
  showData = false,
  onEdit,
  onDelete,
}: Readonly<{
  pack: OntologyPack
  version: OntologyPackVersion
  kinds: readonly OntologyDefinitionKind[]
  canEditDraft: boolean
  hasPublished: boolean
  showSpec?: boolean
  showData?: boolean
  onEdit: (
    kind: OntologyDefinitionKind,
    body: OntologyDefinitionBody | null
  ) => void
  onDelete: (kind: OntologyDefinitionKind, apiName: string) => void
}>) {
  const { t } = useLocale()
  const editable = pack.access.canEdit && !pack.archivedAt
  return (
    <div className="space-y-4">
      {kinds.map((kind) => {
        const items = definitionsOfKind(version.definitions, kind)
        return (
          <section
            className="space-y-2 rounded-lg border border-border bg-card p-4"
            key={kind}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                {t(kindLabels[kind])}
                <Badge variant="secondary">{items.length}</Badge>
              </h2>
              {canEditDraft ? (
                <Button
                  onClick={() => onEdit(kind, null)}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  <Plus aria-hidden="true" />
                  {fillMessage(t("ontology.addKind"), {
                    kind: t(kindLabels[kind]),
                  })}
                </Button>
              ) : null}
            </div>
            {items.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                {t("ontology.emptyKind")}
              </p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("ontology.field.apiName")}</TableHead>
                    <TableHead className="w-24">
                      <span className="sr-only">
                        {t("ontology.column.actions")}
                      </span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((body) => {
                    const name = definitionApiName(kind, body)
                    return (
                      <TableRow key={name}>
                        <TableCell>
                          <code className="font-mono text-xs text-foreground">
                            {name}
                          </code>
                        </TableCell>
                        <TableCell>
                          <div className="flex justify-end gap-1">
                            <Button
                              aria-label={`${t(canEditDraft ? "ontology.edit" : "ontology.view")}: ${name}`}
                              onClick={() => onEdit(kind, body)}
                              size="icon-sm"
                              type="button"
                              variant="ghost"
                            >
                              {canEditDraft ? (
                                <Pencil aria-hidden="true" />
                              ) : (
                                <Eye aria-hidden="true" />
                              )}
                            </Button>
                            {canEditDraft ? (
                              <Button
                                aria-label={`${t("ontology.delete")}: ${name}`}
                                onClick={() => onDelete(kind, name)}
                                size="icon-sm"
                                type="button"
                                variant="ghost"
                              >
                                <Trash2 aria-hidden="true" />
                              </Button>
                            ) : null}
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            )}
          </section>
        )
      })}
      {showSpec ? (
        <section className="rounded-lg border border-border bg-card p-4">
          <SpecEditor
            editable={canEditDraft}
            key={version.id}
            packId={pack.id}
            version={version}
          />
        </section>
      ) : null}
      {showData ? (
        <section className="space-y-6 rounded-lg border border-border bg-card p-4">
          <OntologyDataPanel
            canEdit={editable}
            hasPublished={hasPublished}
            packId={pack.id}
          />
          {hasPublished ? (
            <OntologyConnectorSyncs canEdit={editable} packId={pack.id} />
          ) : null}
        </section>
      ) : null}
    </div>
  )
}

/** A row of small pill buttons for the views inside a tab. */
function SubTabs<T extends string>({
  items,
  active,
  onSelect,
  label,
}: Readonly<{
  items: readonly {
    view: T
    label: MessageKey
    icon: ComponentType<{ className?: string }>
    count?: number
  }[]
  active: T
  onSelect: (view: T) => void
  label: string
}>) {
  const { t } = useLocale()
  return (
    <div aria-label={label} className="flex flex-wrap gap-1.5" role="group">
      {items.map((item) => {
        const Icon = item.icon
        const current = item.view === active
        return (
          <Button
            aria-pressed={current}
            className={current ? "" : "text-foreground/75"}
            key={item.view}
            onClick={() => onSelect(item.view)}
            size="sm"
            type="button"
            variant={current ? "secondary" : "ghost"}
          >
            <Icon aria-hidden="true" className="size-4" />
            {t(item.label)}
            {item.count !== undefined ? (
              <span className="text-xs font-normal tabular-nums text-muted-foreground">
                {item.count}
              </span>
            ) : null}
          </Button>
        )
      })}
    </div>
  )
}

const sourceLabels: Record<string, MessageKey> = {
  Sql: "ontology.pack.source.database",
  File: "ontology.pack.source.file",
  System: "ontology.pack.source.lumora",
  External: "ontology.pack.source.connector",
  Native: "ontology.pack.source.native",
}

/** What the ontology is, where its data comes from, which agents read it, and its release state with the next step. */
function PackOverview({
  pack,
  definitions,
  published,
  draft,
  editable,
  busy,
  onGo,
  onCreateDraft,
  onValidate,
  onPublish,
  onDiscard,
}: Readonly<{
  pack: OntologyPack
  definitions: OntologyPackVersion["definitions"] | undefined
  published: OntologyPack["versions"][number] | undefined
  draft: OntologyPack["versions"][number] | undefined
  editable: boolean
  busy: boolean
  onGo: (tab: Tab) => void
  onCreateDraft: () => void
  onValidate: (versionId: string) => void
  onPublish: (versionId: string, number: number) => void
  onDiscard: (versionId: string, number: number) => void
}>) {
  const { t, locale } = useLocale()
  const agentsQuery = useListOntologyPackAgentsQuery(pack.id)
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium" })
  const types = definitions?.objectTypes ?? []
  const sources = new Map<string, Set<string>>()
  for (const binding of definitions?.datasources ?? []) {
    const names = sources.get(binding.kind) ?? new Set<string>()
    if (binding.kind === "Sql" || binding.kind === "External")
      names.add(binding.source)
    sources.set(binding.kind, names)
  }
  const label = (type: (typeof types)[number]) =>
    type.labels?.[locale] ?? type.displayName

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="gap-3 py-4">
        <CardContent className="space-y-3 px-4">
          <h2 className="text-sm font-semibold text-foreground">
            {t("ontology.pack.overview.status")}
          </h2>
          <p className="text-sm text-foreground">
            {published
              ? fillMessage(t("ontology.pack.overview.published"), {
                  number: published.number,
                  date: published.publishedAt
                    ? date.format(new Date(published.publishedAt))
                    : "",
                })
              : t("ontology.pack.overview.notPublished")}
          </p>
          {draft && editable ? (
            <div className="space-y-2 rounded-md border border-dashed border-border p-3">
              <p className="text-sm text-foreground">
                {fillMessage(t("ontology.pack.overview.draft"), {
                  number: draft.number,
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  disabled={busy}
                  onClick={() => onPublish(draft.id, draft.number)}
                  size="sm"
                  type="button"
                >
                  <Send aria-hidden="true" />
                  {t("ontology.publish")}
                </Button>
                <Button
                  disabled={busy}
                  onClick={() => onValidate(draft.id)}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  {t("ontology.validate")}
                </Button>
                <Button
                  disabled={busy}
                  onClick={() => onDiscard(draft.id, draft.number)}
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  {t("ontology.discardDraft")}
                </Button>
              </div>
            </div>
          ) : null}
          {!draft && editable && published ? (
            <Button
              disabled={busy}
              onClick={onCreateDraft}
              size="sm"
              type="button"
              variant="outline"
            >
              <Pencil aria-hidden="true" />
              {t("ontology.pack.overview.startEditing")}
            </Button>
          ) : null}
        </CardContent>
      </Card>

      <Card className="gap-3 py-4">
        <CardContent className="space-y-3 px-4">
          <h2 className="text-sm font-semibold text-foreground">
            {t("ontology.pack.overview.agents")}
          </h2>
          {agentsQuery.isLoading ? (
            <p className="text-xs text-muted-foreground">
              {t("ontology.loading")}
            </p>
          ) : null}
          {agentsQuery.isSuccess && agentsQuery.data.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("ontology.pack.overview.noAgents")}
            </p>
          ) : null}
          {agentsQuery.data && agentsQuery.data.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {agentsQuery.data.map((agent) => (
                <li key={agent.id}>
                  <Link
                    className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-sm text-foreground hover:bg-muted"
                    href={`/agents/${agent.id}?tab=tools`}
                  >
                    <Bot
                      aria-hidden="true"
                      className="size-3.5 text-muted-foreground"
                    />
                    {agent.name}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </CardContent>
      </Card>

      <Card className="gap-3 py-4 lg:col-span-2">
        <CardContent className="space-y-3 px-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-foreground">
              {fillMessage(t("ontology.pack.overview.types"), {
                count: types.length,
              })}
            </h2>
            <div className="flex gap-2">
              {published ? (
                <Button
                  onClick={() => onGo("data")}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  <Table2 aria-hidden="true" />
                  {t("ontology.pack.overview.seeData")}
                </Button>
              ) : null}
              <Button
                onClick={() => onGo("structure")}
                size="sm"
                type="button"
                variant="ghost"
              >
                {t("ontology.pack.overview.seeStructure")}
              </Button>
            </div>
          </div>
          {types.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("ontology.pack.overview.noTypes")}
            </p>
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {types.map((type) => (
                <li
                  className="min-w-0 rounded-md border border-border p-3"
                  key={type.apiName}
                >
                  <p className="truncate text-sm font-medium text-foreground">
                    {label(type)}
                  </p>
                  <p className="line-clamp-2 text-xs text-muted-foreground">
                    {type.description ??
                      fillMessage(t("ontology.pack.overview.fields"), {
                        count: type.properties.filter(
                          (property) => property.visibility !== "Hidden"
                        ).length,
                      })}
                  </p>
                </li>
              ))}
            </ul>
          )}
          {sources.size > 0 ? (
            <p className="text-xs text-muted-foreground">
              {t("ontology.pack.overview.sources")}{" "}
              {[...sources.entries()]
                .map(
                  ([kind, names]) =>
                    `${t(sourceLabels[kind] ?? "ontology.pack.source.native")}${names.size ? ` (${[...names].join(", ")})` : ""}`
                )
                .join(" · ")}
            </p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  )
}

/** The records of the latest published version, as agents read them. */
function PackData({
  pack,
  published,
  view,
}: Readonly<{
  pack: OntologyPack
  published: OntologyPack["versions"][number] | undefined
  view?: OntologyPackView
}>) {
  const { t } = useLocale()
  const versionQuery = useGetOntologyVersionQuery(
    published ? { packId: pack.id, versionId: published.id } : skipToken
  )
  if (!published)
    return (
      <p className="py-4 text-sm text-muted-foreground">
        {t("ontology.data.noPublished")}
      </p>
    )
  if (versionQuery.isError)
    return (
      <p className="text-sm text-destructive" role="alert">
        {getApiErrorMessage(versionQuery.error, t("ontology.loadFailed"))}
      </p>
    )
  if (!versionQuery.data)
    return (
      <div
        className="flex items-center gap-2 text-sm text-muted-foreground"
        role="status"
      >
        <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
        {t("ontology.loading")}
      </div>
    )
  return (
    <OntologyObjectBrowser
      definitions={versionQuery.data.definitions}
      initialObject={
        view?.objectType && view.objectKey
          ? { objectType: view.objectType, key: view.objectKey }
          : null
      }
      key={versionQuery.data.id}
      packId={pack.id}
      role={pack.access.role}
      versionNumber={versionQuery.data.number}
    />
  )
}

function SpecEditor({
  packId,
  version,
  editable,
}: Readonly<{
  packId: string
  version: OntologyPackVersion
  editable: boolean
}>) {
  const { t } = useLocale()
  const [spec, setSpec] = useState(version.operationalSpec ?? "")
  const [save, state] = useUpdateOntologyDraftMutation()
  const dirty = spec !== (version.operationalSpec ?? "")

  return (
    <section aria-labelledby="ontology-spec-heading" className="space-y-2">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3
            className="text-sm font-semibold text-foreground"
            id="ontology-spec-heading"
          >
            {t("ontology.spec")}
          </h3>
          <p className="text-xs text-muted-foreground">
            {t("ontology.specHint")}
          </p>
        </div>
      </div>
      {editable ? (
        <MarkdownEditor
          aria-label={t("ontology.spec")}
          heightClassName="min-h-72"
          maxLength={50_000}
          onChange={setSpec}
          renderPreview={(markdown) => <AssistantMarkdown content={markdown} />}
          value={spec}
        />
      ) : spec.trim() ? (
        <div className="rounded-md border border-border p-4 text-sm">
          <AssistantMarkdown content={spec} />
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          {t("ontology.emptySpec")}
        </p>
      )}
      {editable ? (
        <div className="flex items-center gap-3">
          <Button
            disabled={!dirty || state.isLoading}
            onClick={() =>
              void (async () => {
                try {
                  await save({
                    packId,
                    versionId: version.id,
                    body: {
                      operationalSpec: spec.trim() ? spec : null,
                      notes: version.notes,
                    },
                  }).unwrap()
                  notify.success(t("ontology.specSaved"))
                } catch (error: unknown) {
                  notify.error(
                    getApiErrorMessage(error, t("ontology.saveFailed"))
                  )
                }
              })()
            }
            size="sm"
            type="button"
          >
            {state.isLoading ? (
              <RefreshCw aria-hidden="true" className="animate-spin" />
            ) : null}
            {t("ontology.saveSpec")}
          </Button>
        </div>
      ) : null}
    </section>
  )
}
