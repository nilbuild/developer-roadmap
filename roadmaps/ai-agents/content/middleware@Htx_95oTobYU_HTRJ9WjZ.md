# Middleware

Middleware is code that sits between the agent loop and the model or tools, used in frameworks like LangChain and the Vercel AI SDK. It can change the request before it reaches the model, such as trimming context or adding instructions, and process the response after, such as logging, redacting data or retrying. It works like hooks but is set up in code inside your agent.

Visit the following resources to learn more:

- [@article@Agent Middleware - LangChain](https://www.langchain.com/blog/agent-middleware)
- [@article@Understanding Agent Middleware](https://dotnetacademy.dev/lesson/agent-middleware/166)
