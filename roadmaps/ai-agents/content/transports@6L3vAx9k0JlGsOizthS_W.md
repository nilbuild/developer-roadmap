# Transports

A transport is how MCP messages travel between client and server. stdio runs the server as a local process and exchanges messages through standard input and output. Streamable HTTP is used for remote servers over the network. Since the 2026-07-28 specification, the protocol is stateless, so remote servers can run behind load balancers like any web API.

Visit the following resources to learn more:

- [@official@MCP Transports - Specification](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports)
- [@official@Exploring the Future of MCP Transports](https://blog.modelcontextprotocol.io/posts/2025-12-19-mcp-transport-future/)
- [@article@Building MCP Servers: Understanding Transport Layers](https://dev.to/bansikah/building-mcp-servers-understanding-transport-layers-and-core-components-3o1o)
