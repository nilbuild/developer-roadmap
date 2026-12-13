# Context Windows

The context window is the maximum number of tokens a model can read in one call, including the system prompt, conversation, tool definitions, tool results and its own output. Agents fill it fast because every loop turn adds more content. When it gets full, older content must be removed or summarized, and quality often drops well before the limit.

Visit the following resources to learn more:

- [@article@What is a Context Window in AI?](https://www.ibm.com/think/topics/context-window)
- [@article@Long Context in Language Models - Anthropic](https://www.anthropic.com/news/claude-3-family)
- [@video@What is a Context Window? Unlocking LLM Secrets](https://www.youtube.com/watch?v=-QVoIxEpFkM)
