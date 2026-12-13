# Orchestrator & Workers

In the orchestrator and workers pattern, a lead agent breaks a task into parts, sends each part to a worker agent, and combines their results. The orchestrator decides how to split the work at runtime, so it can handle tasks whose shape is not known in advance. Workers that are started for one focused job and return a short result are often called subagents.

Visit the following resources to learn more:

- [@article@Building effective agents - Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
- [@article@Orchestrate subagents at scale with dynamic workflows - Claude Code](https://code.claude.com/docs/en/workflows)
- [@article@Agentic AI 103: Building Multi-Agent Teams](https://towardsdatascience.com/agentic-ai-103-building-multi-agent-teams/?utm_source=roadmap&utm_medium=Referral&utm_campaign=TDS+roadmap+integration)
