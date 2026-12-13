# Routing

Routing uses one LLM call to classify the input, then sends it to the right handler. A support message can be classified as billing, technical or refund and passed to a prompt, tool set or model built for that case. It keeps each handler focused and lets you send easy requests to cheaper models.

Visit the following resources to learn more:

- [@article@Building effective agents - Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
