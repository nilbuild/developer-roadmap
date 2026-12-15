# Output Limits

Output limits set the maximum number of tokens a model can generate in one response, using a parameter like max\_tokens. They control cost and stop runaway answers. If the limit is too low, the response or tool call gets cut off, so the harness must detect a truncated stop reason and handle it.

Visit the following resources to learn more:

- [@official@Controlling the Length of OpenAI Model Responses](https://help.openai.com/en/articles/5072518-controlling-the-length-of-openai-model-responses)
- [@official@Handling Stop Reasons - Anthropic](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)
- [@article@Max Tokens - LLM Parameter Guide - Vellum](https://www.vellum.ai/llm-parameters/max-tokens)