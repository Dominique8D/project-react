# Project React

A bilingual React app with a portfolio homepage, blog, and site-tools page. It uses Vite, React Router with hash-based routes, react-i18next, CSS Modules, and shared components.

## Development

```sh
npm install
npm start
```

Vite runs at `http://localhost:3000/project-react/#/`.

## OpenCode in GitHub Codespaces

Start OpenCode from this project's Codespace terminal:

```sh
npm run opencode
```

On first use, connect a provider with `/connect` and choose a model with
`/models`. The built-in Plan and Build agents are available through `/agents`
or `Shift+Tab`.

OpenCode reads project instructions from [AGENTS.md](./AGENTS.md) and task
workflows from
[.opencode/skills/project-workflows/SKILL.md](./.opencode/skills/project-workflows/SKILL.md).

## Implementation modes

This repository includes an `implementation-modes` custom agent for GitHub
Copilot and OpenCode. Select it from the agent picker in Copilot Chat, or use
`/agents` in OpenCode. The agent defines three ways to work:

- **Handle it:** the agent investigates, implements, and runs relevant checks
  without pausing for routine decisions. It asks when requirements are
  materially unclear or an action needs explicit approval.
- **Collaborate:** the agent implements clear, bounded work and
  validates it. It pauses for significant design choices, scope changes, or
  consequential actions.
- **Guide me:** the agent inspects the task and gives an ordered,
  repository-specific plan, but does not edit files or run state-changing
  commands. Ask it to solve a step to have it take over that scope.

After selecting the agent, state the mode in your request, for example:

```text
Handle it: Fix the failing site-tools test and report the checks you ran.
Collaborate: Add a filter to the blog list. Ask me before choosing the filter UX.
Guide me: Show me how to add a translated page title.
```

If no mode is named, the agent asks you to choose and suggests **Collaborate**
as the repository's recommended default; it does not select a mode for you.
The repository-wide recommendation is recorded in `AGENTS.md`. Update that
instruction when changing the suggested default, and keep both custom agent
profiles aligned with its ask-before-starting behavior.
Mode choices and selection confirmations use consistent colored markers:
🔵 **Handle it**, 🟣 **Collaborate**, and 🟢 **Guide me**. For example, after a
choice the agent confirms `🟣 (Collaborate) selected`. The markers keep the
distinction visible even in chat clients that do not support colored text.
The mode names are instructions interpreted by the selected agent, not separate
permission settings. You can switch modes in a later request or for a specific
step. All modes follow repository instructions and require explicit approval
before committing, pushing, deploying, publishing, or destructive actions.

## Checks

```sh
npm test -- --run
npm run build
npm run test:doc-links
```

## Styling

- Component styles live in CSS Modules beside their components.
- Use the shared tokens in `src/providers/theme-provider.module.css` for colors, spacing, dimensions, typography, borders, radii, and motion; avoid fixed design values in component CSS Modules.
- Use relative and responsive CSS for fluid layouts. Media-query breakpoints may use literal `rem` values because CSS custom properties are not supported there.
- Maintain readable contrast in both color modes and respect `prefers-reduced-motion`.
- Prefer semantic HTML and small shared components from `src/components/common/`.
- Custom SVG icons live in `src/icons/` and are imported individually.

## Bundle size

For each feature that changes delivered site assets, consider and communicate
the expected production bundle-size impact before implementation. Prefer
lightweight solutions and avoid dependencies when they are not needed. Measure
the production JavaScript and CSS before and after a feature (raw and gzip)
when feasible, and report the actual delta. Use 10 KB gzip of additional
JavaScript and CSS per feature as a soft review threshold: discuss an expected
increase above it, but do not treat it as a hard cap.

### Theme variables

The app has two kinds of CSS variables for colors:

- Semantic variables such as `--surface`, `--surface-raised`, `--text`,
  `--muted`, `--border`, `--main`, `--accent`, and `--error` are the interface
  used by components.
- Custom-theme input variables such as `--theme-background`, `--theme-text`,
  and `--theme-accent` exist only to supply values selected in custom mode.

The `.app` block defines the light theme. The
`[data-theme='dark']` block overrides the semantic variables directly with
dark-theme values. The `[data-theme='custom']` block maps each custom-theme
input variable to the matching semantic variable.

For custom mode, the full data flow is:

```text
customTheme React state
  -> --theme-* inline variables on .app
  -> semantic variables such as --surface and --text
  -> component CSS
```

The default custom-theme values are in `DEFAULT_CUSTOM_THEME` in
`src/providers/theme-provider-wrapper.tsx`. Components should use semantic
variables and should not read `--theme-*` directly.

## Languages

Supported languages are Dutch (`nl`) and English (`gb`). Translation files are
grouped by i18next namespace and language in
[src/utils/lang-objects/](./src/utils/lang-objects/):

```text
common/nl.ts, common/gb.ts
blog/nl.ts, blog/gb.ts
site-tools/nl.ts, site-tools/gb.ts
```

[src/i18n.ts](./src/i18n.ts) registers each pair under its namespace for both
languages. Components select a namespace with
[`useLangTranslation`](./src/custom-hooks/use-lang-translation.tsx), for example
`useLangTranslation('siteTools')`, then request keys from that namespace with
`t('customIconsTitle')`.

When adding visible copy, update the matching `nl.ts` and `gb.ts` files in the
relevant namespace. Keep their keys aligned; register any new namespace in
`src/i18n.ts`. Keep shared site-wide copy in `common` and domain-specific copy
in its own namespace.

## Deployment

`npm run deploy` builds the site and publishes `dist/` to GitHub Pages. Run it only after explicit approval of the changes.
