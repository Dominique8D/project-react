---
name: blog-post
description: Write and register a bilingual blog post about an existing repository feature or a subject outside the repository
---

## Choose the post mode

- **Existing feature:** inspect its implementation, configuration, tests, and current documentation. Write a guide to how the feature was designed and built, not only a description of what it does. Explain the need or goal, the design and implementation choices, how to use it, and a concise takeaway or next step. Keep instructions aligned with verified behavior.
- **External or conceptual subject:** research reliable sources when factual claims need support. Keep the scope clear and do not imply that the subject is implemented in this repository.
- If the request does not make the mode or topic clear, ask the user before writing.

## Write and register

1. Check `.opencode/skills/project-workflows/SKILL.md` for the project's blog conventions.
2. Write concise, aligned Dutch and English Markdown under `public/blog/nl/` and `public/blog/gb/`. For a feature guide, introduce why it was needed, explain the design and how it was built, then show how to use it and close with a useful takeaway or next step. Use neutral language and do not invent results, configuration, or user experiences.
3. Add a localized title key to both language objects and register the post, newest first, in `src/utils/blog/blog-utils.ts`.
4. Add both files to the documentation-link check if they contain external links.
5. Run `npm run test:doc-links` when those links are added or changed, and run any other focused checks needed for changed code.
6. Do not deploy or publish the site.
