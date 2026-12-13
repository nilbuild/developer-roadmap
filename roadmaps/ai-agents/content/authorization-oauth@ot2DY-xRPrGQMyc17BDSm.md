# Authorization (OAuth)

Remote MCP servers use OAuth to check who is connecting and what they may access. The user signs in with the service once, and the client receives a token it sends with each request. This lets an agent act on a user's behalf in services like GitHub or Slack without ever handling their password.