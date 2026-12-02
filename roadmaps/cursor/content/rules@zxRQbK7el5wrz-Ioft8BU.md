# Rules

Rules are system-level instructions that Grok Build includes at the start of the model context, because models keep no memory between completions. Project rules live in `.cursor/rules` as `.mdc` files, and their frontmatter (`description`, `globs`, `alwaysApply`) sets when each one applies: always, when the agent decides it is relevant, when matching files are in context, or only when you mention it with `@`. User rules apply across all your projects and Team rules come from the dashboard on Team and Enterprise plans, and all of them merge in the order Team, Project, User, with earlier sources winning conflicts. Create a rule with `/create-rule` or from Customize, and keep each one under about 500 lines. The terminal app reads `.md` files in `.grok/rules/`, and in `.cursor/rules/` and `.claude/rules/` for compatibility, but it does not read `.mdc` files.

Visit the following resources to learn more:

- [@official@Rules](https://docs.grok.com/build/agents-window/rules)
- [@article@Cursor Rules: How They Work and When a Rule Wins](https://www.shiplight.ai/blog/cursor-rules)
- [@video@Cursor Rules guide for lazy devs](https://www.youtube.com/watch?v=FpJ48a5S5lU)