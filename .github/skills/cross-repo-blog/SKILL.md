---
name: cross-repo-blog
description: Turn commits, pull requests, code, and README documentation from one or more repositories into a bilingual implementation guide
---

## Purpose

Use this skill when a blog post should explain a feature that spans repositories or is documented across commits, pull requests, source files, and README content.

## Gather evidence

1. Start with the user's repository and feature scope. Identify the source repository, branch or tag, commit SHAs, pull request numbers, and relevant files.
2. Read implementation code directly when it is available. Use raw file URLs for exact source and repository pages for stable links.
3. Read repository documentation for goals, architecture, commands, conventions, and verified behavior.
4. Do not reference commits or infer intent from commit history in the resulting post.
5. Use pull request metadata only when the repository contains PRs. If no PR exists, say that the post uses code and documentation rather than treating absence as evidence.
6. Build a short evidence matrix:
   - goal or problem;
   - design decision;
   - implementation location;
   - usage or integration;
   - verification or tests;
   - source links.

## Cross-repository rules

- Keep repositories and ownership clear. Name every repository and distinguish source code from the blog site's own implementation.
- Preserve each repository's current conventions, scripts, and file names.
- Do not copy large portions of source code or documentation. Explain the design and use a short, focused example.
- Link to stable commit SHAs or permalink URLs when a detail depends on a historical implementation.
- Link to the current source file and README section for behavior that is still current.
- Do not add user experiences, performance claims, release claims, or test results that were not observed.
- Separate verified behavior from proposed follow-up work.

## Choose and write the post

1. Determine whether the topic is a feature guide or a repository overview. For a feature guide, explain the goal, design, implementation, usage, and takeaway.
2. Use the `blog-post` skill for project integration and the `translation` skill for bilingual copy.
3. Write concise, aligned Dutch and English Markdown under `public/blog/nl/` and `public/blog/gb/`.
4. Write the finished post directly; do not create planning files.
5. Keep code names, APIs, repository names, flags, commands, and file paths unchanged.
6. Add a localized title in both blog language objects and register the post, newest first, in `src/utils/blog/blog-utils.ts`.

## Validation

- Re-check every factual claim against the source code or documentation.
- Verify both language versions contain aligned sections and no untranslated source copy.
- Add external links to `scripts/check-doc-links.mjs` when this project's link checker should cover the post.
- Run `npm run test:doc-links`, `npm test -- --run`, and `npm run build` for content or integration changes.
- Do not commit, push, deploy, publish, or run a destructive command without explicit approval.
