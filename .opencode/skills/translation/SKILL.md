---
name: translation
description: Translate bilingual UI copy or Dutch and English blog posts manually with term feedback or automatically with a final human review
---

## Choose the translation scope and mode

1. Use **Manual** or ask the human to choose **Manual** or **Automatic**.
2. For UI copy, include the matching keys and visible context in both `src/utils/lang-objects/dutch-lang.tsx` and `src/utils/lang-objects/english-lang.tsx`.
3. For a blog post, keep the source and both target posts aligned. Before translating, show the human the post's main outline and any source-language choices that affect meaning.
4. Use **Manual** for UI copy and other short copy. Use **Automatic** for full drafts when the human wants to review the complete result after translation.

## Manual translation workflow

1. Read the relevant source copy and identify ambiguous terms, names, proper nouns, technical terms, and culturally specific phrasing.
2. Preserve the meaning and tone; do not silently translate a brand name or project-specific term.
3. For each word or term that needs a choice, present:
   - the source word or phrase;
   - a recommended Dutch or English translation;
   - the reason for the recommendation;
   - the surrounding context;
   - a brief alternative when the choice could materially change the meaning.
4. Ask for feedback on that choice before applying it. For UI copy, do not collapse separate review decisions into one confirmation if different terms or sentences could be interpreted differently.
5. Record accepted terms and use them consistently throughout the task.
6. Apply approved UI copy only after the human has reviewed the visible strings. Apply approved blog terminology consistently across both Markdown files.

For blog posts, do not ask the human to review every common word in a finished paragraph. Manual review should focus on meaningful terms and phrases. Summarize the full outline before work and show the final post at paragraph or section level for approval.

## Automatic translation workflow

1. Translate the source copy in one complete draft.
2. Preserve headings, formatting, links, code examples, code terms, and the intended level of detail.
3. Avoid inflated claims and do not add facts, sources, experiences, or project behavior that the source does not support.
4. Present both target-language results to the human for a focused final review.
5. Ask whether to revise terms, tone, or passages. Do not mark the translation complete until requested corrections are applied or the human confirms the draft.

## Project integration

1. Check `.opencode/skills/project-workflows/SKILL.md` for project conventions.
2. UI copy:
   - update matching keys in both language objects;
   - use `useLangTranslation` for visible copy;
   - keep the language selector, `lang` query parameter, and `document.documentElement.lang` synchronized;
   - preserve keyboard access, visible focus, contrast, and reduced motion.
3. Blog copy:
   - write natural, aligned Dutch and English Markdown under `public/blog/nl/` and `public/blog/gb/`;
   - localize the post title in both language objects;
   - register the post in `src/utils/blog/blog-utils.ts`;
   - keep dates, filenames, and post content aligned;
   - run `npm run test:doc-links` after adding or changing external links.

## Validation

- Verify that both language versions contain the same intended information and no untranslated source copy remains unless it is a deliberate code term or name.
- Verify UI keys and blog registrations.
- Run `npm test -- --run` and `npm run build` for UI or integration changes.
- Run `npm run test:doc-links` for documentation-link changes.
- Do not commit, deploy, or publish without explicit user approval.
