# Retries & Error Recovery

Agent runs often hit errors: an API times out, a rate limit is reached, a tool crashes or the model sends a malformed tool call. The harness retries temporary errors with growing wait times, sends clear tool errors back to the model so it can fix its call, and falls back to another model or provider when one fails. After repeated failures it stops and reports instead of retrying forever.

Visit the following resources to learn more:

- [@article@Fault Tolerance in LangGraph: Retries, Timeouts and Error Handlers](https://www.langchain.com/blog/fault-tolerance-in-langgraph)
- [@article@Building Retries in Agents](https://pub.towardsai.net/building-retries-in-agents-how-to-build-ai-agents-that-survive-failures-32eedd2623f0)
- [@article@How to Plan Retries for Multi-Agent Workflows](https://towardsdatascience.com/how-to-plan-retries-for-multi-agent-workflows-before-you-write-code/)
