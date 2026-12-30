# Building custom agents for GitHub Copilot and OpenCode to support user agency

## Why create implementation modes?

AI agents can take on **repetitive implementation work**, but sometimes the goal is to understand a new technology by **writing the code yourself**. A single fixed agent behavior makes it difficult to choose between those goals. The `implementation-modes` agent was created to make that choice explicit: use AI to do more when that helps, or keep the human actively involved when **learning is the priority**.

The modes are not a measure of how much a person should learn. They let the user set the **balance between AI and hands-on work** for the current task and change it later.

## How the modes help achieve that goal

Each mode offers a different balance between agent execution and human participation:

- 🔵 **Handle it** is suited to routine work when the goal is to delegate investigation, implementation, and relevant checks.
- 🟣 **Collaborate** shares the work: the agent handles clear, bounded tasks, while the user is brought in for significant design choices or scope changes.
- 🟢 **Guide me** keeps implementation with the user. The agent explores the relevant code and gives an actionable, repository-specific path without changing project files.

This makes it possible to use the same agent for different **learning and delivery goals** instead of maintaining separate agents for each one.

## How each mode works

The modes are instructions in the agent profile, not separate tool permissions:

- 🔵 **Handle it:** investigate the task, implement it, run relevant validation, and report the result. Ask before proceeding when requirements are materially unclear, a decision has significant user-facing or architectural consequences, or an action requires explicit approval.
- 🟣 **Collaborate:** implement clear, bounded changes and validate them. Pause for significant design choices, scope expansion, or consequential actions. Continue with routine work rather than stopping at hints.
- 🟢 **Guide me:** inspect the relevant code and produce an ordered plan with concrete hints and validation steps. Do not edit files or run commands that change project state. If the user asks for a step to be solved, switch modes for that scope.

For every mode, preserve repository rules and clarify requirements that materially affect correctness. Do not commit, push, deploy, publish, or perform destructive actions without explicit approval.

## How it was built for Copilot and OpenCode

The behavior is written as plain instructions in two platform-specific agent profiles:

1. `.github/agents/implementation-modes.agent.md` defines the custom agent for GitHub Copilot.
2. `.opencode/agents/implementation-modes.md` defines the primary agent for OpenCode.
3. `AGENTS.md` is the source for the repository-wide recommendation: **Collaborate** is suggested, but never selected automatically. If that recommendation changes, update it there. Both agent profiles also state that the user must be asked to choose when a request omits a mode, and suggest Collaborate.

The profiles describe the same three modes and boundaries, while using each platform's own file location and metadata. Keeping the instructions aligned makes the interaction predictable across both tools. The README documents how to select the agent and points to `AGENTS.md` for the default recommendation; this post is registered in the blog list with localized titles.

## How to use the agent

Select `implementation-modes` in the Copilot Chat agent picker. In OpenCode, start the project with `npm run opencode`, then select it with `/agents`. Name the mode in the request:

```text
Handle it: Add the requested validation and run the relevant tests.
Collaborate: Add a settings option; ask me before choosing its behavior.
Guide me: Show me how this component handles state and help me implement a change.
```

If the mode is omitted, the agent asks which one to use and suggests 🟣 **Collaborate**. After a choice, it confirms the selection, for example: `🟣 Collaborate selected`. The 🔵, 🟣, and 🟢 markers make the modes recognizable because chat clients do not consistently support colored text. You can choose a different mode or switch modes for an individual step.

## A practical starting point

- 🟢 Choose **Guide me** when learning through hands-on implementation is the main goal.
- 🟣 Choose **Collaborate** when you want to make key decisions together. This is the **recommended mode** if you are unsure.
- 🔵 Choose **Handle it** when delegating routine work is more useful.

The recommendation is only a starting point; **the user keeps control** and can choose differently for each task.
