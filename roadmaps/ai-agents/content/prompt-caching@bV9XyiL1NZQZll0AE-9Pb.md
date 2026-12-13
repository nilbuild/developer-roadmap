# Prompt Caching

Prompt caching lets a model provider reuse the processed form of a prompt prefix that repeats across calls, such as the system prompt and tool definitions. Cached input is much cheaper and faster than new input. Agents benefit a lot because each loop turn resends the same growing prefix. Keeping the start of the context stable is what makes the cache work.