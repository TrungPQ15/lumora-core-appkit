---
description: "Project-local agent skills for the Lumora Core web package: UI design, React performance, accessibility, browser checks, and documentation."
applyTo: "**/*.{ts,tsx,js,jsx,css,scss,md,mdx}"
---

# Agent tooling

Read [project rules](../../AGENTS.md) and [coding rules](../../docs/coding-rules.md)
first. The architecture and UI guides they name live in the sibling
`lumora-language-web` repository (`docs/engineering/projectArchitecture.md` and
`docs/ui-guidelines.md`). These tools guide the agent; they are not application
dependencies.

Load the relevant skill from [installed skills](../../.agents/skills/):

| Task                           | Skill folder                  |
| ------------------------------ | ----------------------------- |
| UI design or polish            | `design-taste-frontend`       |
| React/Next.js performance      | `vercel-react-best-practices` |
| Component composition          | `vercel-composition-patterns` |
| Accessibility and UX review    | `web-design-guidelines`       |
| Browser verification           | `playwright-cli`              |
| DESIGN.md research             | `lumora-design-reference`     |
| Requested documentation review | `writing-guidelines`          |

This repository is Lumora Core for the web: never add product code or routes.
Keep `packages/web/src/shared/api/baseApi.ts` the sole RTK API slice, import UI
controls from `@trungpq15/lumora-core-web/components/controls`, and keep the same
message keys in all five locales. Do not duplicate shared controls or bypass the
established API/data layer because an upstream example uses another pattern.

Preserve Lumora controls, tokens, localization, and existing behavior. External
design directions are optional references, not permission to redesign. Do not
upgrade dependencies or enable experimental features without approval.

Browser checks run in a consuming app (`lumora-language-web`) after the package is
packed with `scripts/pack-local.sh`. For browser commands, replace upstream
`playwright-cli` with `npx --yes @playwright/cli@0.1.22`. Node 22.20+ is required
for the skills installer; browser workflows also need an available compatible
browser. Use a unique named browser session, close only that session when
finished, and keep screenshots, traces, and auth state outside source control. Do
not upload private code, prompts, screenshots, tokens, or URLs to external
services. Use public, non-sensitive search terms only for optional design/image
research. Report unavailable network/browser prerequisites rather than claiming
success.

Upstream sources and hashes are recorded in [skills-lock.json](../../skills-lock.json).
From this project root, inspect with
`DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx --yes skills@1.7.4 list`.
Update only explicitly selected upstream skills with
`DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx --yes skills@1.7.4 update <skill-name>`.
Keep locally authored `lumora-design-reference` separate from upstream updates.
Do not install deployment, Vercel account-management, or React Native skills
unless the project gains that requirement and the user approves.
