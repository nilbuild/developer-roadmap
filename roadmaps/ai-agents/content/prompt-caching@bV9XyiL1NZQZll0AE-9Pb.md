# Prompt Caching

Prompt caching lets a model provider reuse the processed form of a prompt prefix that repeats across calls, such as the system prompt and tool definitions. Cached input is much cheaper and faster than new input. Agents benefit a lot because each loop turn resends the same growing prefix. Keeping the start of the context stable is what makes the cache work.

Visit the following resources to learn more:

- [@article@What is Prompt Caching? - IBM](https://www.ibm.com/think/topics/prompt-caching)
- [@official@Prompt caching - Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [@video@What is Prompt Caching? Optimize LLM Latency](https://www.youtube.com/watch?v=u57EnkQaUTY)
