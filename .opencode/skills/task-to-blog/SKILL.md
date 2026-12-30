---
name: task-to-blog
description: Implement a user-defined repository task, verify it, and then document the completed work in a bilingual blog post
---

## Workflow

1. If no task was supplied, ask the user what task to perform. Clarify requirements that materially affect the implementation before editing.
2. Read the relevant code, tests, configuration, and project instructions. Make the smallest complete change that meets the task.
3. Run focused tests and other relevant validation. Do not describe a failed or unrun check as passing.
4. After the implementation work, switch to blog-writing mode. Use the `blog-post` skill to describe only behavior verified in the repository or by the validation just run.
5. Register the Dutch and English posts and their localized title in the blog list and translation objects. Never deploy or publish without explicit user approval.
