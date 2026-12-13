# Prompt Chaining

Prompt chaining splits a task into a sequence of LLM calls, where each call works on the output of the previous one. For example, one call writes an outline, a second checks it, and a third writes the article. Each step is simpler and easier to test than one large prompt.