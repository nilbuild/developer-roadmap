# Reasoning Efforts

Reasoning effort controls how much reasoning budget the model uses before answering. Higher effort helps with planning and hard debugging, and lower effort reduces latency and cost. The levels run from low to extra high, and the options depend on the model. Change it with `/model` or `model_reasoning_effort` in `config.toml`. Separately, the reasoning summary setting (Auto, Concise, Detailed or None, under Sessions in `/config`) controls how much of that reasoning Codex shows you in new chats; OpenAI models default to Auto in the terminal.

Visit the following resources to learn more:

- [@official@Model selection](https://learn.chatgpt.com/docs/model-selection)
- [@official@Reasoning effort](https://learn.chatgpt.com/docs/config-file/config-basic#reasoning-effort)
- [@article@Codex Thinking Effort Guide: Levels, Models, Max vs Ultra](https://agiflow.io/blog/codex-model-thinking-effort-guide)