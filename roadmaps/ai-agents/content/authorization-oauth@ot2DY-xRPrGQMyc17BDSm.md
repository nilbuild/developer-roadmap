# Authorization (OAuth)

Remote MCP servers use OAuth to check who is connecting and what they may access. The user signs in with the service once, and the client receives a token it sends with each request. This lets an agent act on a user's behalf in services like GitHub or Slack without ever handling their password.

Visit the following resources to learn more:

- [@official@Understanding Authorization in MCP](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/authorization)
- [@article@MCP OAuth: How OAuth 2.1 Works in MCP](https://www.prefect.io/resources/mcp-oauth)
- [@article@Implementing MCP OAuth: A Technical Deep-Dive](https://upstash.com/blog/mcp-oauth-implementation)
- [@video@MCP Server Authentication with OAuth](https://www.youtube.com/watch?v=olwVB66Gdjo)
