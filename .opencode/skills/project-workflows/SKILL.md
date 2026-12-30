---
name: project-workflows
description: Use when changing this project's UI, translations, tests, or bilingual blog posts.
---

## Changing the UI

1. Reuse existing components from `src/components/common/`.
2. Place component styles in a neighboring CSS Module.
3. Use the shared design tokens in `src/providers/theme-provider.module.css` for colors, spacing, dimensions, typography, borders, radii, and motion. Keep layouts relative and responsive. Do not hardcode fixed design values in CSS Modules; percent, viewport, and fractional units are appropriate for fluid layouts. Media-query breakpoints may use literal `rem` values because CSS custom properties are not supported there.
4. Check light and dark themes, narrow viewports, keyboard access, and visible focus.

## Adding or changing translations

1. Update matching keys in `src/utils/lang-objects/dutch-lang.tsx` and `src/utils/lang-objects/english-lang.tsx`.
2. Use the `useLangTranslation` hook instead of hardcoded visible copy.
3. Check the language selector, `lang` URL query parameter, and `document.documentElement.lang`.

## Writing blog tutorials

1. Check the relevant project configuration, scripts, and history before describing how the project works. Distinguish current behavior from historical attempts or GitHub settings that cannot be confirmed from the repository.
2. For a repository feature, explain why it was needed and how it was designed and built; do not write only a feature overview. Make the post a practical guide: introduce the goal, explain key design decisions, describe the implementation approach, give usage steps in order, and close with a concise takeaway or next step.
3. Keep actionable steps in the order the reader will perform them. Explain what commands and configuration do.
4. Include gotchas only when supported by the project or a verified source, and explain both the symptom and the fix.
5. Use generic placeholders by default; use the repository's real values when requested and label them as this project's example.
6. Keep Dutch and English blog posts aligned and natural in each language.
7. Blog titles are localized in both language files; post files and dates are registered in `src/utils/blog/blog-utils.ts` and displayed in the blog list and open-post dialog.
8. Markdown for normal posts belongs under `public/blog/nl/` and `public/blog/gb/`. The `eng_only.md` post is intentionally available only in English.
9. Keep measured results distinct from general claims. Provider models, prices, and limits can change; do not infer a fixed quota from one test.
10. After adding or editing external documentation links, run `npm run test:doc-links`.

## Validation

- Tests: `npm test -- --run`
- Production build: `npm run build`
- Documentation links: `npm run test:doc-links`
- For styling changes, check for hardcoded fixed design values in CSS Modules; only central token definitions and media-query breakpoints may contain fixed literals.
- Publish with `npm run deploy` only after explicit user approval.
