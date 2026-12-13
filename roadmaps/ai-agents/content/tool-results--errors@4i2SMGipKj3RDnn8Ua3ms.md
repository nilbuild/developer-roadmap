# Tool Results & Errors

Everything a tool returns goes into the model's context, so results should be short and useful. Return only the fields the model needs instead of large raw dumps. Error messages should say what went wrong and how to fix it, such as "date must be YYYY-MM-DD", so the model can correct its call and retry without help.

Visit the following resources to learn more:

- [@article@Writing effective tools for agents — with agents](https://www.anthropic.com/research/writing-tools-for-agents)
