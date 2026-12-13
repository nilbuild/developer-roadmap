# Structured Outputs

Structured outputs make a model return data in a fixed format, usually JSON that follows a JSON Schema you provide. Most model APIs can enforce the schema so the response always parses. Libraries like Pydantic (Python) and Zod (TypeScript) are used to define the schema and validate the result. Agents rely on this for tool calls and for passing data between steps.