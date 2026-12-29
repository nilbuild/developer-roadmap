# Structured Outputs

Structured outputs make a model return data in a fixed format, usually JSON that follows a JSON Schema you provide. Most model APIs can enforce the schema so the response always parses. Libraries like Pydantic (Python) and Zod (TypeScript) are used to define the schema and validate the result. Agents rely on this for tool calls and for passing data between steps.

Visit the following resources to learn more:

- [@official@Structured Outputs - OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs)
- [@official@Structured outputs - Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [@official@Structured outputs - Gemini API](https://ai.google.dev/gemini-api/docs/structured-output)
- [@article@What Is Structured Output?](https://resources.rework.com/libraries/ai-agents/what-is-structured-output)
- [@article@Generating Structured Outputs from LLMs](https://towardsdatascience.com/generating-structured-outputs-from-llms/?utm_source=roadmap&utm_medium=Referral&utm_campaign=TDS+roadmap+integration)