# Structured Outputs

Structured outputs make a model return data in a fixed format, usually JSON that follows a JSON Schema you provide. Most model APIs can enforce the schema so the response always parses. Libraries like Pydantic (Python) and Zod (TypeScript) are used to define the schema and validate the result. Agents rely on this for tool calls and for passing data between steps.

Visit the following resources to learn more:

- [@official@Structured Outputs - Anthropic](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [@official@Structured Output - Google Gemini API](https://ai.google.dev/gemini-api/docs/structured-output)
- [@article@Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs?api-mode=responses)
- [@article@Generating Structured Outputs from LLMs - Towards Data Science](https://towardsdatascience.com/generating-structured-outputs-from-llms/?utm_source=roadmap&utm_medium=Referral&utm_campaign=TDS+roadmap+integration)
