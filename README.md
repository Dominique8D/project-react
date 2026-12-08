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

Supported languages are Dutch (`nl`) and English (`gb`). Translations live in `src/utils/lang-objects/`. Keep both language files aligned and test visible copy and the document language when changing language behavior.

## Deployment

`npm run deploy` builds the site and publishes `dist/` to GitHub Pages. Run it only after explicit approval of the changes.
