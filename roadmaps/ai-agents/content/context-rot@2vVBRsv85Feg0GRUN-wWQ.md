# Context Rot

Context rot is the drop in model quality as the context window fills up. Even within the window limit, models pay less attention to details, forget earlier instructions and make more mistakes when the context is long and cluttered. It is the main reason long-running agents need compaction, offloading and subagents.

Visit the following resources to learn more:

- [@article@What is context rot? - Redis](https://redis.io/blog/context-rot/)
- [@article@How Long Contexts Fail - Drew Breunig](https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html)
- [@article@Coding Agents Don't Need Bigger Context Windows - Towards Data Science](https://towardsdatascience.com/coding-agents-dont-need-bigger-context-windows-they-need-a-context-compiler/?utm_source=roadmap&utm_medium=Referral&utm_campaign=TDS+roadmap+integration)
- [@video@Context Rot: How Increasing Input Tokens Impacts LLM Performance](https://www.youtube.com/watch?v=TUjQuC4ugak)
