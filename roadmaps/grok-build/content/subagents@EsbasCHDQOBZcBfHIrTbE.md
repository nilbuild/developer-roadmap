# Subagents

Subagents are specialized assistants that the main agent delegates tasks to, each with its own context window. Built-in subagents such as Explore and Browser work automatically, and you can define custom ones as markdown files in `.cursor/agents/`. They can run in parallel or in the background, but each one uses its own tokens. In Grok Build 2.0 and later, agents in a session can message each other to correct, update or unblock one another, and you can open a subagent to steer or queue a message yourself. The Grok Build TUI also reads `.grok/agents/` and `~/.grok/agents/`.

Visit the following resources to learn more:

- [@official@Subagents](https://docs.grok.com/build/agents-window/subagents)
- [@official@Introducing subagents](https://cursor.com/changelog/2-4#subagents)
- [@official@Agent messaging](https://docs.grok.com/build/features/agent-messaging)
- [@article@Subagents in Claude Code, Cursor, Codex, and VS Code](https://www.morphllm.com/subagent)
- [@video@Cursor Subagents](https://www.youtube.com/watch?v=pFJW8D_oHtU)