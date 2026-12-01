import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import { OntologyFunctionApiName } from "./agentContracts"

/** Short, translated names and descriptions of the function tools people choose from (the API's are model-facing). */
export const functionLabels: Readonly<
  Record<string, Readonly<{ name: MessageKey; description: MessageKey }>>
> = {
  [OntologyFunctionApiName.KnowledgeSearch]: {
    name: "agents.function.knowledgeSearch",
    description: "agents.function.knowledgeSearchDescription",
  },
  [OntologyFunctionApiName.FilesAnalyze]: {
    name: "agents.function.filesAnalyze",
    description: "agents.function.filesAnalyzeDescription",
  },
  [OntologyFunctionApiName.ObjectsQuery]: {
    name: "agents.function.objectsQuery",
    description: "agents.function.objectsQueryDescription",
  },
  [OntologyFunctionApiName.ActionsPropose]: {
    name: "agents.function.actionsPropose",
    description: "agents.function.actionsProposeDescription",
  },
  [OntologyFunctionApiName.ClarificationRequest]: {
    name: "agents.function.clarificationRequest",
    description: "agents.function.clarificationRequestDescription",
  },
  [OntologyFunctionApiName.WebSearch]: {
    name: "agents.function.webSearch",
    description: "agents.function.webSearchDescription",
  },
  [OntologyFunctionApiName.MemoryUpdate]: {
    name: "agents.function.memoryUpdate",
    description: "agents.function.memoryUpdateDescription",
  },
}
