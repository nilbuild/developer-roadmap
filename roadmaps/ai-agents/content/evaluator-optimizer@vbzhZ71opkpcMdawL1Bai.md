# Evaluator-Optimizer

In an evaluator-optimizer loop, one LLM call produces an answer and a second call reviews it against clear criteria. The feedback goes back to the first call, and the loop repeats until the answer passes or a limit is reached. Your code controls the loop, which is the difference from self-critique agents, where the agent decides on its own when to review its work.

Visit the following resources to learn more:

- [@article@Reflection Agents - LangChain](https://blog.langchain.com/reflection-agents/)
- [@article@Evaluator-Optimizer - Claude Cookbook](https://platform.claude.com/cookbook/patterns-agents-evaluator-optimizer)
