# Claude Code guide: lumora-core-appkit

@AGENTS.md

## Claude Code specifics

- Read `docs/coding-rules.md` before editing. When this repository is opened
  inside the parent Lumora workspace, also follow `../WORKSPACE_RULES.md`.
- `.github/instructions/agent-tooling.instructions.md` applies to Claude Code
  as well; it explains the installed tooling and its limits.

### Skills

Skills are installed under `.agents/skills/` for the skills installer and
Copilot. Claude Code does not discover that folder automatically. When a
task matches, read the skill's `SKILL.md` explicitly before working:

- [`design-taste-frontend`](.agents/skills/design-taste-frontend/SKILL.md): visual design quality for UI changes
- [`lumora-design-reference`](.agents/skills/lumora-design-reference/SKILL.md): Lumora design references
- [`playwright-cli`](.agents/skills/playwright-cli/SKILL.md): browser verification of UI flows
- [`vercel-composition-patterns`](.agents/skills/vercel-composition-patterns/SKILL.md): React component composition
- [`vercel-react-best-practices`](.agents/skills/vercel-react-best-practices/SKILL.md): React and Next.js performance
- [`web-design-guidelines`](.agents/skills/web-design-guidelines/SKILL.md): accessibility and UX review
- [`writing-guidelines`](.agents/skills/writing-guidelines/SKILL.md): documentation and prose review
