# Lumora Core app kit (web)

`@trungpq15/lumora-core-web`: Lumora Core for Next.js products, shipped as compiled JavaScript and
type declarations (no sources, no source maps). It contains the workspace shell, sign-in, agents and
chat, ontology, billing, users, roles, audit logs, notifications, help center, settings, profile,
AI models, the dashboard frame and the product extension points.

## Build, test, pack

```sh
yarn install
yarn typecheck && yarn lint && yarn test
scripts/pack-local.sh     # builds and packs dist only into ../../packages/npm (no publishing)
```

A product installs the packed file, for example in `lumora-language-web/package.json`:
`"@trungpq15/lumora-core-web": "file:../../packages/npm/lumora-core-web-0.1.0.tgz"`. After repacking
the same version, run `YARN_CHECKSUM_BEHAVIOR=update yarn install` in the product. Publishing to a
private registry is a separate, explicitly approved step; never publish publicly. The
`main-release` semantic-release workflow for the restricted GitHub package is documented in
[package-publishing-plan.md](./docs/package-publishing-plan.md).

## How a product uses Core

- Imports: `@trungpq15/lumora-core-web/<area>/<feature>` (feature folders are the public API; the
  controls facade is `@trungpq15/lumora-core-web/components/controls`).
- The product describes what it adds in one `LumoraProduct` (`@trungpq15/lumora-core-web/features/product`)
  and mounts it with `LumoraProductProvider` in its root layout: menu entries, dashboard stats and
  widgets (`features/dashboard/widgets`), Settings panels, Users page views and row actions,
  messages and agent function labels.
- Product message keys: augment `ProductMessages` from
  `@trungpq15/lumora-core-web/shared/i18n/productMessages`.
- Tailwind: the product's CSS adds `@source "../../node_modules/@trungpq15/lumora-core-web/dist";`.

Inside this package, modules import each other by the package name
(`@trungpq15/lumora-core-web/...`); `tsconfig.json` maps it to `src` and the tests load the sources
the same way, so test doubles can replace any Core module.
