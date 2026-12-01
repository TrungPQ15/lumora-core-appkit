# Lumora Core app kit: agent guidance

Read `../WORKSPACE_RULES.md` and this file before changing code.

- This repository is Lumora Core for the web (`packages/web`, `@trungpq15/lumora-core-web`), shipped
  as a **private** package of compiled JavaScript to every Lumora product. Never add product code
  (study, ERP, …) here; add an extension point to `LumoraProduct` instead.
- Structure: `src/components` (controls facade over `lumora-ui`), `src/shared` (API, i18n, store,
  config), `src/features/<feature>` (business features; `index.ts` is the public API).
- Imports inside the package use the package name (`@trungpq15/lumora-core-web/...`), never relative
  paths across features. Import UI controls from `@trungpq15/lumora-core-web/components/controls`;
  ESLint rejects native form controls and direct primitive imports.
- Keep `"use client"` at the top of client modules; the build keeps it. No source maps are emitted.
- Messages: Core keys only in `src/shared/i18n/locales`; all five locales keep the same keys.
- Validation: `yarn typecheck`, `yarn lint`, `yarn test`, then `scripts/pack-local.sh` and the
  product's tests and build (`lumora-language-web`).
- Never run git commands, publish packages or deploy without an explicit request.
- The full UI and architecture rules are in `lumora-language-web/docs/engineering/projectArchitecture.md`
  and `docs/ui-guidelines.md`; they apply here too.
