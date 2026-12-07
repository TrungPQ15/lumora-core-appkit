import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { configureStore } from "@reduxjs/toolkit"
import { createApi } from "@reduxjs/toolkit/query/react"
import ts from "typescript"

const inlineModule = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
async function loadModule(path, overrides = {}) {
  const source = await readFile(new URL(path, import.meta.url), "utf8")
  const compiled = ts
    .transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        jsx: ts.JsxEmit.ReactJSX,
      },
    })
    .outputText.replace(
      /from "([^"]+)"/g,
      (_match, specifier) =>
        `from "${overrides[specifier] ?? import.meta.resolve(specifier)}"`
    )
  return inlineModule(compiled)
}

const contractsUrl = await loadModule(
  "../src/features/auditLogs/model/auditLogContracts.ts"
)
const { auditLogPageSchema, auditLogQuerySchema } = await import(contractsUrl)
const requestBuildersUrl = await loadModule(
  "../src/shared/api/requestBuilders.ts"
)
const endpointPathsUrl = await loadModule("../src/shared/api/endpointPaths.ts")
const query = {
  page: 2,
  pageSize: 10,
  source: "payment",
  outcome: "Failed",
  search: "correlation",
  dateFrom: "2026-10-01",
  dateTo: "2026-10-22",
}
const record = {
  id: "10000000-0000-4000-8000-000000000001",
  source: "system",
  tenantId: "20000000-0000-4000-8000-000000000001",
  userId: null,
  actorName: null,
  actorEmail: null,
  action: "AgentPublished",
  entityType: "Agent",
  entityId: null,
  outcome: "Succeeded",
  ipAddress: null,
  userAgent: null,
  metadata: null,
  correlationId: "correlation-test",
  createdAt: "2026-10-22T10:00:00+00:00",
}
const page = {
  items: [record],
  page: 2,
  pageSize: 10,
  totalCount: 11,
  summary: { total: 11, system: 9, payment: 2, exceptions: 1 },
}
const requests = []
globalThis.__auditApiTest = createApi({
  reducerPath: "auditApiTest",
  endpoints: () => ({}),
  baseQuery: async (request) => {
    requests.push(request)
    return { data: page }
  },
})
const apiUrl = await loadModule(
  "../src/features/auditLogs/api/auditLogApi.ts",
  {
    "@trungpq15/lumora-core-web/shared/api/baseApi": inlineModule(
      "export const baseApi = globalThis.__auditApiTest;"
    ),
    "@trungpq15/lumora-core-web/shared/api/endpointPaths": endpointPathsUrl,
    "@trungpq15/lumora-core-web/shared/api/requestBuilders": requestBuildersUrl,
    "../model/auditLogContracts": contractsUrl,
  }
)
const { auditLogApi } = await import(apiUrl)

test("audit API forwards paging and filters to the real endpoint rather than slicing fixtures", async () => {
  const store = configureStore({
    reducer: { [auditLogApi.reducerPath]: auditLogApi.reducer },
    middleware: (getDefault) => getDefault().concat(auditLogApi.middleware),
  })
  const subscription = store.dispatch(
    auditLogApi.endpoints.listAuditLogs.initiate(query)
  )
  const data = await subscription.unwrap()
  assert.deepEqual(requests[0], {
    method: "GET",
    url: "audit-logs",
    params: query,
  })
  assert.equal(data.page, 2)
  assert.equal(data.items.length, 1)
  assert.equal(data.totalCount, 11)
  subscription.unsubscribe()
  store.dispatch(auditLogApi.util.resetApiState())
})

test("audit contracts reject invalid ranges, oversized queries and malformed response shapes", () => {
  assert.equal(
    auditLogQuerySchema.safeParse({ ...query, pageSize: 101 }).success,
    false
  )
  assert.equal(
    auditLogQuerySchema.safeParse({ ...query, dateTo: "2026-09-01" }).success,
    false
  )
  assert.equal(
    auditLogQuerySchema.safeParse({ ...query, search: "x".repeat(201) })
      .success,
    false
  )
  assert.equal(
    auditLogPageSchema.safeParse({
      ...page,
      items: [{ ...record, source: "unknown" }],
    }).success,
    false
  )
  assert.equal(auditLogPageSchema.safeParse(page).success, true)
})

const modelUrl = await loadModule("../src/features/auditLogs/model/auditLog.ts")
const pageUrl = await loadModule(
  "../src/features/auditLogs/components/auditLogsPage.tsx",
  {
    "@trungpq15/lumora-core-web/components/controls": import.meta
      .resolve("@trungpq15/lumora-ui"),
    "@trungpq15/lumora-core-web/features/auditLogs/api/auditLogApi":
      inlineModule(
        "export const useListAuditLogsQuery = () => globalThis.__auditPageTest;"
      ),
    "@trungpq15/lumora-core-web/features/auditLogs/model/auditLog": modelUrl,
    "@trungpq15/lumora-core-web/shared/api/apiError": inlineModule(
      "export const getApiErrorMessage = (_error, fallback) => fallback;"
    ),
    "@trungpq15/lumora-core-web/features/auditLogs/model/auditActionText":
      inlineModule(
        "export const auditActionText = (action) => action; export const auditSubjectText = (type) => type; export const auditEntityName = (metadata) => metadata?.name;"
      ),
    "@trungpq15/lumora-core-web/features/people/components/personIdentity":
      inlineModule(`
    import { createElement } from "${import.meta.resolve("react")}";
    export const PersonIdentity = ({ name, email }) => createElement("span", null, name, " ", email);
  `),
    "@trungpq15/lumora-core-web/shared/i18n/useLocale": inlineModule(
      "export const useLocale = () => ({ locale: 'en', t: key => key });"
    ),
    "@trungpq15/lumora-core-web/shared/components/pageHeading": inlineModule(
      "export const PageHeading = () => null;"
    ),
    "@trungpq15/lumora-core-web/shared/components/tablePagination":
      inlineModule(`
    import { createElement } from "${import.meta.resolve("react")}";
    export const TablePagination = ({currentPage, totalItems}) =>
      createElement("footer", {"data-page": currentPage, "data-total": totalItems});
  `),
  }
)
const { AuditLogsPage } = await import(pageUrl)
const render = (state) => {
  globalThis.__auditPageTest = {
    isFetching: false,
    isError: false,
    refetch() {},
    ...state,
  }
  return renderToStaticMarkup(createElement(AuditLogsPage))
}

test("loading is announced without showing fake zero counts or an empty success", () => {
  const html = render({ isFetching: true })
  assert.match(html, /role="status"/)
  assert.doesNotMatch(html, /audit.noResults|Alex Morgan|Mina Kim|data-total=/)
})

test("error is explicit and retryable instead of looking like an empty audit trail", () => {
  const html = render({ isError: true, error: { status: 500 } })
  assert.match(html, /role="alert"/)
  assert.match(html, /audit.loadFailed/)
  assert.match(html, /audit.retry/)
  assert.doesNotMatch(html, /audit.noResults|data-total=/)
})

test("successful server data controls rows and pagination", () => {
  const html = render({ currentData: page })
  assert.match(html, /AgentPublished/)
  assert.match(html, /data-page="2"/)
  assert.match(html, /data-total="11"/)
  assert.doesNotMatch(html, /audit.noResults/)
})

test("empty state is displayed only after a successful empty response", () => {
  const html = render({ currentData: { ...page, items: [], totalCount: 0 } })
  assert.match(html, /audit.noResults/)
  assert.doesNotMatch(html, /role="alert"/)
})
