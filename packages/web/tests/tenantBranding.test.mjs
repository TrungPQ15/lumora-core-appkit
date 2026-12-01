import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

function dataUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
}

async function moduleUrl(path, imports = {}) {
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
        `from "${imports[specifier] ?? import.meta.resolve(specifier)}"`
    )
  return dataUrl(compiled)
}

const contracts = await import(
  await moduleUrl("../src/features/tenantManagement/model/tenantContracts.ts", {
    "@trungpq15/lumora-core-web/shared/api/paginationContracts":
      await moduleUrl("../src/shared/api/paginationContracts.ts"),
  })
)
const membership = {
  tenantId: "019a0d00-0000-7000-8000-000000000001",
  name: "Lumora Manage",
  slug: "lumora-manage",
  displayName: "Lumora Manage",
  accessMode: "Private",
  status: "Active",
  isDefault: true,
}

test("tenant response contracts preserve optional Lucide branding and old responses", () => {
  const resolution = {
    tenantId: membership.tenantId,
    name: membership.name,
    slug: membership.slug,
    displayName: membership.displayName,
    accessMode: membership.accessMode,
    isActive: true,
    primaryDomain: "localhost",
    logoBlobContainer: null,
    logoBlobName: null,
    primaryColor: null,
  }
  for (const [schema, response] of [
    [contracts.tenantResolutionResponseSchema, resolution],
    [contracts.tenantMembershipResponseSchema, membership],
  ]) {
    assert.deepEqual(schema.parse(response), response)
    for (const iconName of [null, "brain-circuit", "unknown"]) {
      assert.deepEqual(schema.parse({ ...response, iconName }), {
        ...response,
        iconName,
      })
    }
    assert.equal(schema.safeParse({ ...response, iconName: 42 }).success, false)
  }
})

const apiUrl = dataUrl(`
  let memberships = [];
  export const setMemberships = value => { memberships = value; };
  export const useListTenantMembershipsQuery = () => ({ currentData: memberships });
  export const useSelectTenantContextMutation = () => [() => {}, { isLoading: false }];
`)
const { setMemberships } = await import(apiUrl)
const controlsUrl = dataUrl(`
  import { createElement } from "${import.meta.resolve("react")}";
  const Container = ({ children }) => createElement("div", null, children);
  export const Button = Container;
  export const DropdownMenu = Container;
  export const DropdownMenuContent = Container;
  export const DropdownMenuGroup = Container;
  export const DropdownMenuItem = Container;
  export const DropdownMenuLabel = Container;
  export const DropdownMenuSeparator = Container;
  export const DropdownMenuTrigger = Container;
`)
const markUrl = await moduleUrl("../src/shared/components/lumoraMark.tsx")
const { TenantSwitcher } = await import(
  await moduleUrl(
    "../src/features/tenantManagement/components/tenantSwitcher.tsx",
    {
      "@trungpq15/lumora-core-web/components/controls": controlsUrl,
      "@trungpq15/lumora-core-web/shared/components/lumoraMark": markUrl,
      "@trungpq15/lumora-core-web/shared/api/baseApi": dataUrl(
        "export const baseApi = {};"
      ),
      "@trungpq15/lumora-core-web/shared/api/apiError": dataUrl(
        "export const getApiErrorMessage = (_error, fallback) => fallback;"
      ),
      "@trungpq15/lumora-core-web/shared/store/hooks": dataUrl(
        "export const useAppDispatch = () => () => {};"
      ),
      "@trungpq15/lumora-core-web/features/auth": dataUrl(
        "export const startAuthSession = () => {};"
      ),
      "@trungpq15/lumora-core-web/features/tenantManagement/api/tenantManagementApi":
        apiUrl,
      "@trungpq15/lumora-core-web/shared/i18n/useLocale": dataUrl(
        "export const useLocale = () => ({ t: key => key });"
      ),
      "@trungpq15/lumora-core-web/features/tenantManagement/components/tenantTable":
        dataUrl(`
      import { createElement } from "${import.meta.resolve("react")}";
      export const TenantMark = ({ logoUrl, className }) => createElement("img", { src: logoUrl, className, alt: "" });
    `),
    }
  )
)

test("every tenant without a logo carries the Lumora mark, whatever icon name the API sends", () => {
  for (const iconName of [undefined, null, "unknown", "brain-circuit"]) {
    setMemberships([
      { ...membership, iconName },
      {
        ...membership,
        tenantId: "019a0d00-0000-7000-8000-000000000003",
        name: "Other Tenant",
        displayName: null,
      },
    ])
    const html = renderToStaticMarkup(
      createElement(TenantSwitcher, {
        currentTenantId: membership.tenantId,
        canViewMemberships: true,
        canSwitchTenant: true,
      })
    )
    // The sidebar identity and both rows of the picker.
    assert.equal((html.match(/data-slot="lumora-mark"/g) ?? []).length, 3)
    assert.match(html, /bg-sidebar-primary/)
    assert.match(html, /Lumora Manage/)
    assert.doesNotMatch(html, />(LM|OT)<\/span>/)
  }
})

test("a collapsed sidebar keeps the tenant's name for assistive technology", () => {
  setMemberships([membership])
  const html = renderToStaticMarkup(
    createElement(TenantSwitcher, {
      currentTenantId: membership.tenantId,
      canViewMemberships: true,
      canSwitchTenant: true,
      collapsed: true,
    })
  )
  assert.match(html, /data-slot="lumora-mark"/)
  assert.match(html, /aria-label="Lumora Manage"/)
})

test("an uploaded logo is shown in the sidebar and in the picker, with no arrow beside the name", () => {
  setMemberships([
    {
      ...membership,
      logoUrl: "tenants/019a0d00-0000-7000-8000-000000000001/logo?v=1",
    },
    {
      ...membership,
      tenantId: "019a0d00-0000-7000-8000-000000000003",
      name: "Bike Shop",
      displayName: null,
      logoUrl: "tenants/b/logo?v=2",
    },
  ])
  const html = renderToStaticMarkup(
    createElement(TenantSwitcher, {
      currentTenantId: membership.tenantId,
      canViewMemberships: true,
      canSwitchTenant: true,
    })
  )
  assert.equal((html.match(/<img /g) ?? []).length, 3)
  assert.doesNotMatch(html, /lumora-mark/)
  assert.match(html, /tenants\/b\/logo\?v=2/)
  assert.doesNotMatch(html, /lucide-chevron/)
  assert.match(html, /truncate text-left/)
})
