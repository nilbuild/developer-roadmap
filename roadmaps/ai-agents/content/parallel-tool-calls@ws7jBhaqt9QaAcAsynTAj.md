# Parallel Tool Calls

Parallel tool calls let a model request several tool calls in a single turn when they do not depend on each other. The harness runs them at the same time and returns all the results together. This cuts the number of loop turns and makes the agent faster, for example when reading several files or querying several APIs at once.

Visit the following resources to learn more:

- [@article@Why Parallel Tool Calling Matters for LLM Agents](https://codeant.ai/blogs/parallel-tool-calling)
- [@article@Tool Calling Explained: How AI Agents Decide What to Do Next](https://towardsdatascience.com/tool-calling-explained-how-ai-agents-decide-what-to-do-next/)
- [@article@Parallel Tool Use - Claude](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use)
