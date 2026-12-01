# Lumora Core web coding rules

`@trungpq15/lumora-core-web` holds the web features every Lumora product shares and the product
extension points (`LumoraProduct`). Products own their routes and product pages. Read
[`../AGENTS.md`](../AGENTS.md), the architecture guide
(`../../lumora-language-web/docs/engineering/projectArchitecture.md`) and the UI guidelines
(`../../lumora-language-web/docs/ui-guidelines.md`) before changing Core.

## Ownership and dependencies

- Keep route entry points thin and compose feature public APIs from the app.
  Core has no routes: features live in `packages/web/src/features/<feature>` and import each
  other through the package name and feature public APIs. Never add product code here.
- Use `lumora-ui` through the `@trungpq15/lumora-core-web/components/controls` facade
  for generic primitives. Use AI/identity/management appkits where appropriate
  without duplicating their generic behavior.
- Do not put API/business logic in presentational components when hooks,
  services, or feature modules own that behavior.
- Preserve app-specific tenant, session, cookie, authentication, localization,
  routing, and RTK Query behavior during generic package tasks unless the user
  explicitly requests a behavior change.

## Safety, UX, and validation

- Keep secrets in ignored local configuration; never expose them through
  `NEXT_PUBLIC_*`.
- Do not log tokens, request/response bodies, chat or file contents, private
  URLs, or raw exceptions. Display only safe normalized error messages and
  backend-authoritative correlation IDs.
- Preserve accessible labels, keyboard use, visible focus, theme tokens, and
  explicit loading/empty/error states.
- Follow the repository's existing lint, typecheck, test, and build scripts for
  code changes. Documentation-only changes do not require a build unless
  documentation validation is configured.

## Member workspace access

The Member role receives Overview.View, Notifications.View, Learning.View,
Agent.Chat, Settings.View, Settings.Update, Billing.View, and
Billing.CreateSubscription through backend role-permission seeds. Keep these
codes aligned with the app's permission enum and workspace navigation. Settings,
profile/password edits, own tenant memberships/context, and notification
preferences use Settings permissions, not administrative User permissions.
The current-profile bootstrap endpoint requires authentication without a page
permission so a user can always load their own effective permissions.

The Billing route uses `GET /api/subscriptions/me`, `GET /api/subscriptions/plans`
and `GET /api/subscriptions/checkout/config`. Purchasing calls
`POST /api/subscriptions/checkout` with an Idempotency-Key reused for retries of
the same plan, then redirects only to an allowlisted Stripe host
(`checkout.stripe.com`). On return, `?checkout=success&session_id=…` is confirmed
via `POST /api/subscriptions/checkout/confirm` (with short status polling while
the webhook lands) and the query is stripped; `?checkout=cancelled` shows a
neutral notice. Active subscriptions open the Stripe Billing Portal
(`POST /api/subscriptions/portal`, `billing.stripe.com` only). The integration
is Stripe test mode only; show the test-mode badge and a not-configured state
when keys are missing. Do not expose the administrative payment-simulation
endpoint to Member. Payment-history APIs remain deferred.

Backend seed changes require a separately authorized migration/database update.
The API checks every request against the user's current roles, so granted and
revoked permissions apply to existing sessions at once; reload the page so the
menu (from the profile) shows them. Existing accounts are not automatically
assigned Member.

The tenant switcher reads optional `iconName` from tenant membership responses.
`brain-circuit` renders the allowlisted Lucide BrainCircuit icon for Lumora
Manage; other values retain the existing default icon/monogram. Tenant branding
does not determine access. The seeded localhost portal is private, so signup is
disabled there and users require an explicit active membership.

Login/register no longer prefetch `/tenants/resolve`. The shared RTK transport
sends `X-OriginUrl` with `window.location.origin` (no path, query, or fragment)
only for auth endpoints, including automatic refresh. Registration links/forms
are visible before tenant resolution; the signup API rejects private/unknown
tenants and the form shows its safe error. This header is a tenant routing hint,
not proof of origin or membership. Non-auth requests retain their existing
tenant-header behavior.

## Dashboard frame

`features/dashboard` decides what to show with `resolveDashboardAccess`, which maps every Core
widget capability to the exact view permission of the backend endpoint behind it, plus
`Overview.View`. Never branch on role names and never treat a `Manage` permission as view access.
`resolveDashboardViews` groups capabilities into Administration and My workspace (a view also
exists when the product adds something the user may see); a user entitled to both gets a switcher
and only the active view mounts or queries.

Views are laid out by `DashboardBlocks`: Core blocks and the product's `DashboardContributions`
(stat blocks, stats, widgets with a width, quick actions) are ordered together; widgets flow in
wrapping rows and a widget that renders `null` is removed. To add a Core widget: a capability and
its permission, a quick action if it has a destination, a query skipped without the capability, a
pure card fed by a `WidgetState`, and a block in the view. Products build theirs from
`features/dashboard/widgets`. Show real data only; sample metrics or fabricated activity are not
allowed.

Generic display helpers (`personDisplayName`, `percentOf`, `fillMessage`, `formatRelativeTime`,
...) live in `src/shared/lib/displayFormat.ts`; `dashboardFormat` re-exports them.
