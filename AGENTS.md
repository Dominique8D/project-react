# Project instructions

## Development and UI

- Read the relevant component, CSS Module, translation objects, blog content, and tests before changing code.
- Do not use MUI or Emotion. Build UI with semantic HTML, CSS Modules, and existing shared components.
- In CSS Modules, use the shared design tokens defined in `src/providers/theme-provider.module.css` for colors, spacing, dimensions, typography, borders, radii, and motion. Do not hardcode fixed design values; retain relative and responsive layout behavior. Percent, viewport, and fractional units are appropriate for fluid layouts. Media-query breakpoints may use literal `rem` values because CSS custom properties are not supported there.
- Keep custom icons as small, separate imports in `src/icons/`; use `currentColor`.
- Preserve keyboard access, visible focus, color contrast, and reduced-motion support.
- Use HashRouter routes for `/`, `/blog`, and `/site-tools`; keep navigation and routes aligned.
- Treat language and theme state as URL/provider state. `nl` and `gb` are the supported language values, and `document.documentElement.lang` must stay synchronized.
- For every feature request that changes delivered site assets, consider and communicate the expected production bundle-size impact before implementation. Prefer avoiding dependencies when a lightweight implementation meets the requirement. Measure the production JavaScript and CSS before and after the change (raw and gzip) when feasible, and report the actual delta. Use 10 KB gzip of additional JavaScript and CSS per feature as a soft review threshold: pause and discuss an expected increase above it, but do not treat it as a hard cap.

## Translation and localization

- Add visible copy to the matching `src/utils/lang-objects/<namespace>/nl.ts` and `gb.ts` files. Register new namespaces in `src/i18n.ts`.
- When a feature requires translating UI copy or blog content, invoke the `translation` skill before translating and follow its manual or automatic review workflow. Use `.opencode/skills/translation/SKILL.md` in OpenCode and `.github/skills/translation/SKILL.md` in GitHub Copilot.
- Use `useLangTranslation` for visible UI copy and keep the language selector, `lang` URL query parameter, and `document.documentElement.lang` synchronized.

## Tests

- Prefer English (`gb`) for UI tests. Set the test URL to `?lang=gb` before rendering and use the English translation strings. Keep Dutch expectations in tests that specifically verify Dutch copy or language switching.
- In tests, define fixed text and values as named constants near the top of each file, grouped by purpose. This includes test names, UI copy, colors, URLs, selectors, dates, coordinates, CSS values, mock data, and expected outputs; avoid embedding them inline in test bodies.

## Blog and documentation

- Register blog posts in `src/utils/blog/blog-utils.ts`, add matching Markdown under `public/blog/nl/` and `public/blog/gb/`, and localize post titles in `src/utils/lang-objects/blog/nl.ts` and `gb.ts`.
- When writing blog tutorials, check the project configuration and scripts first, distinguish current behavior from historical attempts, order actionable steps clearly, and include only verified gotchas. Keep Dutch and English posts aligned.
- Use neutral, matter-of-fact language in documentation and user-facing content.
- Keep documentation concise and actionable; remove repetition and unnecessary background.
- Do not write as though you are the user or imply that the user authored an explanation or experience. Avoid first-person claims unless the user explicitly requests first-person copy.
- If the user's intended meaning, terminology, or requirements are unclear, ask concise clarifying questions instead of guessing or inventing details.
- Run `npm run test:doc-links` after adding or editing documentation links and periodically to check links in existing guides.
- Use generic placeholders in tutorials by default; when the user asks for a concrete example, use the current repository's real values and label them as this project's example.
- Introduce scripts and commands before referring to them, and state when the reader must add configuration rather than implying it already exists.
- Order instructions in the sequence the reader will perform them; explain GitHub-managed workflows separately from command-line deployment tools.
- Use official documentation titles in their original language. Bold key terms where helpful, but do not color every bold phrase.

## Agent workflow

- The suggested implementation mode is **Collaborate**. This is a recommendation, not an automatic selection: when a request does not specify a mode, ask the user to choose **Handle it**, **Collaborate**, or **Guide me**, and suggest **Collaborate**.
- Use consistent colored markers when presenting or confirming the implementation mode: 🔵 **Handle it**, 🟣 **Collaborate**, and 🟢 **Guide me**. After a selection, acknowledge it as `🔵 Handle it selected`, `🟣 Collaborate selected`, or `🟢 Guide me selected`. Prefer these markers over relying on colored text, which may not render consistently across agent clients.
- Consult `.opencode/skills/project-workflows/SKILL.md` for task-specific workflows.
- When adding or changing agent-related files, including agent definitions, skills, prompts, or workflows, update the corresponding OpenCode and GitHub Copilot files in the same change. Check both `.opencode/` and `.github/` before finishing.

## Validation and publishing

- After UI changes, run `npm test -- --run` and `npm run build`.
- Never commit, push, or deploy without the user's explicit approval.
