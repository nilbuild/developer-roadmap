# Rules

Rules are persistent instructions placed at the start of the model context. Project rules live in `.cursor/rules` as `.mdc` files with frontmatter that controls when they apply: always, when matching files are in context, when the agent decides they are relevant, or only when you mention them. Keep each rule short and focused, under about 500 lines. The Grok Build CLI reads `.md` files in `.grok/rules/`, and for compatibility in `.cursor/rules`, but it does not read `.mdc` files.

Visit the following resources to learn more:

- [@official@Rules](https://docs.grok.com/build/agents-window/rules)
- [@article@Cursor Rules: How They Work and When a Rule Wins](https://www.shiplight.ai/blog/cursor-rules)
- [@video@Cursor Rules guide for lazy devs](https://www.youtube.com/watch?v=FpJ48a5S5lU)