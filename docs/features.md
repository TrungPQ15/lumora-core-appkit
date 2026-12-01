# Feature Modules

Follow the authoritative [frontend architecture and team conventions](../../lumora-language-web/docs/engineering/projectArchitecture.md) before creating a feature. This page is a feature-level checklist, not a second source of architecture rules.

Add one folder per business capability. Group code by responsibility inside a feature, and create only the subfolders that feature actually needs.

```text
src/features/
  userManagement/
    api/
      userManagementApi.ts
    components/
      userList.tsx
      userListContainer.tsx
    hooks/
      useUserManagement.ts
    data/
      userQueries.ts
    model/
      userManagementSlice.ts
    types/
      user.ts
    index.ts
```

- Keep routing and route composition in `src/app`; put domain behavior and feature UI here.
- Keep route-only components beside their route under `src/app/<route>/_components/`.
- Keep pure feature views in `components/`; keep integrated components there too, but move API, state, and side-effect logic into the feature's `api/`, `hooks/`, and `data/` modules.
- Use `index.ts` as the feature's public API. Other features and `app` must not import feature internals directly.
- Use `shared` only for code genuinely reused across independent features.
- Inject client endpoints into the single `src/shared/api/baseApi.ts` with `injectEndpoints`; keep server data reads in Server Components.
- Compose UI from `@trungpq15/lumora-core-web/components/controls`; do not create feature-local primitives or import the kit implementation directly.
- Add a Redux slice only for globally shared, mutable client state. Keep form state, URL filters, and server-rendered data out of the store.
